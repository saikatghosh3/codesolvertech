#!/usr/bin/env tsx
/**
 * Creates deploy.tar.gz for cPanel deployment.
 * 
 * This script:
 * 1. Reads the standalone output from .next/standalone
 * 2. Copies only runtime dependencies (no devDependencies)
 * 3. Materializes symlinks (pnpm hoisted layout)
 * 4. Removes sharp (not needed with images.unoptimized: true)
 * 5. Creates minimal package.json with only "start" script
 * 6. Creates .npmrc with dry-run=true to prevent npm install
 * 7. Bundles everything into deploy.tar.gz
 */

import { createReadStream, createWriteStream, existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, cpSync } from "node:fs";
import { resolve, relative, basename, dirname } from "node:path";
import { createGzip } from "node:zlib";
import { fileURLToPath } from "node:url";
import * as tar from "tar";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, "..");
const STANDALONE_DIR = resolve(ROOT, ".next", "standalone");
const PUBLIC_DIR = resolve(ROOT, "public");
const NODE_MODULES_DIR = resolve(ROOT, "node_modules");
const OUTPUT_TAR = resolve(ROOT, "deploy.tar.gz");

const REQUIRED_PACKAGES = [
  "@prisma/client",
  "@aws-sdk/client-s3",
  "jose",
  "next",
  "react",
  "react-dom",
  "next-themes",
  "lucide-react",
  "framer-motion",
  "resend",
];

const SHARP_PACKAGES = ["sharp", "@img/sharp-*"];

function getPackageJsonDeps(): Record<string, string> {
  const pkgPath = resolve(ROOT, "package.json");
  const pkg = JSON.parse(readFileSync(pkgPath, "utf-8"));
  return { ...pkg.dependencies, ...pkg.optionalDependencies };
}

function shouldIncludePackage(name: string): boolean {
  if (SHARP_PACKAGES.some((p) => name.startsWith(p))) return false;
  if (name.startsWith("@types/")) return false;
  if (name.startsWith("typescript")) return false;
  if (name.startsWith("eslint")) return false;
  if (name.startsWith("tailwindcss")) return false;
  if (name.startsWith("postcss")) return false;
  if (name.startsWith("prisma") && !name.startsWith("@prisma/client")) return false;
  return REQUIRED_PACKAGES.some((p) => name === p || name.startsWith(p + "/")) || 
         REQUIRED_PACKAGES.some((p) => name.startsWith(p.replace("@", "").replace("/", "-") + "-"));
}

function copyDirectory(src: string, dest: string, filter?: (file: string) => boolean): void {
  if (!existsSync(src)) return;
  mkdirSync(dest, { recursive: true });
  const entries = require("node:fs").readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = resolve(src, entry.name);
    const destPath = resolve(dest, entry.name);
    if (filter && !filter(entry.name)) continue;
    if (entry.isDirectory()) {
      copyDirectory(srcPath, destPath, filter);
    } else if (entry.isFile()) {
      cpSync(srcPath, destPath);
    }
  }
}

async function main(): Promise<void> {
  console.log("[pack-standalone] Starting...");

  if (!existsSync(STANDALONE_DIR)) {
    console.error("[pack-standalone] .next/standalone not found. Run 'next build' first.");
    process.exit(1);
  }

  const deps = getPackageJsonDeps();
  const tempDir = resolve(ROOT, ".deploy-temp");
  const bundleDir = resolve(tempDir, "bundle");

  // Clean up previous temp
  if (existsSync(tempDir)) rmSync(tempDir, { recursive: true, force: true });
  mkdirSync(bundleDir, { recursive: true });

  console.log("[pack-standalone] Copying standalone server...");
  copyDirectory(STANDALONE_DIR, bundleDir);

  console.log("[pack-standalone] Copying public assets...");
  if (existsSync(PUBLIC_DIR)) {
    copyDirectory(PUBLIC_DIR, resolve(bundleDir, "public"));
  }

  console.log("[pack-standalone] Copying .next static assets...");
  const nextStaticSrc = resolve(ROOT, ".next", "static");
  if (existsSync(nextStaticSrc)) {
    copyDirectory(nextStaticSrc, resolve(bundleDir, ".next", "static"));
  }

  console.log("[pack-standalone] Copying node_modules (runtime only)...");
  const bundleNodeModules = resolve(bundleDir, "node_modules");
  mkdirSync(bundleNodeModules, { recursive: true });

  const allPackages = new Set<string>();
  for (const pkg of REQUIRED_PACKAGES) {
    allPackages.add(pkg);
  }

  // Find all dependencies in node_modules (hoisted layout)
  if (existsSync(NODE_MODULES_DIR)) {
    const entries = require("node:fs").readdirSync(NODE_MODULES_DIR, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const pkgName = entry.name;
      if (shouldIncludePackage(pkgName)) {
        allPackages.add(pkgName);
      }
      // Also check scoped packages (@scope/pkg)
      if (pkgName.startsWith("@")) {
        const scopeDir = resolve(NODE_MODULES_DIR, pkgName);
        const scopeEntries = require("node:fs").readdirSync(scopeDir, { withFileTypes: true });
        for (const scopeEntry of scopeEntries) {
          if (!scopeEntry.isDirectory()) continue;
          const scopedPkgName = `${pkgName}/${scopeEntry.name}`;
          console.log(`[pack-standalone] Found scoped package: ${scopedPkgName}, shouldInclude: ${shouldIncludePackage(scopedPkgName)}`);
          if (shouldIncludePackage(scopedPkgName)) {
            allPackages.add(scopedPkgName);
          }
        }
      }
    }
  }

  // Copy each package
  for (const pkgName of allPackages) {
    console.log(`[pack-standalone] Including package: ${pkgName}`);
    const src = resolve(NODE_MODULES_DIR, pkgName);
    const dest = resolve(bundleNodeModules, pkgName);
    if (existsSync(src)) {
      copyDirectory(src, dest, (file) => {
        // Skip test files, docs, etc.
        if (file.endsWith(".d.ts")) return false;
        if (file === "README.md" || file === "CHANGELOG.md" || file === "LICENSE") return false;
        if (file.startsWith("test") || file.startsWith("tests") || file.startsWith("__tests__")) return false;
        if (file === "benchmark" || file === "benchmarks") return false;
        return true;
      });
    }
  }

  console.log("[pack-standalone] Creating minimal package.json...");
  const minimalPkg = {
    name: "codesolver-frontend",
    version: "0.1.0",
    private: true,
    scripts: { start: "node server.js" },
    engines: { node: ">=20.9.0" },
  };
  writeFileSync(resolve(bundleDir, "package.json"), JSON.stringify(minimalPkg, null, 2));

  console.log("[pack-standalone] Creating .npmrc...");
  writeFileSync(resolve(bundleDir, ".npmrc"), "dry-run=true\n");

  console.log("[pack-standalone] Copying .env.example...");
  const envExampleSrc = resolve(ROOT, ".env.example");
  if (existsSync(envExampleSrc)) {
    cpSync(envExampleSrc, resolve(bundleDir, ".env.example"));
  }

  console.log("[pack-standalone] Creating deploy.tar.gz...");

  // Collect all files to archive
  const files: string[] = [];
  const walk = (dir: string, prefix: string) => {
    const entries = require("node:fs").readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = resolve(dir, entry.name);
      const relPath = resolve(prefix, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath, relPath);
      } else if (entry.isFile()) {
        files.push(fullPath);
      }
    }
  };
  walk(bundleDir, ".");

  await tar.c(
    {
      gzip: true,
      file: OUTPUT_TAR,
      cwd: bundleDir,
      prefix: ".",
      sync: true,
    },
    files.map((f) => relative(bundleDir, f))
  );

  const stats = require("node:fs").statSync(OUTPUT_TAR);
  console.log(`[pack-standalone] Created ${OUTPUT_TAR} (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);
  rmSync(tempDir, { recursive: true, force: true });
}

main().catch((err) => {
  console.error("[pack-standalone] Error:", err);
  process.exit(1);
});
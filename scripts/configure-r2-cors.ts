#!/usr/bin/env tsx
/**
 * Configures Cloudflare R2 bucket CORS policy for browser uploads.
 * 
 * Requires Admin R2 token (not the Object Read & Write token used in production).
 * 
 * Run with: pnpm r2:cors
 * 
 * .env variables needed:
 * - R2_ADMIN_ACCESS_KEY_ID
 * - R2_ADMIN_SECRET_ACCESS_KEY
 * - R2_ACCOUNT_ID
 * - R2_BUCKET_NAME
 * - CLIENT_ORIGIN (comma-separated: https://yourdomain.com,https://www.yourdomain.com)
 */

import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { S3Client, PutBucketCorsCommand } from "@aws-sdk/client-s3";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, "..");

function loadEnv(): Record<string, string> {
  const envPath = resolve(ROOT, ".env");
  const content = readFileSync(envPath, "utf-8");
  const env: Record<string, string> = {};
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const idx = trimmed.indexOf("=");
    if (idx > 0) {
      const key = trimmed.slice(0, idx).trim();
      const value = trimmed.slice(idx + 1).trim().replace(/^["']|["']$/g, "");
      env[key] = value;
    }
  }
  return env;
}

function parseOrigins(origins: string): string[] {
  return origins.split(",").map((o) => o.trim()).filter(Boolean);
}

async function main(): Promise<void> {
  console.log("[configure-r2-cors] Starting...");

  const env = loadEnv();

  const required = [
    "R2_ADMIN_ACCESS_KEY_ID",
    "R2_ADMIN_SECRET_ACCESS_KEY",
    "R2_ACCOUNT_ID",
    "R2_BUCKET_NAME",
    "CLIENT_ORIGIN",
  ];

  for (const key of required) {
    if (!env[key]) {
      console.error(`[configure-r2-cors] Missing required env var: ${key}`);
      process.exit(1);
    }
  }

  const origins = parseOrigins(env.CLIENT_ORIGIN);
  if (origins.length === 0) {
    console.error("[configure-r2-cors] CLIENT_ORIGIN must contain at least one origin");
    process.exit(1);
  }

  console.log("[configure-r2-cors] Configuring CORS for origins:", origins);

  const client = new S3Client({
    region: "auto",
    endpoint: `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: env.R2_ADMIN_ACCESS_KEY_ID,
      secretAccessKey: env.R2_ADMIN_SECRET_ACCESS_KEY,
    },
  });

  const corsRules = origins.map((origin) => ({
    AllowedOrigins: [origin],
    AllowedMethods: ["PUT", "GET", "HEAD"],
    AllowedHeaders: ["Content-Type", "Cache-Control", "x-amz-*"],
    ExposeHeaders: ["ETag"],
    MaxAgeSeconds: 3600,
  }));

  const command = new PutBucketCorsCommand({
    Bucket: env.R2_BUCKET_NAME,
    CORSConfiguration: { CORSRules: corsRules },
  });

  try {
    await client.send(command);
    console.log("[configure-r2-cors] CORS policy updated successfully!");
    console.log("[configure-r2-cors] Rules applied:");
    for (const rule of corsRules) {
      console.log(`  - Origin: ${rule.AllowedOrigins[0]}`);
      console.log(`    Methods: ${rule.AllowedMethods.join(", ")}`);
      console.log(`    Headers: ${rule.AllowedHeaders.join(", ")}`);
    }
  } catch (err) {
    console.error("[configure-r2-cors] Failed to update CORS:", err);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("[configure-r2-cors] Error:", err);
  process.exit(1);
});
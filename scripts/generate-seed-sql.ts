#!/usr/bin/env tsx
/**
 * Generates prisma/seed.sql from data/*.json and .env variables.
 * 
 * Run with: pnpm db:seed-sql
 * Output: prisma/seed.sql (safe to re-run on cPanel via phpMyAdmin)
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { hashPassword } from "../src/lib/auth/password";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, "..");
const DATA_DIR = resolve(ROOT, "data");
const OUTPUT_FILE = resolve(ROOT, "prisma", "seed.sql");

function loadEnv(): Record<string, string> {
  const envPath = resolve(ROOT, ".env");
  if (!existsSync(envPath)) {
    console.error("[generate-seed-sql] .env not found. Copy .env.example to .env first.");
    process.exit(1);
  }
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

function escapeSql(str: string): string {
  return str.replace(/'/g, "''");
}

function escapeJson(obj: unknown): string {
  return escapeSql(JSON.stringify(obj));
}

async function generateAdminUserSql(env: Record<string, string>): Promise<string> {
  const email = env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = env.ADMIN_PASSWORD;
  const name = env.ADMIN_NAME?.trim() || "Administrator";

  if (!email || !password) {
    console.error("[generate-seed-sql] ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env");
    process.exit(1);
  }

  const passwordHash = await hashPassword(password);
  const userId = `cuid_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;

  return `-- Admin user (idempotent: uses ON DUPLICATE KEY UPDATE)
INSERT INTO \`users\` (\`id\`, \`email\`, \`name\`, \`passwordHash\`, \`role\`, \`isActive\`, \`failedLoginAttempts\`, \`createdAt\`, \`updatedAt\`)
VALUES (
  '${userId}',
  '${escapeSql(email)}',
  '${escapeSql(name)}',
  '${escapeSql(passwordHash)}',
  'ADMIN',
  TRUE,
  0,
  NOW(),
  NOW()
)
ON DUPLICATE KEY UPDATE
  \`passwordHash\` = VALUES(\`passwordHash\`),
  \`isActive\` = TRUE,
  \`failedLoginAttempts\` = 0,
  \`lockedUntil\` = NULL,
  \`updatedAt\` = NOW();
`;
}

function generateProjectsSql(): string {
  const projectsPath = resolve(DATA_DIR, "projects.json");
  if (!existsSync(projectsPath)) {
    console.warn("[generate-seed-sql] data/projects.json not found, skipping projects seed");
    return "";
  }

  const projects = JSON.parse(readFileSync(projectsPath, "utf-8"));
  if (!Array.isArray(projects) || projects.length === 0) {
    return "";
  }

  let sql = `-- Projects seed\n`;
  for (const p of projects) {
    const id = p.id || `cuid_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    const now = new Date().toISOString().slice(0, 19).replace("T", " ");
    
    sql += `INSERT INTO \`projects\` (\`id\`, \`title\`, \`slug\`, \`shortDescription\`, \`description\`, \`category\`, \`projectType\`, \`status\`, \`featured\`, \`liveUrl\`, \`githubUrl\`, \`clientName\`, \`duration\`, \`completionDate\`, \`technologies\`, \`keyFeatures\`, \`metrics\`, \`progress\`, \`stage\`, \`mainImage\`, \`mainImageKey\`, \`additionalImages\`, \`createdAt\`, \`updatedAt\`)
VALUES (
  '${escapeSql(id)}',
  '${escapeSql(p.title || "")}',
  '${escapeSql(p.slug || "")}',
  ${p.shortDescription ? `'${escapeSql(p.shortDescription)}'` : "NULL"},
  '${escapeSql(p.description || "")}',
  '${escapeSql(p.category || "")}',
  '${escapeSql(p.projectType || "Client Project")}',
  '${escapeSql(p.status || "PUBLISHED")}',
  ${p.featured ? "TRUE" : "FALSE"},
  ${p.liveUrl ? `'${escapeSql(p.liveUrl)}'` : "NULL"},
  ${p.githubUrl ? `'${escapeSql(p.githubUrl)}'` : "NULL"},
  ${p.clientName ? `'${escapeSql(p.clientName)}'` : "NULL"},
  ${p.duration ? `'${escapeSql(p.duration)}'` : "NULL"},
  ${p.completionDate ? `'${escapeSql(p.completionDate)}'` : "NULL"},
  ${p.technologies ? `'${escapeJson(p.technologies)}'` : "NULL"},
  ${p.keyFeatures ? `'${escapeJson(p.keyFeatures)}'` : "NULL"},
  ${p.metrics ? `'${escapeSql(p.metrics)}'` : "NULL"},
  ${p.progress ?? 100},
  ${p.stage ? `'${escapeSql(p.stage)}'` : "NULL"},
  '${escapeSql(p.mainImage || "")}',
  ${p.mainImageKey ? `'${escapeSql(p.mainImageKey)}'` : "NULL"},
  ${p.additionalImages ? `'${escapeJson(p.additionalImages)}'` : "NULL"},
  '${now}',
  '${now}'
)
ON DUPLICATE KEY UPDATE
  \`title\` = VALUES(\`title\`),
  \`shortDescription\` = VALUES(\`shortDescription\`),
  \`description\` = VALUES(\`description\`),
  \`category\` = VALUES(\`category\`),
  \`projectType\` = VALUES(\`projectType\`),
  \`status\` = VALUES(\`status\`),
  \`featured\` = VALUES(\`featured\`),
  \`liveUrl\` = VALUES(\`liveUrl\`),
  \`githubUrl\` = VALUES(\`githubUrl\`),
  \`clientName\` = VALUES(\`clientName\`),
  \`duration\` = VALUES(\`duration\`),
  \`completionDate\` = VALUES(\`completionDate\`),
  \`technologies\` = VALUES(\`technologies\`),
  \`keyFeatures\` = VALUES(\`keyFeatures\`),
  \`metrics\` = VALUES(\`metrics\`),
  \`progress\` = VALUES(\`progress\`),
  \`stage\` = VALUES(\`stage\`),
  \`mainImage\` = VALUES(\`mainImage\`),
  \`mainImageKey\` = VALUES(\`mainImageKey\`),
  \`additionalImages\` = VALUES(\`additionalImages\`),
  \`updatedAt\` = VALUES(\`updatedAt\`);
`;
  }
  return sql;
}

async function main(): Promise<void> {
  console.log("[generate-seed-sql] Starting...");

  const env = loadEnv();
  
  const adminSql = await generateAdminUserSql(env);
  const projectsSql = generateProjectsSql();

  const fullSql = `-- Generated by generate-seed-sql.ts
-- Safe to re-run: uses ON DUPLICATE KEY UPDATE
-- Run via phpMyAdmin on cPanel

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

${adminSql}

${projectsSql}

SET FOREIGN_KEY_CHECKS = 1;
`;

  mkdirSync(dirname(OUTPUT_FILE), { recursive: true });
  writeFileSync(OUTPUT_FILE, fullSql);
  console.log(`[generate-seed-sql] Written to ${OUTPUT_FILE}`);
}

main().catch((err) => {
  console.error("[generate-seed-sql] Error:", err);
  process.exit(1);
});
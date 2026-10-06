import { readdirSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = process.cwd();
const NODE_MODULES_DIR = resolve(ROOT, "node_modules");
const entries = readdirSync(NODE_MODULES_DIR, { withFileTypes: true });
for (const entry of entries) {
  if (!entry.isDirectory()) continue;
  if (entry.name.startsWith("@")) {
    const scopeDir = resolve(NODE_MODULES_DIR, entry.name);
    const scopeEntries = readdirSync(scopeDir, { withFileTypes: true });
    for (const scopeEntry of scopeEntries) {
      if (!scopeEntry.isDirectory()) continue;
      console.log(`${entry.name}/${scopeEntry.name}`);
    }
  }
}
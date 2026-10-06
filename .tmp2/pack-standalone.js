"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Bundles the standalone build into deploy.tar.gz for upload to the cPanel App root.
 * Uses the system `tar` (bundled with Windows 10+, macOS and Linux).
 * Run with: pnpm deploy:pack
 */
const node_child_process_1 = require("node:child_process");
const node_fs_1 = require("node:fs");
const node_path_1 = __importDefault(require("node:path"));
const root = process.cwd();
const out = node_path_1.default.join(root, '.next', 'standalone');
const archive = 'deploy.tar.gz';
if (!(0, node_fs_1.existsSync)(node_path_1.default.join(out, 'server.js'))) {
    console.error('No standalone build found. Run: pnpm build');
    process.exit(1);
}
(0, node_fs_1.cpSync)(node_path_1.default.join(root, 'public'), node_path_1.default.join(out, 'public'), { recursive: true });
(0, node_fs_1.rmSync)(node_path_1.default.join(out, '.next', 'static'), { recursive: true, force: true });
(0, node_fs_1.cpSync)(node_path_1.default.join(root, '.next', 'static'), node_path_1.default.join(out, '.next', 'static'), { recursive: true });
for (const file of (0, node_fs_1.readdirSync)(out)) {
    if (file.startsWith('.env'))
        (0, node_fs_1.rmSync)(node_path_1.default.join(out, file));
}
(0, node_fs_1.cpSync)(node_path_1.default.join(root, '.env.example'), node_path_1.default.join(out, '.env.example'));
const prismaClient = node_path_1.default.join(out, 'node_modules', '.prisma', 'client');
(0, node_fs_1.cpSync)(node_path_1.default.join(root, 'node_modules', '.prisma', 'client'), prismaClient, { recursive: true });
const schema = (0, node_fs_1.readFileSync)(node_path_1.default.join(root, 'prisma', 'schema.prisma'), 'utf8');
const linuxTargets = [...(schema.match(/binaryTargets\s*=\s*\[([^\]]*)\]/)?.[1] ?? '').matchAll(/"([^"]+)"/g)]
    .map((m) => m[1])
    .filter((target) => target !== 'native');
for (const target of linuxTargets) {
    if (!(0, node_fs_1.existsSync)(node_path_1.default.join(prismaClient, `libquery_engine-${target}.so.node`))) {
        console.error(`Missing Prisma engine for ${target}. Run: pnpm db:generate, then pack again`);
        process.exit(1);
    }
}
// sharp is traced for the build machine's OS only, and unused because images.unoptimized is set.
for (const dir of ['sharp', '@img'])
    (0, node_fs_1.rmSync)(node_path_1.default.join(out, 'node_modules', dir), { recursive: true, force: true });
function materializeSymlinks(dir) {
    for (const entry of (0, node_fs_1.readdirSync)(dir, { withFileTypes: true })) {
        const full = node_path_1.default.join(dir, entry.name);
        if (entry.isSymbolicLink()) {
            const target = (0, node_fs_1.realpathSync)(full);
            (0, node_fs_1.rmSync)(full, { recursive: true, force: true });
            (0, node_fs_1.cpSync)(target, full, { recursive: true });
        }
        else if (entry.isDirectory()) {
            materializeSymlinks(full);
        }
    }
}
materializeSymlinks(out);
(0, node_fs_1.writeFileSync)(node_path_1.default.join(out, 'package.json'), `${JSON.stringify({ name: 'carbooking-standalone', private: true, scripts: { start: 'node server.js' } }, null, 2)}\n`);
// npm install prunes the prebuilt node_modules even with no dependencies listed, and a preinstall
// guard runs only after the pruning. dry-run makes every npm install/ci/update/prune a no-op here.
(0, node_fs_1.writeFileSync)(node_path_1.default.join(out, '.npmrc'), 'dry-run=true\n');
(0, node_fs_1.rmSync)(node_path_1.default.join(root, archive), { force: true });
const result = (0, node_child_process_1.spawnSync)('tar', ['-czf', node_path_1.default.join('..', '..', archive), '.'], {
    cwd: out,
    stdio: 'inherit',
});
if (result.error || result.status !== 0) {
    console.error('tar failed:', result.error?.message ?? `exit code ${result.status}`);
    process.exit(1);
}
const mb = ((0, node_fs_1.statSync)(node_path_1.default.join(root, archive)).size / 1024 / 1024).toFixed(0);
console.log(`Created ${archive} (${mb} MB)`);

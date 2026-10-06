/**
 * Bundles the standalone build into deploy.tar.gz for upload to the cPanel App root.
 * Uses the system `tar` (bundled with Windows 10+, macOS and Linux).
 * Run with: pnpm deploy:pack
 */
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, readdirSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const out = path.join(root, '.next', 'standalone')
const archive = 'deploy.tar.gz'

if (!existsSync(path.join(out, 'server.js'))) {
  console.error('No standalone build found. Run: pnpm build')
  process.exit(1)
}

cpSync(path.join(root, 'public'), path.join(out, 'public'), { recursive: true })
rmSync(path.join(out, '.next', 'static'), { recursive: true, force: true })
cpSync(path.join(root, '.next', 'static'), path.join(out, '.next', 'static'), { recursive: true })

for (const file of readdirSync(out)) {
  if (file.startsWith('.env')) rmSync(path.join(out, file))
}
cpSync(path.join(root, '.env.example'), path.join(out, '.env.example'))
const prismaClient = path.join(out, 'node_modules', '.prisma', 'client')
cpSync(path.join(root, 'node_modules', '.prisma', 'client'), prismaClient, { recursive: true })
const schema = readFileSync(path.join(root, 'prisma', 'schema.prisma'), 'utf8')
const linuxTargets = [...(schema.match(/binaryTargets\s*=\s*\[([^\]]*)\]/)?.[1] ?? '').matchAll(/"([^"]+)"/g)]
  .map((m) => m[1])
  .filter((target) => target !== 'native')
for (const target of linuxTargets) {
  if (!existsSync(path.join(prismaClient, `libquery_engine-${target}.so.node`))) {
    console.error(`Missing Prisma engine for ${target}. Run: pnpm db:generate, then pack again`)
    process.exit(1)
  }
}

// sharp is traced for the build machine's OS only, and unused because images.unoptimized is set.
for (const dir of ['sharp', '@img']) rmSync(path.join(out, 'node_modules', dir), { recursive: true, force: true })

function materializeSymlinks(dir: string): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isSymbolicLink()) {
      const target = realpathSync(full)
      rmSync(full, { recursive: true, force: true })
      cpSync(target, full, { recursive: true })
    } else if (entry.isDirectory()) {
      materializeSymlinks(full)
    }
  }
}
materializeSymlinks(out)

writeFileSync(
  path.join(out, 'package.json'),
  `${JSON.stringify({ name: 'carbooking-standalone', private: true, scripts: { start: 'node server.js' } }, null, 2)}\n`,
)
// npm install prunes the prebuilt node_modules even with no dependencies listed, and a preinstall
// guard runs only after the pruning. dry-run makes every npm install/ci/update/prune a no-op here.
writeFileSync(path.join(out, '.npmrc'), 'dry-run=true\n')

rmSync(path.join(root, archive), { force: true })
const result = spawnSync('tar', ['-czf', path.join('..', '..', archive), '.'], {
  cwd: out,
  stdio: 'inherit',
})
if (result.error || result.status !== 0) {
  console.error('tar failed:', result.error?.message ?? `exit code ${result.status}`)
  process.exit(1)
}

const mb = (statSync(path.join(root, archive)).size / 1024 / 1024).toFixed(0)
console.log(`Created ${archive} (${mb} MB)`)

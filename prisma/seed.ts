/**
 * Seeds the first dashboard account from ADMIN_EMAIL / ADMIN_PASSWORD.
 *
 * Run with: npx prisma db seed
 *
 * The password is hashed with scrypt before it touches the database. If the
 * account already exists the password is left alone, so re-running the seed
 * is safe. Set SEED_RESET_PASSWORD=true to deliberately rotate it.
 */
import { prisma } from "../src/lib/prisma"
import { assertPasswordPolicy, hashPassword } from "../src/lib/auth/password";



function fail(message: string): never {
  console.error(`\n[seed] ${message}\n`);
  process.exit(1);
}

async function main(): Promise<void> {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() || "Administrator";
  const resetPassword = process.env.SEED_RESET_PASSWORD === "true";

  if (!email) fail("ADMIN_EMAIL is not set. Add it to .env before seeding.");
  if (!password && resetPassword) {
    fail("SEED_RESET_PASSWORD=true requires ADMIN_PASSWORD to be set.");
  }

  if (password) {
    try {
      assertPasswordPolicy(password);
    } catch (error) {
      if (error instanceof Error) fail(error.message);
      throw error;
    }
  }

  const existing = await prisma.user.findUnique({ where: { email } });

  if (existing && !resetPassword) {
    console.log(`[seed] User ${email} already exists (role: ${existing.role}). Password unchanged.`);
    return;
  }

  if (existing) {
    if (!password) {
      fail("SEED_RESET_PASSWORD=true requires ADMIN_PASSWORD to be set.");
    }
    const passwordHash = await hashPassword(password);

    await prisma.user.update({
      where: { id: existing.id },
      data: {
        passwordHash,
        isActive: true,
        failedLoginAttempts: 0,
        lockedUntil: null,
      },
    });

    // A rotated password must not leave previously issued sessions alive.
    const { count } = await prisma.refreshToken.updateMany({
      where: { userId: existing.id, revokedAt: null },
      data: { revokedAt: new Date() },
    });

    console.log(`[seed] Password rotated for ${email}. Revoked ${count} active session(s).`);
    return;
  }

  if (!password) {
    fail("ADMIN_PASSWORD is not set. Add it to .env before seeding.");
  }

  const passwordHash = await hashPassword(password);

  const user = await prisma.user.create({
    data: { email, passwordHash, name, role: "ADMIN" },
  });

  console.log(`[seed] Created admin ${user.email} (${user.id}).`);
}

main()
  .catch((error: unknown) => {
    console.error("[seed] Error:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

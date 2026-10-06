import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";
import {
  ACCOUNT_LOCKOUT_MS,
  MAX_FAILED_LOGIN_ATTEMPTS,
  createSession,
  isAuthConfigured,
  setSessionCookies,
  verifyPassword,
} from "@/src/lib/auth";
import { safeErrorResponse, verifySameOrigin } from "@/src/lib/utils/api-security";
import { checkRateLimit, clearAttempts, getClientIp, recordAttempt } from "@/src/lib/utils/rate-limit";

export const dynamic = "force-dynamic";

/** Per-IP ceiling, applied on top of the per-account lockout in the users table. */
const IP_LIMIT = 10;
const IP_WINDOW_MS = 15 * 60 * 1000;

const GENERIC_FAILURE = "Invalid email or password.";

/**
 * A scrypt hash of a random secret, used only to equalize response time for
 * unknown accounts so that timing does not reveal which emails exist.
 */
const DUMMY_HASH =
  "scrypt$32768$8$1$e198f26eb2ccc10a931c93c6f9653218$5b8c9bfb45e5e4fdc9a1d83b2f8e1defc253344da6cdab9b81c458be66ec5699";

/**
 * POST /api/auth/login
 * Verifies the scrypt password hash, then issues a short-lived JWT access
 * token plus a rotating opaque refresh token.
 */
export async function POST(req: Request) {
  try {
    if (!verifySameOrigin(req)) {
      return NextResponse.json(
        { success: false, error: "Invalid request origin." },
        { status: 403 }
      );
    }

    if (!isAuthConfigured()) {
      console.error("[Auth] AUTH_SECRET is missing or too short.");
      return NextResponse.json(
        { success: false, error: "Authentication service is misconfigured." },
        { status: 500 }
      );
    }

    const ip = getClientIp(req);
    const limitKey = `login:${ip}`;
    const ipLimit = checkRateLimit(limitKey, { limit: IP_LIMIT });

    if (ipLimit.limited) {
      return NextResponse.json(
        {
          success: false,
          error: `Too many attempts from this address. Try again in ${Math.ceil(
            ipLimit.retryAfterSeconds / 60
          )} minute(s).`,
        },
        { status: 429 }
      );
    }

    let email: unknown;
    let password: unknown;

    try {
      const body = await req.json();
      email = body?.email;
      password = body?.password;
    } catch {
      return NextResponse.json(
        { success: false, error: "A JSON body with email and password is required." },
        { status: 400 }
      );
    }

    if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
      return NextResponse.json(
        { success: false, error: "Email and password are required." },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedEmail.length > 255 || password.length > 200) {
      return NextResponse.json({ success: false, error: GENERIC_FAILURE }, { status: 401 });
    }

    const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });

    if (!user) {
      await verifyPassword(password, DUMMY_HASH);
      recordAttempt(limitKey, IP_WINDOW_MS);
      return NextResponse.json({ success: false, error: GENERIC_FAILURE }, { status: 401 });
    }

    if (!user.isActive) {
      recordAttempt(limitKey, IP_WINDOW_MS);
      return NextResponse.json(
        { success: false, error: "This account has been disabled." },
        { status: 403 }
      );
    }

    if (user.lockedUntil && user.lockedUntil.getTime() > Date.now()) {
      const minutes = Math.ceil((user.lockedUntil.getTime() - Date.now()) / 60000);
      return NextResponse.json(
        {
          success: false,
          error: `Account locked after repeated failed sign-ins. Try again in ${minutes} minute(s).`,
        },
        { status: 429 }
      );
    }

    if (!(await verifyPassword(password, user.passwordHash))) {
      const attempts = user.failedLoginAttempts + 1;
      const shouldLock = attempts >= MAX_FAILED_LOGIN_ATTEMPTS;

      await prisma.user.update({
        where: { id: user.id },
        data: {
          failedLoginAttempts: shouldLock ? 0 : attempts,
          lockedUntil: shouldLock ? new Date(Date.now() + ACCOUNT_LOCKOUT_MS) : null,
        },
      });

      recordAttempt(limitKey, IP_WINDOW_MS);

      return NextResponse.json(
        {
          success: false,
          error: shouldLock
            ? "Account locked after repeated failed sign-ins. Try again in 15 minutes."
            : `${GENERIC_FAILURE} (${MAX_FAILED_LOGIN_ATTEMPTS - attempts} attempt(s) remaining)`,
        },
        { status: shouldLock ? 429 : 401 }
      );
    }

    const session = await createSession(user, {
      userAgent: req.headers.get("user-agent") || undefined,
      ip,
    });

    await prisma.user.update({
      where: { id: user.id },
      data: { failedLoginAttempts: 0, lockedUntil: null, lastLoginAt: new Date() },
    });

    clearAttempts(limitKey);

    const response = NextResponse.json({
      success: true,
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
    });

    setSessionCookies(response, session);
    return response;
  } catch (error) {
    return safeErrorResponse(error, "An unexpected error occurred during login.");
  }
}

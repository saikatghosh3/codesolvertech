import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";
import type { UserRole } from "@prisma/client";
import {
  PasswordPolicyError,
  createSession,
  hashPassword,
  isAuthConfigured,
  isRegistrationEnabled,
  setSessionCookies,
} from "@/src/lib/auth";
import { safeErrorResponse, verifySameOrigin } from "@/src/lib/utils/api-security";
import { checkRateLimit, getClientIp, recordAttempt } from "@/src/lib/utils/rate-limit";

export const dynamic = "force-dynamic";

const IP_LIMIT = 5;
const IP_WINDOW_MS = 60 * 60 * 1000;

/**
 * POST /api/auth/register
 *
 * This is a private dashboard, so self-service signup is off by default. The
 * endpoint opens only when AUTH_ALLOW_REGISTRATION=true, or to create the very
 * first account (bootstrap) before any user exists.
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
    const limitKey = `register:${ip}`;
    const ipLimit = checkRateLimit(limitKey, { limit: IP_LIMIT });

    if (ipLimit.limited) {
      return NextResponse.json(
        { success: false, error: "Too many attempts. Try again later." },
        { status: 429 }
      );
    }

    const existingUsers = await prisma.user.count();

    if (existingUsers > 0 && !isRegistrationEnabled()) {
      return NextResponse.json(
        { success: false, error: "Registration is disabled on this server." },
        { status: 403 }
      );
    }

    let email: unknown;
    let password: unknown;
    let name: unknown;
    let role: unknown;

    try {
      const body = await req.json();
      email = body?.email;
      password = body?.password;
      name = body?.name;
      role = body?.role;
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
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (normalizedEmail.length > 255 || !emailPattern.test(normalizedEmail)) {
      return NextResponse.json(
        { success: false, error: "A valid email address is required." },
        { status: 400 }
      );
    }

    // The first account is always an admin. Later sign-ups cannot self-promote.
    const assignedRole: UserRole =
      existingUsers === 0 ? "ADMIN" : role === "EDITOR" ? "EDITOR" : "EDITOR";

    let passwordHash: string;

    try {
      passwordHash = await hashPassword(password);
    } catch (error) {
      if (error instanceof PasswordPolicyError) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
      }
      throw error;
    }

    const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });

    if (existing) {
      recordAttempt(limitKey, IP_WINDOW_MS);
      return NextResponse.json(
        { success: false, error: "An account with that email already exists." },
        { status: 409 }
      );
    }

    const user = await prisma.user.create({
      data: {
        email: normalizedEmail,
        passwordHash,
        role: assignedRole,
        name: typeof name === "string" && name.trim() ? name.trim().slice(0, 255) : null,
      },
    });

    const session = await createSession(user, {
      userAgent: req.headers.get("user-agent") || undefined,
      ip,
    });

    const response = NextResponse.json(
      {
        success: true,
        user: { id: user.id, email: user.email, name: user.name, role: user.role },
      },
      { status: 201 }
    );

    setSessionCookies(response, session);
    return response;
  } catch (error) {
    return safeErrorResponse(error, "An unexpected error occurred during registration.");
  }
}

import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";
import { getSessionFromRequest, isAuthConfigured } from "@/src/lib/auth";
import { safeErrorResponse } from "@/src/lib/utils/api-security";

export const dynamic = "force-dynamic";

/**
 * GET /api/auth/me
 * Identity for the signed-in operator. Used by the dashboard to render the
 * current account and to decide when to refresh before the access token lapses.
 */
export async function GET(req: Request) {
  try {
    if (!isAuthConfigured()) {
      console.error("[Auth] AUTH_SECRET is missing or too short.");
      return NextResponse.json(
        { success: false, error: "Authentication service is misconfigured." },
        { status: 500 }
      );
    }

    const claims = await getSessionFromRequest(req);

    if (!claims) {
      return NextResponse.json(
        { success: false, authenticated: false, error: "Unauthorized." },
        { status: 401 }
      );
    }

    // The JWT proves the signature, not that the account is still enabled,
    // so confirm against the database before reporting a live session.
    const user = await prisma.user.findUnique({
      where: { id: claims.userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        lastLoginAt: true,
      },
    });

    if (!user || !user.isActive) {
      return NextResponse.json(
        { success: false, authenticated: false, error: "Unauthorized." },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      authenticated: true,
      user,
      accessTokenExpiresIn: Math.max(0, claims.expiresAt - Math.floor(Date.now() / 1000)),
    });
  } catch (error) {
    return safeErrorResponse(error, "An unexpected error occurred.");
  }
}

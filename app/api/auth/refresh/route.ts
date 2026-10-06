import { NextResponse } from "next/server";
import {
  SessionError,
  clearSessionCookies,
  isAuthConfigured,
  readRefreshTokenFromRequest,
  rotateSession,
  setSessionCookies,
} from "@/src/lib/auth";
import { safeErrorResponse, verifySameOrigin } from "@/src/lib/utils/api-security";

export const dynamic = "force-dynamic";

/**
 * POST /api/auth/refresh
 * Exchanges the refresh cookie for a new session pair. The refresh token is
 * single-use: presenting one that was already rotated revokes the whole family.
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

    const refreshToken = readRefreshTokenFromRequest(req);

    if (!refreshToken) {
      return NextResponse.json(
        { success: false, error: "No active session." },
        { status: 401 }
      );
    }

    try {
      const session = await rotateSession(refreshToken, {
        userAgent: req.headers.get("user-agent") || undefined,
      });

      const response = NextResponse.json({ success: true });
      setSessionCookies(response, session);
      return response;
    } catch (error) {
      if (error instanceof SessionError) {
        console.warn(`[Auth] Refresh rejected (${error.code}): ${error.message}`);

        const response = NextResponse.json(
          { success: false, error: "Session ended. Please sign in again." },
          { status: 401 }
        );

        clearSessionCookies(response);
        return response;
      }

      throw error;
    }
  } catch (error) {
    return safeErrorResponse(error, "An unexpected error occurred while refreshing the session.");
  }
}

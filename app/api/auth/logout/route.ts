import { NextResponse } from "next/server";
import {
  clearSessionCookies,
  readRefreshTokenFromRequest,
  revokeSession,
} from "@/src/lib/auth";
import { safeErrorResponse, verifySameOrigin } from "@/src/lib/utils/api-security";

export const dynamic = "force-dynamic";

const LOGIN_REDIRECT = "/dashboard/login";

/**
 * Revokes the session family behind the refresh cookie, then clears both
 * cookies. Always returns a redirect so the browser leaves the dashboard.
 */
async function endSession(req: Request) {
  await revokeSession(readRefreshTokenFromRequest(req)).catch((err) =>
    console.error("[Auth] Failed to revoke session on logout:", err)
  );

  const response = NextResponse.redirect(new URL(LOGIN_REDIRECT, req.url), { status: 303 });
  clearSessionCookies(response);
  return response;
}

export async function POST(req: Request) {
  try {
    if (!verifySameOrigin(req)) {
      return NextResponse.json(
        { success: false, error: "Invalid request origin." },
        { status: 403 }
      );
    }

    return await endSession(req);
  } catch (error) {
    return safeErrorResponse(error, "An unexpected error occurred during logout.");
  }
}

export async function GET(req: Request) {
  return endSession(req);
}

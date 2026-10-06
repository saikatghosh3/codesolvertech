import { NextResponse } from "next/server";

/**
 * Masks raw internal errors (Prisma, MySQL, SMTP, R2) to prevent
 * schema, credential, or stack trace exposure to client browsers.
 */
export function safeErrorResponse(
  error: unknown,
  fallbackMessage = "An unexpected error occurred while processing your request.",
  status = 500
): NextResponse {
  // Log full internal error to server console for debugging and monitoring
  console.error("[Internal API Error]", error);

  // Return opaque, safe message to client
  return NextResponse.json(
    {
      success: false,
      error: fallbackMessage,
    },
    { status }
  );
}

/**
 * Verifies that state-changing requests (POST, PUT, DELETE, PATCH) originate
 * from the same site to defend against CSRF attacks.
 */
export function verifySameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");

  // In non-browser calls (like curl, SSR) origin might not be present
  if (!origin || !host) {
    return true;
  }

  try {
    const originUrl = new URL(origin);
    return originUrl.host === host;
  } catch {
    return false;
  }
}

/**
 * Sanitizes and clamps string length to prevent MySQL column truncation errors.
 */
export function clampString(val: unknown, maxLen = 255): string {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

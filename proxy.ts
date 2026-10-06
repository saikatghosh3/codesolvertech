import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ACCESS_TOKEN_COOKIE, isAuthConfigured, verifyAccessToken } from "./src/lib/auth";

/**
 * Route protection. Runs on the Node.js runtime, so the access token is verified
 * with the same code the app uses, with no database round trip.
 *
 * Access tokens are short-lived and not revocable, so a lapsed token is
 * recovered through the refresh cookie: the browser is sent to the login page
 * with `reason=expired`, which attempts a silent refresh and returns the
 * operator to where they were. `/dashboard` is never rendered unauthenticated.
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (!pathname.startsWith("/api/admin") && !pathname.startsWith("/dashboard")) {
    return NextResponse.next();
  }

  if (!isAuthConfigured()) {
    console.error("[Auth] AUTH_SECRET is missing or too short; refusing protected route.");

    return pathname.startsWith("/api/admin")
      ? NextResponse.json(
          { success: false, error: "Authentication service is misconfigured." },
          { status: 500 }
        )
      : NextResponse.redirect(new URL("/dashboard/login", request.url));
  }

  const token = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  const session = await verifyAccessToken(token);

  if (pathname.startsWith("/api/admin")) {
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized. Admin session required." },
        { status: 401 }
      );
    }

    return NextResponse.next();
  }

  // Already signed in and sitting on the login page -> straight to the dashboard
  if (pathname === "/dashboard/login") {
    return session
      ? NextResponse.redirect(new URL("/dashboard", request.url))
      : NextResponse.next();
  }

  if (session) {
    return NextResponse.next();
  }

  const loginUrl = new URL("/dashboard/login", request.url);
  loginUrl.searchParams.set("reason", "expired");
  loginUrl.searchParams.set("next", `${pathname}${search}`);

  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/admin/:path*"],
};

import type { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  ACCESS_TOKEN_COOKIE,
  ACCESS_TOKEN_TTL_SECONDS,
  REFRESH_TOKEN_COOKIE,
  REFRESH_TOKEN_TTL_SECONDS,
  isProduction,
} from "./config";

/**
 * Cookie handling for the session pair. Both cookies are HTTP-only, so no
 * client JavaScript can read or forge them.
 */

type ResponseLike = NextResponse | Response;

function baseAttributes() {
  return {
    httpOnly: true,
    secure: isProduction(),
    sameSite: "lax" as const,
    path: "/",
  };
}

export function setAccessTokenCookie(response: ResponseLike, token: string): void {
  (response as NextResponse).cookies.set({
    name: ACCESS_TOKEN_COOKIE,
    value: token,
    maxAge: ACCESS_TOKEN_TTL_SECONDS,
    ...baseAttributes(),
  });
}

export function setRefreshTokenCookie(response: ResponseLike, token: string): void {
  (response as NextResponse).cookies.set({
    name: REFRESH_TOKEN_COOKIE,
    value: token,
    maxAge: REFRESH_TOKEN_TTL_SECONDS,
    ...baseAttributes(),
  });
}

export function setSessionCookies(
  response: ResponseLike,
  session: { accessToken: string; refreshToken: string }
): void {
  setAccessTokenCookie(response, session.accessToken);
  setRefreshTokenCookie(response, session.refreshToken);
}

export function clearSessionCookies(response: ResponseLike): void {
  (response as NextResponse).cookies.set({
    name: ACCESS_TOKEN_COOKIE,
    value: "",
    maxAge: 0,
    ...baseAttributes(),
  });

  (response as NextResponse).cookies.set({
    name: REFRESH_TOKEN_COOKIE,
    value: "",
    maxAge: 0,
    ...baseAttributes(),
  });
}

/** Reads the refresh token from a request, for rotation and logout. */
export function readRefreshTokenFromRequest(req: Request): string | undefined {
  const cookieHeader = req.headers.get("cookie") || "";
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${REFRESH_TOKEN_COOKIE}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

/** Reads the access token in a Server Component, via the async cookies() store. */
export async function readAccessToken(): Promise<string | undefined> {
  const store = await cookies();
  return store.get(ACCESS_TOKEN_COOKIE)?.value;
}

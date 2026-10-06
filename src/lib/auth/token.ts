import { SignJWT, jwtVerify } from "jose";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import type { UserRole } from "@prisma/client";
import {
  ACCESS_TOKEN_AUDIENCE,
  ACCESS_TOKEN_ISSUER,
  ACCESS_TOKEN_TTL_SECONDS,
  getAuthSecret,
} from "./config";

/**
 * Token primitives.
 *
 * Access token  : short-lived JWT (HS256) so that proxy/route guards can verify
 *                 a session without touching the database.
 * Refresh token : opaque 256-bit random string. Only its SHA-256 hash is stored,
 *                 so a database leak does not yield usable sessions.
 */

export interface AccessTokenInput {
  userId: string;
  email: string;
  role: UserRole;
  /** Session family id, so a revoked refresh family can be traced. */
  sessionId: string;
}

export interface AccessTokenClaims extends AccessTokenInput {
  /** Token expiry, epoch seconds. Lets the client refresh before it lapses. */
  expiresAt: number;
}

const encoder = new TextEncoder();

function signingKey(): Uint8Array {
  return encoder.encode(getAuthSecret());
}

export async function signAccessToken(claims: AccessTokenInput): Promise<string> {
  return new SignJWT({
    email: claims.email,
    role: claims.role,
    sid: claims.sessionId,
  })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(claims.userId)
    .setIssuer(ACCESS_TOKEN_ISSUER)
    .setAudience(ACCESS_TOKEN_AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(`${ACCESS_TOKEN_TTL_SECONDS}s`)
    .sign(signingKey());
}

/**
 * Verifies signature, algorithm, issuer, audience and expiry.
 * Returns null for any failure, including a missing or malformed secret.
 */
export async function verifyAccessToken(
  token?: string | null
): Promise<AccessTokenClaims | null> {
  if (!token || typeof token !== "string") return null;

  try {
    const { payload } = await jwtVerify(token, signingKey(), {
      algorithms: ["HS256"],
      issuer: ACCESS_TOKEN_ISSUER,
      audience: ACCESS_TOKEN_AUDIENCE,
    });

    if (
      !payload.sub ||
      typeof payload.email !== "string" ||
      typeof payload.sid !== "string" ||
      (payload.role !== "ADMIN" && payload.role !== "EDITOR")
    ) {
      return null;
    }

    return {
      userId: payload.sub,
      email: payload.email,
      role: payload.role,
      sessionId: payload.sid,
      expiresAt: typeof payload.exp === "number" ? payload.exp : 0,
    };
  } catch {
    return null;
  }
}

/** Opaque refresh token, returned to the client verbatim. */
export function generateRefreshToken(): string {
  return randomBytes(32).toString("base64url");
}

/** SHA-256 hex digest. Safe to store: the token itself has 256 bits of entropy. */
export function hashRefreshToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

/** New id for a session family (one login). */
export function generateSessionId(): string {
  return randomUUID();
}

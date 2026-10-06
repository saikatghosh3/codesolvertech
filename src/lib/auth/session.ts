import { prisma } from "@/src/lib/prisma";
import type { User, UserRole } from "@prisma/client";
import { ACCESS_TOKEN_COOKIE, REFRESH_TOKEN_TTL_SECONDS } from "./config";
import {
  generateRefreshToken,
  generateSessionId,
  hashRefreshToken,
  signAccessToken,
  verifyAccessToken,
  type AccessTokenClaims,
} from "./token";

/**
 * Session lifecycle backed by the `refresh_tokens` table.
 *
 * The access token is verified statelessly (no database round trip on guarded
 * routes). Revocation therefore takes effect within ACCESS_TOKEN_TTL_SECONDS.
 * The refresh token is the authority: it is rotated on every use, and reuse of
 * an already-rotated token revokes the entire session family.
 */

export type SessionFailure =
  | "invalid"
  | "reused"
  | "expired"
  | "inactive"
  | "misconfigured";

export class SessionError extends Error {
  readonly code: SessionFailure;

  constructor(code: SessionFailure, message: string) {
    super(message);
    this.name = "SessionError";
    this.code = code;
  }
}

export interface IssuedSession {
  accessToken: string;
  refreshToken: string;
  sessionId: string;
  /** Absolute expiry of the access token, in seconds. */
  expiresIn: number;
}

export interface SessionMetadata {
  userAgent?: string;
  ip?: string;
}

export { verifyAccessToken };
export type { AccessTokenClaims };

/** Trims metadata to fit the column widths. */
function meta(userAgent?: string, ip?: string): SessionMetadata {
  return {
    userAgent: userAgent ? userAgent.slice(0, 500) : undefined,
    ip: ip ? ip.slice(0, 64) : undefined,
  };
}

export async function createSession(
  user: Pick<User, "id" | "email" | "role">,
  { userAgent, ip }: SessionMetadata = {}
): Promise<IssuedSession> {
  const sessionId = generateSessionId();
  const refreshToken = generateRefreshToken();
  const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL_SECONDS * 1000);

  await prisma.refreshToken.create({
    data: {
      userId: user.id,
      familyId: sessionId,
      tokenHash: hashRefreshToken(refreshToken),
      expiresAt,
      ...meta(userAgent, ip),
    },
  });

  const accessToken = await signAccessToken({
    userId: user.id,
    email: user.email,
    role: user.role,
    sessionId,
  });

  return { accessToken, refreshToken, sessionId, expiresIn: REFRESH_TOKEN_TTL_SECONDS };
}

async function revokeFamily(familyId: string): Promise<void> {
  await prisma.refreshToken.updateMany({
    where: { familyId, revokedAt: null },
    data: { revokedAt: new Date() },
  });
}

/**
 * Exchanges a refresh token for a new pair, rotating the stored token.
 * Throws SessionError on any failure.
 */
export async function rotateSession(
  refreshToken: string,
  metadata: SessionMetadata = {}
): Promise<IssuedSession> {
  if (!refreshToken) {
    throw new SessionError("invalid", "Missing refresh token.");
  }

  const stored = await prisma.refreshToken.findUnique({
    where: { tokenHash: hashRefreshToken(refreshToken) },
    include: { user: true },
  });

  if (!stored) {
    throw new SessionError("invalid", "Unknown refresh token.");
  }

  // Reuse of a rotated token means the token was captured. Kill the family.
  if (stored.revokedAt) {
    await revokeFamily(stored.familyId);
    throw new SessionError("reused", "Refresh token reuse detected. Session revoked.");
  }

  if (stored.expiresAt.getTime() <= Date.now()) {
    await prisma.refreshToken.update({
      where: { id: stored.id },
      data: { revokedAt: new Date() },
    });
    throw new SessionError("expired", "Session expired. Please sign in again.");
  }

  if (!stored.user.isActive) {
    await revokeFamily(stored.familyId);
    throw new SessionError("inactive", "Account is disabled.");
  }

  // Atomic rotation: only the caller that actually claims the row may issue a
  // replacement, so concurrent refreshes cannot both succeed.
  const claimed = await prisma.refreshToken.updateMany({
    where: { id: stored.id, revokedAt: null },
    data: { revokedAt: new Date() },
  });

  if (claimed.count === 0) {
    await revokeFamily(stored.familyId);
    throw new SessionError("reused", "Refresh token reuse detected. Session revoked.");
  }

  const nextRefreshToken = generateRefreshToken();

  await prisma.refreshToken.create({
    data: {
      userId: stored.userId,
      familyId: stored.familyId,
      tokenHash: hashRefreshToken(nextRefreshToken),
      expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_SECONDS * 1000),
      ...meta(metadata.userAgent, metadata.ip),
    },
  });

  // Opportunistic cleanup of this user's dead tokens. A scheduled job is the
  // real answer, but this keeps the table from growing without one.
  await prisma.refreshToken
    .deleteMany({
      where: {
        userId: stored.userId,
        OR: [{ expiresAt: { lt: new Date() } }, { revokedAt: { not: null } }],
      },
    })
    .catch(() => undefined);

  const accessToken = await signAccessToken({
    userId: stored.user.id,
    email: stored.user.email,
    role: stored.user.role as UserRole,
    sessionId: stored.familyId,
  });

  return {
    accessToken,
    refreshToken: nextRefreshToken,
    sessionId: stored.familyId,
    expiresIn: REFRESH_TOKEN_TTL_SECONDS,
  };
}

/** Revokes the whole family behind a refresh token. Used by logout. */
export async function revokeSession(refreshToken: string | undefined | null): Promise<void> {
  if (!refreshToken) return;

  const stored = await prisma.refreshToken.findUnique({
    where: { tokenHash: hashRefreshToken(refreshToken) },
    select: { familyId: true },
  });

  if (stored) {
    await revokeFamily(stored.familyId);
  }
}

export async function revokeAllSessions(userId: string): Promise<void> {
  await prisma.refreshToken.updateMany({
    where: { userId, revokedAt: null },
    data: { revokedAt: new Date() },
  });
}

/** Extracts and verifies the access token from a request's cookies. */
export async function getSessionFromRequest(req: Request): Promise<AccessTokenClaims | null> {
  const cookieHeader = req.headers.get("cookie") || "";
  const match = cookieHeader.match(
    new RegExp(`(?:^|;\\s*)${ACCESS_TOKEN_COOKIE}=([^;]*)`)
  );

  if (!match) return null;

  return verifyAccessToken(decodeURIComponent(match[1]));
}

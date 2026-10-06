/**
 * Authentication configuration.
 *
 * `AUTH_SECRET` is mandatory. There is deliberately no fallback secret: a
 * predictable signing key means anyone can mint a valid admin session token.
 */

export const MIN_SECRET_LENGTH = 32;

export const ACCESS_TOKEN_COOKIE = "cs_at";
export const REFRESH_TOKEN_COOKIE = "cs_rt";

/** Access token lifetime. Short, because it is not revocable before it expires. */
export const ACCESS_TOKEN_TTL_SECONDS = 15 * 60;

/** Refresh token lifetime. Rotated on every use. */
export const REFRESH_TOKEN_TTL_SECONDS = 30 * 24 * 60 * 60;

export const ACCESS_TOKEN_ISSUER = "codesolver-frontend";
export const ACCESS_TOKEN_AUDIENCE = "codesolver-admin";

export const MAX_FAILED_LOGIN_ATTEMPTS = 5;
export const ACCOUNT_LOCKOUT_MS = 15 * 60 * 1000;

function normalizeSecret(raw: string | undefined): string {
  if (!raw) return "";
  // Accept base64-encoded 32-byte keys, otherwise use the literal value.
  return raw.trim();
}

export function getAuthSecret(): string {
  const secret = normalizeSecret(process.env.AUTH_SECRET);

  if (!secret) {
    throw new Error(
      "AUTH_SECRET is not set. Generate one with `openssl rand -base64 32` and add it to your environment."
    );
  }

  if (secret.length < MIN_SECRET_LENGTH) {
    throw new Error(
      `AUTH_SECRET must be at least ${MIN_SECRET_LENGTH} characters (got ${secret.length}).`
    );
  }

  return secret;
}

export function isAuthConfigured(): boolean {
  try {
    getAuthSecret();
    return true;
  } catch {
    return false;
  }
}

export function isRegistrationEnabled(): boolean {
  return process.env.AUTH_ALLOW_REGISTRATION === "true";
}

export function isProduction(): boolean {
  return process.env.NODE_ENV === "production";
}

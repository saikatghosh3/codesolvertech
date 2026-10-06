/**
 * Public authentication surface.
 *
 * - Password hashing: scrypt (`./password`)
 * - Token primitives: JWT access token + opaque refresh token (`./token`)
 * - Session lifecycle and revocation: `refresh_tokens` table (`./session`)
 */

export {
  ACCESS_TOKEN_COOKIE,
  ACCESS_TOKEN_TTL_SECONDS,
  REFRESH_TOKEN_COOKIE,
  REFRESH_TOKEN_TTL_SECONDS,
  ACCOUNT_LOCKOUT_MS,
  MAX_FAILED_LOGIN_ATTEMPTS,
  getAuthSecret,
  isAuthConfigured,
  isRegistrationEnabled,
} from "./config";

export {
  MIN_PASSWORD_LENGTH,
  PasswordPolicyError,
  assertPasswordPolicy,
  hashPassword,
  verifyPassword,
} from "./password";

export {
  clearSessionCookies,
  readAccessToken,
  readRefreshTokenFromRequest,
  setAccessTokenCookie,
  setRefreshTokenCookie,
  setSessionCookies,
} from "./cookies";

export {
  SessionError,
  createSession,
  getSessionFromRequest,
  revokeAllSessions,
  revokeSession,
  rotateSession,
  verifyAccessToken,
} from "./session";

export type { AccessTokenClaims, IssuedSession, SessionFailure } from "./session";

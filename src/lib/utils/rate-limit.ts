/**
 * Per-IP request throttling for credential endpoints.
 *
 * In-memory and therefore per-instance: it raises the cost of a distributed
 * brute-force, it is not a replacement for the per-account lockout stored in
 * the `users` table. Entries are pruned lazily to keep the map bounded.
 */

interface Bucket {
  count: number;
  resetTime: number;
}

const buckets = new Map<string, Bucket>();
const MAX_TRACKED_KEYS = 10_000;

export interface RateLimitResult {
  limited: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

function prune(now: number): void {
  if (buckets.size <= MAX_TRACKED_KEYS) return;

  for (const [key, bucket] of buckets) {
    if (now > bucket.resetTime) buckets.delete(key);
  }
}

export function checkRateLimit(key: string, { limit }: { limit: number }): RateLimitResult {
  const now = Date.now();
  prune(now);

  const bucket = buckets.get(key);

  if (!bucket || now > bucket.resetTime) {
    return { limited: false, remaining: limit - 1, retryAfterSeconds: 0 };
  }

  if (bucket.count >= limit) {
    return {
      limited: true,
      remaining: 0,
      retryAfterSeconds: Math.ceil((bucket.resetTime - now) / 1000),
    };
  }

  return {
    limited: false,
    remaining: limit - bucket.count - 1,
    retryAfterSeconds: 0,
  };
}

export function recordAttempt(key: string, windowMs: number): void {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || now > bucket.resetTime) {
    buckets.set(key, { count: 1, resetTime: now + windowMs });
    return;
  }

  bucket.count += 1;
}

export function clearAttempts(key: string): void {
  buckets.delete(key);
}

/**
 * Client IP from proxy headers. `x-forwarded-for` is only trustworthy when a
 * proxy you control sets it, so the left-most entry is used and callers should
 * treat the result as advisory.
 */
export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "127.0.0.1";
  }

  return req.headers.get("x-real-ip") || req.headers.get("cf-connecting-ip") || "127.0.0.1";
}

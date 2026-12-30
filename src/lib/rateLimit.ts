import { redisFixedWindowLimit } from "./redis";

/**
 * Sliding-window in-memory rate limiter with automatic Upstash Redis backing
 * when UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN are set.
 */
interface Bucket {
  timestamps: number[];
}

export interface RateLimitOptions {
  limit?: number;
  windowMs?: number;
}

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSec: number;
  backend: "redis" | "memory";
}

const buckets = new Map<string, Bucket>();
const DEFAULT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const DEFAULT_LIMIT = 8;

export function checkRateLimit(key: string, options?: RateLimitOptions): RateLimitResult {
  const limit = options?.limit ?? DEFAULT_LIMIT;
  const windowMs = options?.windowMs ?? DEFAULT_WINDOW_MS;
  const now = Date.now();
  const bucket = buckets.get(key) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((t) => now - t < windowMs);

  if (bucket.timestamps.length >= limit) {
    const oldest = bucket.timestamps[0];
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    buckets.set(key, bucket);
    return { allowed: false, limit, remaining: 0, retryAfterSec, backend: "memory" };
  }

  bucket.timestamps.push(now);
  buckets.set(key, bucket);

  // Keep memory bounded on low-RAM hosts
  if (buckets.size > 2000) {
    for (const [k, v] of buckets.entries()) {
      const fresh = v.timestamps.filter((t) => now - t < windowMs);
      if (fresh.length === 0) buckets.delete(k);
    }
  }

  return {
    allowed: true,
    limit,
    remaining: Math.max(0, limit - bucket.timestamps.length),
    retryAfterSec: 0,
    backend: "memory",
  };
}

export async function checkRateLimitAsync(
  key: string,
  options?: RateLimitOptions
): Promise<RateLimitResult> {
  const limit = options?.limit ?? DEFAULT_LIMIT;
  const windowMs = options?.windowMs ?? DEFAULT_WINDOW_MS;
  const redisRes = await redisFixedWindowLimit(`rl:${key}`, limit, windowMs);
  if (redisRes) {
    return {
      allowed: redisRes.allowed,
      limit,
      remaining: Math.max(0, limit - redisRes.count),
      retryAfterSec: redisRes.retryAfterSec,
      backend: "redis",
    };
  }
  return checkRateLimit(key, { limit, windowMs });
}

export function rateLimitHeaders(result: RateLimitResult): Record<string, string> {
  const headers: Record<string, string> = {
    "X-RateLimit-Limit": String(result.limit),
    "X-RateLimit-Remaining": String(result.remaining),
  };
  if (!result.allowed && result.retryAfterSec > 0) {
    headers["Retry-After"] = String(result.retryAfterSec);
  }
  return headers;
}

export function getClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

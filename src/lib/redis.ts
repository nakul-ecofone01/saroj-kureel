/**
 * Minimal zero-dependency Upstash Redis REST client.
 * Keeps standalone bundles tiny and avoids TCP pool overhead on low-RAM hosts.
 * Falls back gracefully when UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN are unset.
 */
const TIMEOUT_MS = 1500;

function getConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/+$/, "");
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return null;
  return { url, token };
}

export function hasRedisConfigured(): boolean {
  return getConfig() !== null;
}

async function pipeline(commands: Array<Array<string | number>>): Promise<unknown[] | null> {
  const cfg = getConfig();
  if (!cfg) return null;
  try {
    const res = await fetch(`${cfg.url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(commands),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Array<{ result?: unknown; error?: string }>;
    if (!Array.isArray(data) || data.some((item) => item?.error)) return null;
    return data.map((item) => item.result);
  } catch {
    return null;
  }
}

export async function redisGetJson<T>(key: string): Promise<T | null> {
  const res = await pipeline([["GET", key]]);
  const raw = res?.[0];
  if (typeof raw !== "string" || !raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function redisSetJson(key: string, value: unknown, ttlSec: number): Promise<boolean> {
  const serialized = JSON.stringify(value);
  const res = await pipeline([["SET", key, serialized, "EX", Math.max(1, Math.floor(ttlSec))]]);
  return res !== null;
}

export async function redisDel(key: string): Promise<void> {
  await pipeline([["DEL", key]]);
}

export async function redisFixedWindowLimit(
  key: string,
  limit: number,
  windowMs: number
): Promise<{ allowed: boolean; count: number; retryAfterSec: number } | null> {
  const first = await pipeline([
    ["INCR", key],
    ["PTTL", key],
  ]);
  if (!first) return null;

  const count = Number(first[0]);
  let pttl = Number(first[1]);
  if (!Number.isFinite(count)) return null;

  if (!Number.isFinite(pttl) || pttl < 0) {
    await pipeline([["PEXPIRE", key, Math.max(1000, Math.floor(windowMs))]]);
    pttl = windowMs;
  }

  const allowed = count <= limit;
  const retryAfterSec = allowed ? 0 : Math.max(1, Math.ceil(pttl / 1000));
  return { allowed, count, retryAfterSec };
}

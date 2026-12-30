import { NextResponse, type NextRequest } from "next/server";

/**
 * Lightweight edge/request shield:
 * 1. Drops common exploit/bot scanner paths before they hit React or Postgres.
 * 2. Applies a fast per-IP burst cap on /api/* (excluding cached /api/media/* images).
 */
const BLOCKED_PATH_RE =
  /^\/(\.env|\.git|wp-admin|wp-login\.php|wp-content|xmlrpc\.php|phpmyadmin|cgi-bin|vendor\/phpunit)|\.(php|asp|aspx|jsp|env)$/i;

const API_WINDOW_MS = 60 * 1000; // 1 minute
const API_MAX_REQ = 60;
const apiBuckets = new Map<string, number[]>();

function getIp(request: NextRequest): string {
  return (
    request.headers.get("cf-connecting-ip")?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

function checkApiBurst(ip: string): { allowed: boolean; remaining: number; retryAfterSec: number } {
  const now = Date.now();
  const fresh = (apiBuckets.get(ip) ?? []).filter((t) => now - t < API_WINDOW_MS);
  if (fresh.length >= API_MAX_REQ) {
    const retryAfterSec = Math.max(1, Math.ceil((API_WINDOW_MS - (now - fresh[0])) / 1000));
    apiBuckets.set(ip, fresh);
    return { allowed: false, remaining: 0, retryAfterSec };
  }
  fresh.push(now);
  apiBuckets.set(ip, fresh);
  if (apiBuckets.size > 3000) {
    for (const [k, v] of apiBuckets.entries()) {
      if (v.every((t) => now - t >= API_WINDOW_MS)) apiBuckets.delete(k);
    }
  }
  return { allowed: true, remaining: API_MAX_REQ - fresh.length, retryAfterSec: 0 };
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (BLOCKED_PATH_RE.test(pathname)) {
    return new NextResponse(null, { status: 404 });
  }

  if (pathname.startsWith("/api/") && !pathname.startsWith("/api/media/")) {
    const rl = checkApiBurst(getIp(request));
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please slow down." },
        {
          status: 429,
          headers: {
            "X-RateLimit-Limit": String(API_MAX_REQ),
            "X-RateLimit-Remaining": "0",
            "Retry-After": String(rl.retryAfterSec),
          },
        }
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|images/|favicon.ico|icon.png|apple-icon.png).*)"],
};

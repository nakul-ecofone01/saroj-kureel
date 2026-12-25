import crypto from "node:crypto";
import { cookies } from "next/headers";

export const COOKIE_NAME = "karyalaya_session";
export const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export interface AdminSession {
  id: string;
  email: string;
  name: string;
  exp: number;
}

const DEV_FALLBACK_SECRET = "karyalaya-dev-only-secret-change-in-production";

function resolveSecret(forSigning: boolean): string | null {
  const configured = process.env.SESSION_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return configured;
  }
  if (process.env.NODE_ENV === "production") {
    if (forSigning) {
      throw new Error("SESSION_SECRET must be set to at least 16 characters in production.");
    }
    return null;
  }
  return configured && configured.length > 0 ? configured : DEV_FALLBACK_SECRET;
}

function hmacFor(encodedPayload: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(encodedPayload).digest("base64url");
}

export function signSession(payload: { id: string; email: string; name: string }): string {
  const secret = resolveSecret(true);
  if (!secret) {
    throw new Error("SESSION_SECRET is missing.");
  }
  const body: AdminSession = {
    id: payload.id,
    email: payload.email,
    name: payload.name,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(body), "utf8").toString("base64url");
  const sig = hmacFor(encoded, secret);
  return `${encoded}.${sig}`;
}

export function verifySession(token: string | null | undefined): AdminSession | null {
  if (!token || typeof token !== "string") return null;
  const dot = token.indexOf(".");
  if (dot <= 0) return null;

  const secret = resolveSecret(false);
  if (!secret) return null;

  const encoded = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!encoded || !sig) return null;

  const expected = hmacFor(encoded, secret);
  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as AdminSession;
    if (!parsed || typeof parsed.exp !== "number" || parsed.exp <= Date.now()) {
      return null;
    }
    if (!parsed.id || !parsed.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function readTokenFromRequest(request: Request): string | null {
  const auth = request.headers.get("authorization");
  if (auth && auth.toLowerCase().startsWith("bearer ")) {
    const bearer = auth.slice(7).trim();
    if (bearer) return bearer;
  }

  const rawCookies = request.headers.get("cookie");
  if (!rawCookies) return null;

  for (const part of rawCookies.split(";")) {
    const eq = part.indexOf("=");
    if (eq === -1) continue;
    const key = part.slice(0, eq).trim();
    if (key === COOKIE_NAME) {
      const value = part.slice(eq + 1).trim();
      try {
        return decodeURIComponent(value);
      } catch {
        return value;
      }
    }
  }
  return null;
}

export function authFromRequest(request: Request): AdminSession | null {
  return verifySession(readTokenFromRequest(request));
}

export async function getServerSession(): Promise<AdminSession | null> {
  const store = await cookies();
  return verifySession(store.get(COOKIE_NAME)?.value);
}

export function sessionCookieOptions(request: Request) {
  const proto = request.headers.get("x-forwarded-proto") || "";
  const isHttps = proto.includes("https") || request.url.startsWith("https://");
  return {
    httpOnly: true,
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
    sameSite: (isHttps ? "none" : "lax") as "none" | "lax",
    secure: isHttps,
  };
}

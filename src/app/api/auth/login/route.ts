import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db, hasDatabaseConfigured } from "@/lib/prisma";
import { COOKIE_NAME, sessionCookieOptions, signSession } from "@/lib/adminAuth";
import { checkRateLimitAsync, getClientIp, rateLimitHeaders } from "@/lib/rateLimit";

export async function POST(request: Request) {
  if (!hasDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database is not configured on this server." },
      { status: 503 }
    );
  }

  const rl = await checkRateLimitAsync(`admin-login:${getClientIp(request)}`, {
    limit: 5,
    windowMs: 15 * 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Too many sign-in attempts. Please wait ${rl.retryAfterSec}s.` },
      { status: 429, headers: rateLimitHeaders(rl) }
    );
  }

  try {
    const body = (await request.json()) as { email?: unknown; password?: unknown };
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const admin = await db.admin.findUnique({ where: { email } });
    if (!admin) {
      return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    }

    const ok = await bcrypt.compare(password, admin.password);
    if (!ok) {
      return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    }

    await db.admin.update({
      where: { id: admin.id },
      data: { lastLogin: new Date() },
    });

    const token = signSession({ id: admin.id, email: admin.email, name: admin.name });
    const response = NextResponse.json({
      ok: true,
      token,
      admin: { id: admin.id, email: admin.email, name: admin.name },
    });
    response.cookies.set(COOKIE_NAME, token, sessionCookieOptions(request));
    return response;
  } catch {
    return NextResponse.json({ error: "Sign-in failed." }, { status: 500 });
  }
}

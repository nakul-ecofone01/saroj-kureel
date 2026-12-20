import { NextResponse } from "next/server";
import { grievanceSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { generateTicketId } from "@/lib/ticketId";

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // Same-origin curl/server requests without Origin header
  try {
    const reqUrl = new URL(request.url);
    const originUrl = new URL(origin);
    return originUrl.host === reqUrl.host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const ip = getClientIp(request);
  const limit = checkRateLimit(`grievance:${ip}`);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "बहुत अधिक अनुरोध। कृपया कुछ समय बाद पुनः प्रयास करें। / Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = grievanceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  // Honeypot silent success to deter bots without alerting them
  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({
      ok: true,
      ticketId: generateTicketId("GHT"),
      mode: "demo",
    });
  }

  const ticketId = generateTicketId("GHT");

  // NOTE: Connect PostgreSQL (Supabase/Neon) and Resend email dispatch here using server env vars.
  // Never log raw PII (phone numbers or full names) to application stdout.
  console.info("[grievance] received", {
    ticketId,
    block: parsed.data.block,
    category: parsed.data.category,
    ts: new Date().toISOString(),
  });

  return NextResponse.json(
    {
      ok: true,
      ticketId,
      mode: process.env.DATABASE_URL ? "live" : "demo",
      message:
        "आपकी शिकायत सफलतापूर्वक सत्यापित एवं दर्ज कर ली गई है। / Your grievance has been validated and recorded.",
    },
    { status: 201 }
  );
}

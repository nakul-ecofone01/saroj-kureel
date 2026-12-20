import { NextResponse } from "next/server";
import { volunteerSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { generateTicketId } from "@/lib/ticketId";

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const limit = checkRateLimit(`volunteer:${getClientIp(request)}`);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = volunteerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const ticketId = generateTicketId("VOL");
  if (!parsed.data.website) {
    console.info("[volunteer] received", {
      ticketId,
      block: parsed.data.block,
      ageGroup: parsed.data.ageGroup,
      ts: new Date().toISOString(),
    });
  }

  return NextResponse.json(
    { ok: true, ticketId, mode: process.env.DATABASE_URL ? "live" : "demo" },
    { status: 201 }
  );
}

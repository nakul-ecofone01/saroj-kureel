import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { db, hasDatabaseConfigured } from "@/lib/prisma";
import { checkRateLimitAsync, getClientIp, rateLimitHeaders } from "@/lib/rateLimit";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { generateTicketId } from "@/lib/ticketId";
import { GRIEVANCE_CATEGORIES } from "@/lib/adminI18n";
import { appointmentSchema, grievanceSchema, volunteerSchema } from "@/lib/validation";
import { sendIntakeEmails } from "@/lib/emailNotify";

const directGrievanceSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(6).max(24),
  email: z.string().trim().max(120).optional().default(""),
  village: z.string().trim().max(120).optional().default(""),
  category: z.string().trim().min(1).max(60).optional().default("Other"),
  subject: z.string().trim().min(2).max(200),
  details: z.string().trim().min(5).max(3000),
  website: z.string().max(0).optional().default(""),
});

const directAppointmentSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(6).max(24),
  email: z.string().trim().max(120).optional().default(""),
  village: z.string().trim().max(120).optional().default(""),
  purpose: z.string().trim().min(3).max(1000),
  preferred: z.string().trim().min(4).max(60),
  website: z.string().max(0).optional().default(""),
});

const directVolunteerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(6).max(24),
  email: z.string().trim().max(120).optional().default(""),
  village: z.string().trim().max(120).optional().default(""),
  booth: z.string().trim().max(120).optional().default(""),
  skill: z.string().trim().max(200).optional().default(""),
  website: z.string().max(0).optional().default(""),
});

export function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!host) return true;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export function normalizeGrievanceCategory(raw: string): string {
  if ((GRIEVANCE_CATEGORIES as readonly string[]).includes(raw)) return raw;
  const low = raw.toLowerCase();
  if (/water|jal|handpump|hand pump|peyj|drink/.test(low)) return "Drinking water";
  if (/road|sadak|naali|drain|culvert|pwd/.test(low)) return "Roads";
  if (/elec|power|bijli|light|transformer/.test(low)) return "Electricity";
  if (/health|hospital|phc|chc|swasth|clinic|doctor/.test(low)) return "Health";
  if (/pension|ration|welfare|awas|scholarship/.test(low)) return "Pension";
  if (/land|revenue|tehsil|khatauni|mutation|chak/.test(low)) return "Land records";
  return "Other";
}

function summarizeSubject(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= 80) return clean;
  return `${clean.slice(0, 77).trim()}...`;
}

function formatBlockLabel(block: string, villageWard?: string): string | null {
  const cleanBlock = block.replace(/[-_]/g, " ").trim();
  const cleanVillage = villageWard?.trim();
  if (cleanVillage && cleanBlock) return `${cleanVillage} (${cleanBlock})`;
  return cleanVillage || cleanBlock || null;
}

async function nextSequenceTicket(prefix: "GRV" | "APT" | "VOL", model: "grievance" | "appointment" | "volunteer"): Promise<string> {
  const year = new Date().getFullYear();
  try {
    let count = 0;
    if (model === "grievance") count = await db.grievance.count();
    else if (model === "appointment") count = await db.appointment.count();
    else count = await db.volunteer.count();
    const num = count + 1;
    return `${prefix}-${year}-${String(num).padStart(4, "0")}`;
  } catch {
    return `${prefix}-${year}-${crypto.randomInt(1000, 9999)}`;
  }
}

const MAX_INTAKE_BODY_BYTES = 32 * 1024; // 32 KB ceiling against payload flooding
const INTAKE_RATE_LIMIT = { limit: 6, windowMs: 15 * 60 * 1000 };

async function precheckIntake(
  request: Request,
  bucketKey: string
): Promise<NextResponse | null> {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ ok: false, message: "Forbidden origin" }, { status: 403 });
  }
  const contentLength = Number(request.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_INTAKE_BODY_BYTES) {
    return NextResponse.json({ ok: false, message: "Request payload too large" }, { status: 413 });
  }
  const rl = await checkRateLimitAsync(`${bucketKey}:${getClientIp(request)}`, INTAKE_RATE_LIMIT);
  if (!rl.allowed) {
    return NextResponse.json(
      { ok: false, message: `Too many requests. Try again in ${rl.retryAfterSec}s.` },
      { status: 429, headers: rateLimitHeaders(rl) }
    );
  }
  return null;
}

async function parseAndVerifyIntake(
  request: Request
): Promise<{ raw: Record<string, unknown> } | { error: NextResponse }> {
  let rawText = "";
  try {
    rawText = await request.text();
  } catch {
    return { error: NextResponse.json({ ok: false, message: "Invalid request body" }, { status: 400 }) };
  }
  if (rawText.length > MAX_INTAKE_BODY_BYTES) {
    return { error: NextResponse.json({ ok: false, message: "Request payload too large" }, { status: 413 }) };
  }

  let raw: Record<string, unknown>;
  try {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { error: NextResponse.json({ ok: false, message: "Invalid JSON payload" }, { status: 400 }) };
    }
    raw = parsed as Record<string, unknown>;
  } catch {
    return { error: NextResponse.json({ ok: false, message: "Invalid JSON payload" }, { status: 400 }) };
  }

  const token =
    typeof raw.turnstileToken === "string"
      ? raw.turnstileToken
      : typeof raw["cf-turnstile-response"] === "string"
        ? (raw["cf-turnstile-response"] as string)
        : undefined;
  const captcha = await verifyTurnstileToken(token, getClientIp(request));
  if (!captcha.ok) {
    return {
      error: NextResponse.json(
        { ok: false, message: captcha.error || "Verification failed" },
        { status: 403 }
      ),
    };
  }

  return { raw };
}

export async function handleGrievancePost(request: Request): Promise<NextResponse> {
  const blocked = await precheckIntake(request, "grievance");
  if (blocked) return blocked;

  const parsedBody = await parseAndVerifyIntake(request);
  if ("error" in parsedBody) return parsedBody.error;
  const { raw } = parsedBody;

  let data: {
    name: string;
    phone: string;
    email: string | null;
    village: string | null;
    category: string;
    subject: string;
    details: string;
  };

  if ("fullName" in raw || "consent" in raw) {
    const parsed = grievanceSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: parsed.error.issues[0]?.message || "Validation failed" },
        { status: 400 }
      );
    }
    const v = parsed.data;
    data = {
      name: v.fullName,
      phone: `+91 ${v.phone}`,
      email: v.email || null,
      village: formatBlockLabel(v.block, v.villageWard),
      category: normalizeGrievanceCategory(v.category),
      subject: summarizeSubject(v.description),
      details: v.description,
    };
  } else {
    const parsed = directGrievanceSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: parsed.error.issues[0]?.message || "Validation failed" },
        { status: 400 }
      );
    }
    const v = parsed.data;
    data = {
      name: v.name,
      phone: v.phone,
      email: v.email || null,
      village: v.village || null,
      category: normalizeGrievanceCategory(v.category),
      subject: v.subject,
      details: v.details,
    };
  }

  if (!hasDatabaseConfigured()) {
    const ticketId = generateTicketId("GHT");
    const emailSent = await sendIntakeEmails({
      kind: "grievance",
      ticketNo: ticketId,
      name: data.name,
      phone: data.phone,
      citizenEmail: data.email,
      village: data.village,
      categoryOrScope: data.category,
      summary: data.details,
    });
    return NextResponse.json({
      ok: true,
      ticketId,
      emailSent,
      mode: "demo",
    });
  }

  for (let attempt = 0; attempt < 3; attempt++) {
    const ticketNo =
      attempt === 0
        ? await nextSequenceTicket("GRV", "grievance")
        : `GRV-${new Date().getFullYear()}-${crypto.randomInt(1000, 9999)}`;
    try {
      const created = await db.grievance.create({
        data: {
          ticketNo,
          name: data.name,
          phone: data.phone,
          email: data.email,
          village: data.village,
          category: data.category,
          subject: data.subject,
          details: data.details,
          status: "new",
        },
      });
      const emailSent = await sendIntakeEmails({
        kind: "grievance",
        ticketNo: created.ticketNo,
        name: data.name,
        phone: data.phone,
        citizenEmail: data.email,
        village: data.village,
        categoryOrScope: data.category,
        summary: data.details,
      });
      return NextResponse.json(
        {
          ok: true,
          id: created.id,
          ticketNo: created.ticketNo,
          ticketId: created.ticketNo,
          emailSent,
          mode: "live",
        },
        { status: 201 }
      );
    } catch (err) {
      if (attempt === 2) {
        return NextResponse.json(
          { ok: false, message: err instanceof Error ? err.message : "Failed to store grievance" },
          { status: 500 }
        );
      }
    }
  }

  return NextResponse.json({ ok: false, message: "Failed to store grievance" }, { status: 500 });
}

export async function handleAppointmentPost(request: Request): Promise<NextResponse> {
  const blocked = await precheckIntake(request, "appointment");
  if (blocked) return blocked;

  const parsedBody = await parseAndVerifyIntake(request);
  if ("error" in parsedBody) return parsedBody.error;
  const { raw } = parsedBody;

  let data: {
    name: string;
    phone: string;
    email: string | null;
    village: string | null;
    purpose: string;
    preferred: Date;
  };

  if ("fullName" in raw || "consent" in raw) {
    const parsed = appointmentSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: parsed.error.issues[0]?.message || "Validation failed" },
        { status: 400 }
      );
    }
    const v = parsed.data;
    const pref = new Date(`${v.preferredDate}T11:00:00+05:30`);
    if (Number.isNaN(pref.getTime())) {
      return NextResponse.json({ ok: false, message: "Invalid preferred date" }, { status: 400 });
    }
    data = {
      name: v.fullName,
      phone: `+91 ${v.phone}`,
      email: v.email || null,
      village: formatBlockLabel(v.block),
      purpose: v.purpose,
      preferred: pref,
    };
  } else {
    const parsed = directAppointmentSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: parsed.error.issues[0]?.message || "Validation failed" },
        { status: 400 }
      );
    }
    const v = parsed.data;
    const pref = new Date(v.preferred);
    if (Number.isNaN(pref.getTime())) {
      return NextResponse.json({ ok: false, message: "Invalid preferred date" }, { status: 400 });
    }
    data = {
      name: v.name,
      phone: v.phone,
      email: v.email || null,
      village: v.village || null,
      purpose: v.purpose,
      preferred: pref,
    };
  }

  if (!hasDatabaseConfigured()) {
    return NextResponse.json({
      ok: true,
      ticketId: generateTicketId("APT"),
      emailSent: false,
      mode: "demo",
    });
  }

  try {
    const ticketNo = await nextSequenceTicket("APT", "appointment");
    const created = await db.appointment.create({
      data: {
        ticketNo,
        name: data.name,
        phone: data.phone,
        email: data.email,
        village: data.village,
        purpose: data.purpose,
        preferred: data.preferred,
        status: "pending",
      },
    });
    const emailSent = await sendIntakeEmails({
      kind: "appointment",
      ticketNo,
      name: data.name,
      phone: data.phone,
      citizenEmail: data.email,
      village: data.village,
      categoryOrScope: data.preferred.toISOString().slice(0, 10),
      summary: data.purpose,
    });
    return NextResponse.json(
      { ok: true, id: created.id, ticketNo: created.ticketNo, ticketId: created.ticketNo, emailSent, mode: "live" },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ ok: false, message: "Failed to save appointment" }, { status: 500 });
  }
}

export async function handleVolunteerPost(request: Request): Promise<NextResponse> {
  const blocked = await precheckIntake(request, "volunteer");
  if (blocked) return blocked;

  const parsedBody = await parseAndVerifyIntake(request);
  if ("error" in parsedBody) return parsedBody.error;
  const { raw } = parsedBody;

  let data: {
    name: string;
    phone: string;
    email: string | null;
    village: string | null;
    booth: string | null;
    skill: string | null;
  };

  if ("fullName" in raw || "consent" in raw) {
    const parsed = volunteerSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: parsed.error.issues[0]?.message || "Validation failed" },
        { status: 400 }
      );
    }
    const v = parsed.data;
    data = {
      name: v.fullName,
      phone: `+91 ${v.phone}`,
      email: v.email || null,
      village: formatBlockLabel(v.block),
      booth: `Age ${v.ageGroup}`,
      skill: v.interestArea,
    };
  } else {
    const parsed = directVolunteerSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: parsed.error.issues[0]?.message || "Validation failed" },
        { status: 400 }
      );
    }
    const v = parsed.data;
    data = {
      name: v.name,
      phone: v.phone,
      email: v.email || null,
      village: v.village || null,
      booth: v.booth || null,
      skill: v.skill || null,
    };
  }

  if (!hasDatabaseConfigured()) {
    return NextResponse.json({
      ok: true,
      ticketId: generateTicketId("VOL"),
      emailSent: false,
      mode: "demo",
    });
  }

  try {
    const ticketNo = await nextSequenceTicket("VOL", "volunteer");
    const created = await db.volunteer.create({
      data: {
        ticketNo,
        name: data.name,
        phone: data.phone,
        email: data.email,
        village: data.village,
        booth: data.booth,
        skill: data.skill,
        status: "new",
      },
    });
    const emailSent = await sendIntakeEmails({
      kind: "volunteer",
      ticketNo,
      name: data.name,
      phone: data.phone,
      citizenEmail: data.email,
      village: data.village,
      categoryOrScope: data.skill || "Volunteer",
      summary: `${data.booth || ""} ${data.skill || ""}`.trim(),
    });
    return NextResponse.json(
      { ok: true, id: created.id, ticketNo: created.ticketNo, ticketId: created.ticketNo, emailSent, mode: "live" },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ ok: false, message: "Failed to register volunteer" }, { status: 500 });
  }
}

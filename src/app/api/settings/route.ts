import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { db, hasDatabaseConfigured } from "@/lib/prisma";
import { authFromRequest } from "@/lib/adminAuth";

const ALLOWED_KEYS = new Set([
  "mlaName",
  "constituency",
  "party",
  "phone",
  "email",
  "officeAddress",
  "officeHours",
  "facebook",
  "x",
  "instagram",
  "youtube",
  "whatsapp",
  "announcement",
  "showAnnouncement",
  "defaultLanguage",
  "timelineImages",
  "timelineOverrides",
  "heroBannerUrl",
  "aboutPhotoUrl",
  "constituencyPhotoUrl",
  "homeAboutHeadingEn",
  "homeAboutHeadingHi",
  "homeAboutLeadEn",
  "homeAboutLeadHi",
  "electorsCount",
  "turnoutPercent",
  "votesSecured",
  "victoryMargin",
]);

export async function GET(request: Request) {
  const session = authFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  if (!hasDatabaseConfigured()) {
    return NextResponse.json({ error: "database not configured" }, { status: 503 });
  }

  try {
    const rows = await db.siteSetting.findMany();
    const map: Record<string, string> = {};
    for (const r of rows) {
      map[r.key] = r.value;
    }
    return NextResponse.json(map);
  } catch {
    return NextResponse.json({ error: "failed to load settings" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = authFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  if (!hasDatabaseConfigured()) {
    return NextResponse.json({ error: "database not configured" }, { status: 503 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const ops: Array<Promise<unknown>> = [];

    for (const [key, val] of Object.entries(body)) {
      if (!ALLOWED_KEYS.has(key)) continue;
      const value = val === null || val === undefined ? "" : String(val).trim();
      ops.push(
        db.siteSetting.upsert({
          where: { key },
          update: { value },
          create: { key, value },
        })
      );
    }

    await Promise.all(ops);
    revalidateTag("portal-data", { expire: 0 });
    revalidatePath("/", "layout");

    const rows = await db.siteSetting.findMany();
    const map: Record<string, string> = {};
    for (const r of rows) {
      map[r.key] = r.value;
    }
    return NextResponse.json(map);
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
}

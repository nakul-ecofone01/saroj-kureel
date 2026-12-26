import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { db, hasDatabaseConfigured } from "@/lib/prisma";
import { authFromRequest } from "@/lib/adminAuth";
import { NEWS_CATEGORIES } from "@/lib/adminI18n";

function toSlug(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 64);
  return `${base || "dispatch"}-${Date.now().toString(36)}`;
}

export async function GET(request: Request) {
  const session = authFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  if (!hasDatabaseConfigured()) {
    return NextResponse.json({ error: "database not configured" }, { status: 503 });
  }

  try {
    const rows = await db.newsItem.findMany({ orderBy: { date: "desc" } });
    return NextResponse.json(rows);
  } catch {
    return NextResponse.json({ error: "failed to load news" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = authFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  if (!hasDatabaseConfigured()) {
    return NextResponse.json({ error: "database not configured" }, { status: 503 });
  }

  try {
    const b = (await request.json()) as Record<string, unknown>;
    const title = typeof b.title === "string" ? b.title.trim() : "";
    const body = typeof b.body === "string" ? b.body.trim() : "";
    if (!title || !body) {
      return NextResponse.json({ error: "Headline and report body are required." }, { status: 400 });
    }

    const cat = typeof b.category === "string" && (NEWS_CATEGORIES as readonly string[]).includes(b.category)
      ? b.category
      : "Development";

    const row = await db.newsItem.create({
      data: {
        slug: toSlug(title),
        title,
        titleHi: typeof b.titleHi === "string" && b.titleHi.trim() ? b.titleHi.trim() : null,
        category: cat,
        body,
        bodyHi: typeof b.bodyHi === "string" && b.bodyHi.trim() ? b.bodyHi.trim() : null,
        imageUrl: typeof b.imageUrl === "string" && b.imageUrl.trim() ? b.imageUrl.trim() : null,
        date: b.date ? new Date(String(b.date)) : new Date(),
        isNew: Boolean(b.isNew),
        published: b.published === undefined ? true : Boolean(b.published),
      },
    });
    revalidateTag("portal-data", { expire: 0 });
    revalidatePath("/", "layout");
    return NextResponse.json(row, { status: 201 });
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
}

import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { db, hasDatabaseConfigured } from "@/lib/prisma";
import { authFromRequest } from "@/lib/adminAuth";
import { NEWS_CATEGORIES } from "@/lib/adminI18n";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = authFromRequest(request);
  if (!session) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!hasDatabaseConfigured()) return NextResponse.json({ error: "database not configured" }, { status: 503 });

  const { id } = await params;
  try {
    const b = (await request.json()) as Record<string, unknown>;
    const existing = await db.newsItem.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: "not found" }, { status: 404 });

    const cat =
      typeof b.category === "string" && (NEWS_CATEGORIES as readonly string[]).includes(b.category)
        ? b.category
        : existing.category;

    const row = await db.newsItem.update({
      where: { id },
      data: {
        title: b.title !== undefined ? String(b.title).trim() : existing.title,
        titleHi: b.titleHi !== undefined ? (b.titleHi ? String(b.titleHi).trim() : null) : existing.titleHi,
        category: cat,
        body: b.body !== undefined ? String(b.body).trim() : existing.body,
        bodyHi: b.bodyHi !== undefined ? (b.bodyHi ? String(b.bodyHi).trim() : null) : existing.bodyHi,
        imageUrl: b.imageUrl !== undefined ? (b.imageUrl ? String(b.imageUrl).trim() : null) : existing.imageUrl,
        date: b.date !== undefined ? new Date(String(b.date)) : existing.date,
        isNew: b.isNew !== undefined ? Boolean(b.isNew) : existing.isNew,
        published: b.published !== undefined ? Boolean(b.published) : existing.published,
      },
    });
    revalidateTag("portal-data", { expire: 0 });
    revalidatePath("/", "layout");
    return NextResponse.json(row);
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = authFromRequest(request);
  if (!session) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!hasDatabaseConfigured()) return NextResponse.json({ error: "database not configured" }, { status: 503 });

  const { id } = await params;
  try {
    await db.newsItem.delete({ where: { id } });
    revalidateTag("portal-data", { expire: 0 });
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
}

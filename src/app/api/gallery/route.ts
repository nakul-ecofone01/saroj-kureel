import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { db, hasDatabaseConfigured } from "@/lib/prisma";
import { authFromRequest } from "@/lib/adminAuth";
import { GALLERY_ALBUMS } from "@/lib/adminI18n";

export async function GET(request: Request) {
  const session = authFromRequest(request);
  if (!session) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!hasDatabaseConfigured()) return NextResponse.json({ error: "database not configured" }, { status: 503 });

  try {
    const rows = await db.galleryItem.findMany({ orderBy: { date: "desc" } });
    return NextResponse.json(rows);
  } catch {
    return NextResponse.json({ error: "failed to load photographs" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = authFromRequest(request);
  if (!session) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!hasDatabaseConfigured()) return NextResponse.json({ error: "database not configured" }, { status: 503 });

  try {
    const b = (await request.json()) as Record<string, unknown>;
    const title = typeof b.title === "string" ? b.title.trim() : "";
    const url = typeof b.url === "string" ? b.url.trim() : "";
    if (!title || !url) {
      return NextResponse.json({ error: "Caption and photograph URL are required." }, { status: 400 });
    }

    const cat =
      typeof b.category === "string" && (GALLERY_ALBUMS as readonly string[]).includes(b.category)
        ? b.category
        : "Programmes";

    const row = await db.galleryItem.create({
      data: {
        title,
        titleHi: typeof b.titleHi === "string" && b.titleHi.trim() ? b.titleHi.trim() : null,
        category: cat,
        url,
        date: b.date ? new Date(String(b.date)) : new Date(),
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

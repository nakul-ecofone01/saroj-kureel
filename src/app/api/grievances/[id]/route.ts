import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { db, hasDatabaseConfigured } from "@/lib/prisma";
import { authFromRequest } from "@/lib/adminAuth";
import { ADMIN_STATUS_KEYS } from "@/lib/adminI18n";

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
    const existing = await db.grievance.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: "not found" }, { status: 404 });

    const nextStatus =
      typeof b.status === "string" && (ADMIN_STATUS_KEYS as readonly string[]).includes(b.status)
        ? b.status
        : existing.status;

    const row = await db.grievance.update({
      where: { id },
      data: {
        status: nextStatus,
        adminNote:
          b.adminNote !== undefined
            ? (b.adminNote ? String(b.adminNote).trim() : null)
            : existing.adminNote,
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
    await db.grievance.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
}

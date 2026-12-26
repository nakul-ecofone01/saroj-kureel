import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { db, hasDatabaseConfigured } from "@/lib/prisma";
import { authFromRequest } from "@/lib/adminAuth";
import { LEADER_KINDS } from "@/lib/adminI18n";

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
    const existing = await db.leader.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: "not found" }, { status: 404 });

    const kind =
      typeof b.kind === "string" && (LEADER_KINDS as readonly string[]).includes(b.kind)
        ? b.kind
        : existing.kind;

    const row = await db.leader.update({
      where: { id },
      data: {
        name: b.name !== undefined ? String(b.name).trim() : existing.name,
        nameHi: b.nameHi !== undefined ? (b.nameHi ? String(b.nameHi).trim() : null) : existing.nameHi,
        role: b.role !== undefined ? String(b.role).trim() : existing.role,
        roleHi: b.roleHi !== undefined ? (b.roleHi ? String(b.roleHi).trim() : null) : existing.roleHi,
        bio: b.bio !== undefined ? String(b.bio).trim() : existing.bio,
        bioHi: b.bioHi !== undefined ? (b.bioHi ? String(b.bioHi).trim() : null) : existing.bioHi,
        photoUrl: b.photoUrl !== undefined ? (b.photoUrl ? String(b.photoUrl).trim() : null) : existing.photoUrl,
        kind,
        sortOrder: b.sortOrder !== undefined && Number.isFinite(Number(b.sortOrder))
          ? Number(b.sortOrder)
          : existing.sortOrder,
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
    await db.leader.delete({ where: { id } });
    revalidateTag("portal-data", { expire: 0 });
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
}

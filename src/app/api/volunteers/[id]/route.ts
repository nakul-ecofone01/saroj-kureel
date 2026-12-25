import { NextResponse } from "next/server";
import { db, hasDatabaseConfigured } from "@/lib/prisma";
import { authFromRequest } from "@/lib/adminAuth";
import { VOLUNTEER_STATUSES } from "@/lib/adminI18n";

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
    const existing = await db.volunteer.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: "not found" }, { status: 404 });

    const nextStatus =
      typeof b.status === "string" && (VOLUNTEER_STATUSES as readonly string[]).includes(b.status)
        ? b.status
        : existing.status;

    const row = await db.volunteer.update({
      where: { id },
      data: {
        status: nextStatus,
        booth: b.booth !== undefined ? (b.booth ? String(b.booth).trim() : null) : existing.booth,
        skill: b.skill !== undefined ? (b.skill ? String(b.skill).trim() : null) : existing.skill,
      },
    });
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
    await db.volunteer.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
}

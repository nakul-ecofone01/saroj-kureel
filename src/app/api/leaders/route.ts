import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { db, hasDatabaseConfigured } from "@/lib/prisma";
import { authFromRequest } from "@/lib/adminAuth";
import { LEADER_KINDS } from "@/lib/adminI18n";

export async function GET(request: Request) {
  const session = authFromRequest(request);
  if (!session) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!hasDatabaseConfigured()) return NextResponse.json({ error: "database not configured" }, { status: 503 });

  try {
    const rows = await db.leader.findMany({ orderBy: { sortOrder: "asc" } });
    return NextResponse.json(rows);
  } catch {
    return NextResponse.json({ error: "failed to load leadership" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = authFromRequest(request);
  if (!session) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!hasDatabaseConfigured()) return NextResponse.json({ error: "database not configured" }, { status: 503 });

  try {
    const b = (await request.json()) as Record<string, unknown>;
    const name = typeof b.name === "string" ? b.name.trim() : "";
    const role = typeof b.role === "string" ? b.role.trim() : "";
    const bio = typeof b.bio === "string" ? b.bio.trim() : "";
    if (!name || !role || !bio) {
      return NextResponse.json({ error: "Name, designation, and bio are required." }, { status: 400 });
    }

    const kind =
      typeof b.kind === "string" && (LEADER_KINDS as readonly string[]).includes(b.kind)
        ? b.kind
        : "party";

    const row = await db.leader.create({
      data: {
        name,
        nameHi: typeof b.nameHi === "string" && b.nameHi.trim() ? b.nameHi.trim() : null,
        role,
        roleHi: typeof b.roleHi === "string" && b.roleHi.trim() ? b.roleHi.trim() : null,
        bio,
        bioHi: typeof b.bioHi === "string" && b.bioHi.trim() ? b.bioHi.trim() : null,
        photoUrl: typeof b.photoUrl === "string" && b.photoUrl.trim() ? b.photoUrl.trim() : null,
        kind,
        sortOrder: Number.isFinite(Number(b.sortOrder)) ? Number(b.sortOrder) : 10,
      },
    });
    revalidateTag("portal-data", { expire: 0 });
    revalidatePath("/", "layout");
    return NextResponse.json(row, { status: 201 });
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
}

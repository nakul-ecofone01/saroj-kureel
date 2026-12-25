import { NextResponse } from "next/server";
import { db, hasDatabaseConfigured } from "@/lib/prisma";
import { authFromRequest } from "@/lib/adminAuth";
import { handleAppointmentPost } from "@/lib/intake";

export async function GET(request: Request) {
  const session = authFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  if (!hasDatabaseConfigured()) {
    return NextResponse.json({ error: "database not configured" }, { status: 503 });
  }

  try {
    const rows = await db.appointment.findMany({ orderBy: { createdAt: "desc" } });
    return NextResponse.json(rows);
  } catch {
    return NextResponse.json({ error: "failed to load appointments" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  return handleAppointmentPost(request);
}

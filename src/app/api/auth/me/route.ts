import { NextResponse } from "next/server";
import { authFromRequest } from "@/lib/adminAuth";

export async function GET(request: Request) {
  const session = authFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  return NextResponse.json({
    admin: { id: session.id, email: session.email, name: session.name },
  });
}

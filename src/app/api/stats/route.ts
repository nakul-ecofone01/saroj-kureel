import { NextResponse } from "next/server";
import { db, hasDatabaseConfigured } from "@/lib/prisma";
import { authFromRequest } from "@/lib/adminAuth";
import { GRIEVANCE_CATEGORIES } from "@/lib/adminI18n";
import { isSameDayIST } from "@/lib/adminFormat";

export async function GET(request: Request) {
  const session = authFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  if (!hasDatabaseConfigured()) {
    return NextResponse.json({ error: "database not configured" }, { status: 503 });
  }

  try {
    const now = new Date();
    const istNow = new Date(now.getTime() + 330 * 60 * 1000);
    const monthStartUtc = new Date(
      Date.UTC(istNow.getUTCFullYear(), istNow.getUTCMonth(), 1, 0, 0, 0) - 330 * 60 * 1000
    );

    const [
      grievancesOpen,
      newsPublished,
      appointmentsPending,
      volunteersNew,
      photosPublished,
      latestGrievances,
      approvedAppointments,
      monthGrievances,
    ] = await Promise.all([
      db.grievance.count({ where: { status: { in: ["new", "in_progress"] } } }),
      db.newsItem.count({ where: { published: true } }),
      db.appointment.count({ where: { status: "pending" } }),
      db.volunteer.count({ where: { status: "new" } }),
      db.galleryItem.count({ where: { published: true } }),
      db.grievance.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: { id: true, ticketNo: true, name: true, subject: true, category: true, status: true, createdAt: true },
      }),
      db.appointment.findMany({
        where: { status: "approved" },
        orderBy: { preferred: "asc" },
      }),
      db.grievance.findMany({
        where: { createdAt: { gte: monthStartUtc } },
        select: { category: true },
      }),
    ]);

    const todayAppointments = approvedAppointments.filter((a) => isSameDayIST(a.preferred, now));

    const categoryMap = new Map<string, number>();
    for (const cat of GRIEVANCE_CATEGORIES) categoryMap.set(cat, 0);
    for (const row of monthGrievances) {
      const key = categoryMap.has(row.category) ? row.category : "Other";
      categoryMap.set(key, (categoryMap.get(key) ?? 0) + 1);
    }

    const byCategory = Array.from(categoryMap.entries()).map(([category, count]) => ({
      category,
      count,
    }));

    return NextResponse.json({
      counts: {
        grievancesOpen,
        newsPublished,
        appointmentsPending,
        volunteersNew,
        photosPublished,
      },
      latestGrievances,
      todayAppointments,
      byCategory,
    });
  } catch {
    return NextResponse.json({ error: "failed to load stats" }, { status: 500 });
  }
}

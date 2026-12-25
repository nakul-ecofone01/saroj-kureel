"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { adminJson } from "@/lib/adminApiClient";
import { formatDateTime, formatShortDate } from "@/lib/adminFormat";
import { translateCategory } from "@/lib/adminI18n";
import { useAdminLang } from "@/components/admin/LangProvider";
import { Empty, PageHead, Stamp } from "@/components/admin/AdminUi";

interface StatsResponse {
  counts: {
    grievancesOpen: number;
    newsPublished: number;
    appointmentsPending: number;
    volunteersNew: number;
    photosPublished: number;
  };
  latestGrievances: Array<{
    id: string;
    ticketNo: string;
    name: string;
    subject: string;
    category: string;
    status: string;
    createdAt: string;
  }>;
  todayAppointments: Array<{
    id: string;
    name: string;
    village: string | null;
    purpose: string;
    preferred: string;
  }>;
  byCategory: Array<{ category: string; count: number }>;
}

export default function AdminDashboardPage() {
  const { lang, t } = useAdminLang();
  const [data, setData] = useState<StatsResponse | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    adminJson<StatsResponse>("/api/stats")
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : t.common.errorGeneric));
  }, [t.common.errorGeneric]);

  const counts = data?.counts;
  const maxCat = Math.max(1, ...(data?.byCategory.map((c) => c.count) ?? [1]));

  return (
    <div>
      <PageHead eyebrow={t.dash.eyebrow} title={t.dash.title} sub={t.dash.sub} />

      {error ? (
        <div className="card" style={{ color: "var(--stamp-red)" }}>
          {error}
        </div>
      ) : null}

      {/* Five Register Cards */}
      <div className="statgrid">
        <Link
          href="/admin/grievances"
          className={`statcard ${(counts?.grievancesOpen ?? 0) > 0 ? "urgent" : ""}`}
        >
          <div className="statnum">{counts ? counts.grievancesOpen : "—"}</div>
          <div className="statlabel">{t.dash.cards.grievancesOpen}</div>
        </Link>

        <Link href="/admin/news" className="statcard">
          <div className="statnum">{counts ? counts.newsPublished : "—"}</div>
          <div className="statlabel">{t.dash.cards.newsPublished}</div>
        </Link>

        <Link
          href="/admin/appointments"
          className={`statcard ${(counts?.appointmentsPending ?? 0) > 0 ? "urgent" : ""}`}
        >
          <div className="statnum">{counts ? counts.appointmentsPending : "—"}</div>
          <div className="statlabel">{t.dash.cards.appointmentsPending}</div>
        </Link>

        <Link
          href="/admin/volunteers"
          className={`statcard ${(counts?.volunteersNew ?? 0) > 0 ? "urgent" : ""}`}
        >
          <div className="statnum">{counts ? counts.volunteersNew : "—"}</div>
          <div className="statlabel">{t.dash.cards.volunteersNew}</div>
        </Link>

        <Link href="/admin/gallery" className="statcard">
          <div className="statnum">{counts ? counts.photosPublished : "—"}</div>
          <div className="statlabel">{t.dash.cards.photosPublished}</div>
        </Link>
      </div>

      <div className="dash-grid">
        {/* Left: Latest grievances received */}
        <section className="card">
          <div className="sec-head">
            <h2>{t.dash.latestGrievances}</h2>
            <Link href="/admin/grievances" className="link-plain">
              {t.dash.openRegister}
            </Link>
          </div>

          {!data ? (
            <p style={{ margin: 0, color: "var(--ink-soft)" }}>{t.common.loading}</p>
          ) : data.latestGrievances.length === 0 ? (
            <Empty big={t.grievances.emptyBig} small={t.grievances.emptySmall} />
          ) : (
            <div className="tblwrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>{t.dash.table.ticket}</th>
                    <th>{t.dash.table.appellant}</th>
                    <th>{t.dash.table.subject}</th>
                    <th>{t.dash.table.status}</th>
                  </tr>
                </thead>
                <tbody>
                  {data.latestGrievances.map((g) => (
                    <tr key={g.id}>
                      <td className="serif num" style={{ fontWeight: 700, whiteSpace: "nowrap" }}>
                        {g.ticketNo}
                      </td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{g.name}</div>
                        <div style={{ fontSize: "0.76rem", color: "var(--ink-soft)" }}>
                          {formatShortDate(g.createdAt, lang)}
                        </div>
                      </td>
                      <td>{g.subject}</td>
                      <td>
                        <Stamp value={g.status} labels={t.statuses} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {/* On the desk today */}
          <section className="card">
            <div className="sec-head">
              <h2>{t.dash.onDeskToday}</h2>
              <Link href="/admin/appointments" className="link-plain">
                {t.dash.openDiary}
              </Link>
            </div>

            {!data ? (
              <p style={{ margin: 0, color: "var(--ink-soft)" }}>{t.common.loading}</p>
            ) : data.todayAppointments.length === 0 ? (
              <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--ink-soft)" }}>
                {t.dash.noMeetingsToday}
              </p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {data.todayAppointments.map((a) => (
                  <div
                    key={a.id}
                    style={{
                      paddingBottom: 10,
                      borderBottom: "1px solid var(--rule)",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                      <strong style={{ color: "var(--navy)" }}>{a.name}</strong>
                      <span className="num" style={{ fontSize: "0.78rem", color: "var(--saffron)", fontWeight: 700 }}>
                        {formatDateTime(a.preferred, lang)}
                      </span>
                    </div>
                    {a.village ? (
                      <div style={{ fontSize: "0.78rem", color: "var(--ink-soft)" }}>{a.village}</div>
                    ) : null}
                    <div style={{ fontSize: "0.84rem", marginTop: 2 }}>{a.purpose}</div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Grievances by category — pure CSS bars */}
          <section className="card">
            <div className="sec-head">
              <h2>{t.dash.byCategory}</h2>
            </div>

            {(data?.byCategory ?? []).map((row) => {
              const pct = Math.round((row.count / maxCat) * 100);
              return (
                <div key={row.category} className="bar-row">
                  <span>{translateCategory("grievance", row.category, lang)}</span>
                  <div className="bar-track" aria-hidden="true">
                    <div className="bar-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="num" style={{ textAlign: "right", fontWeight: 700 }}>
                    {row.count}
                  </span>
                </div>
              );
            })}
          </section>

          {/* Quick work */}
          <section className="card">
            <div className="sec-head">
              <h2>{t.dash.quickWork}</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 }}>
              {t.dash.quickLinks.map((q) => (
                <Link key={q.href} href={q.href} className="btn btn-sm" style={{ justifyContent: "flex-start" }}>
                  {q.label}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

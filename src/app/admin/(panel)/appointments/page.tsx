"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { adminJson } from "@/lib/adminApiClient";
import { formatDateTime } from "@/lib/adminFormat";
import { APPOINTMENT_STATUSES } from "@/lib/adminI18n";
import { useAdminLang } from "@/components/admin/LangProvider";
import { Empty, PageHead, Sheet, Stamp, Toast } from "@/components/admin/AdminUi";

interface AppointmentRecord {
  id: string;
  ticketNo: string | null;
  name: string;
  phone: string;
  village: string | null;
  purpose: string;
  preferred: string;
  status: string;
  adminNote: string | null;
  createdAt: string;
}

export default function AdminAppointmentsPage() {
  const { lang, t } = useAdminLang();
  const [rows, setRows] = useState<AppointmentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<AppointmentRecord | null>(null);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  }, []);

  useEffect(() => {
    let active = true;
    adminJson<AppointmentRecord[]>("/api/appointments")
      .then((list) => {
        if (active) setRows(list);
      })
      .catch((err) => {
        if (active) showToast(err instanceof Error ? err.message : t.common.errorGeneric);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [showToast, t.common.errorGeneric]);

  const filtered = useMemo(() => {
    return rows.filter((a) => {
      if (statusFilter !== "all" && a.status !== statusFilter) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        a.name.toLowerCase().includes(q) ||
        a.purpose.toLowerCase().includes(q) ||
        (a.village ?? "").toLowerCase().includes(q) ||
        a.phone.toLowerCase().includes(q)
      );
    });
  }, [rows, statusFilter, query]);

  function openSheet(item: AppointmentRecord) {
    setActive(item);
    setNote(item.adminNote ?? "");
  }

  async function updateAppointment(id: string, status: string, adminNote: string) {
    setSaving(true);
    try {
      const updated = await adminJson<AppointmentRecord>(`/api/appointments/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status, adminNote }),
      });
      setRows((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
      setActive(updated);
      showToast(lang === "hi" ? "भेंट अद्यतन हुई" : "Diary entry updated");
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <PageHead
        eyebrow={t.appointments.eyebrow}
        title={t.appointments.title}
        sub={t.appointments.sub}
      />

      <div className="chips">
        <button
          type="button"
          className={`chip ${statusFilter === "all" ? "on" : ""}`}
          onClick={() => setStatusFilter("all")}
        >
          {t.appointments.allStatuses} ({rows.length})
        </button>
        {APPOINTMENT_STATUSES.map((st) => {
          const count = rows.filter((r) => r.status === st).length;
          return (
            <button
              key={st}
              type="button"
              className={`chip ${statusFilter === st ? "on" : ""}`}
              onClick={() => setStatusFilter(st)}
            >
              {t.statuses[st]} ({count})
            </button>
          );
        })}
      </div>

      <div className="toolbar">
        <input
          type="search"
          className="input"
          style={{ maxWidth: 360 }}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.appointments.search}
        />
      </div>

      {loading ? (
        <div className="card">{t.common.loading}</div>
      ) : filtered.length === 0 ? (
        <Empty big={t.appointments.emptyBig} small={t.appointments.emptySmall} />
      ) : (
        <div className="tblwrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>{t.appointments.preferred}</th>
                <th>{t.grievances.appellantCard}</th>
                <th>{t.appointments.purpose}</th>
                <th>{t.dash.table.status}</th>
                <th>{t.news.columns.actions}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td className="num" style={{ whiteSpace: "nowrap" }}>
                    {formatDateTime(item.preferred, lang)}
                  </td>
                  <td>
                    <strong style={{ color: "var(--navy)" }}>{item.name}</strong>
                    <div style={{ fontSize: "0.78rem", color: "var(--ink-soft)" }}>
                      {item.village || "—"} ·{" "}
                      <a
                        href={`tel:${item.phone.replace(/[^\d+]/g, "")}`}
                        className="link-plain num"
                      >
                        {item.phone}
                      </a>
                    </div>
                  </td>
                  <td>
                    <div>{item.purpose}</div>
                    {item.adminNote ? (
                      <div style={{ fontSize: "0.78rem", color: "var(--ink-soft)", marginTop: 3 }}>
                        {item.adminNote}
                      </div>
                    ) : null}
                  </td>
                  <td>
                    <Stamp value={item.status} labels={t.statuses} />
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => openSheet(item)}
                    >
                      {t.common.edit}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {active ? (
        <Sheet
          title={active.name}
          onClose={() => setActive(null)}
          footer={
            <>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                disabled={saving}
                onClick={() => updateAppointment(active.id, "declined", note)}
              >
                {t.appointments.actions.decline}
              </button>
              <button
                type="button"
                className="btn btn-sm"
                disabled={saving}
                onClick={() => updateAppointment(active.id, "done", note)}
              >
                {t.appointments.actions.markMet}
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={saving}
                onClick={() => updateAppointment(active.id, "approved", note)}
              >
                {t.appointments.actions.approve}
              </button>
            </>
          }
        >
          <div style={{ display: "grid", gap: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="num" style={{ fontSize: "0.86rem", color: "var(--ink-soft)" }}>
                {formatDateTime(active.preferred, lang)}
              </span>
              <Stamp value={active.status} labels={t.statuses} />
            </div>

            <div style={{ fontSize: "0.88rem" }}>
              <strong>{active.village || "—"}</strong> ·{" "}
              <a
                href={`tel:${active.phone.replace(/[^\d+]/g, "")}`}
                className="link-plain num"
              >
                {active.phone}
              </a>
            </div>

            <div>
              <div style={{ fontSize: "0.72rem", textTransform: "uppercase", color: "var(--ink-soft)", fontWeight: 700 }}>
                {t.appointments.purpose}
              </div>
              <p style={{ margin: "4px 0 0" }}>{active.purpose}</p>
            </div>

            <div className="slip-note">
              <div className="field" style={{ marginBottom: 8 }}>
                <label htmlFor="appt-note">{t.appointments.officeNote}</label>
                <textarea
                  id="appt-note"
                  className="textarea"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={t.appointments.notePlaceholder}
                />
              </div>
              <button
                type="button"
                className="btn btn-sm"
                disabled={saving}
                onClick={() => updateAppointment(active.id, active.status, note)}
              >
                {t.appointments.actions.saveNote}
              </button>
            </div>
          </div>
        </Sheet>
      ) : null}

      <Toast text={toast} />
    </div>
  );
}

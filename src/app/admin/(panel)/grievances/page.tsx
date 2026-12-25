"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { adminJson } from "@/lib/adminApiClient";
import { formatDateTime, formatShortDate } from "@/lib/adminFormat";
import {
  ADMIN_STATUS_KEYS,
  GRIEVANCE_CATEGORIES,
  translateCategory,
} from "@/lib/adminI18n";
import { useAdminLang } from "@/components/admin/LangProvider";
import { Empty, PageHead, Stamp, Toast } from "@/components/admin/AdminUi";

interface GrievanceRecord {
  id: string;
  ticketNo: string;
  name: string;
  phone: string;
  email: string | null;
  village: string | null;
  category: string;
  subject: string;
  details: string;
  status: string;
  adminNote: string | null;
  createdAt: string;
}

export default function AdminGrievancesPage() {
  const { lang, t } = useAdminLang();
  const [rows, setRows] = useState<GrievanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [catFilter, setCatFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  }, []);

  useEffect(() => {
    let active = true;
    adminJson<GrievanceRecord[]>("/api/grievances")
      .then((list) => {
        if (!active) return;
        setRows(list);
        setSelectedId((prev) => prev ?? list[0]?.id ?? null);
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
    return rows.filter((g) => {
      if (statusFilter !== "all" && g.status !== statusFilter) return false;
      if (catFilter !== "all" && g.category !== catFilter) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        g.ticketNo.toLowerCase().includes(q) ||
        g.name.toLowerCase().includes(q) ||
        g.subject.toLowerCase().includes(q) ||
        (g.village ?? "").toLowerCase().includes(q) ||
        g.phone.toLowerCase().includes(q)
      );
    });
  }, [rows, statusFilter, catFilter, query]);

  const activeItem =
    filtered.find((g) => g.id === selectedId) ?? filtered[0] ?? null;

  const note = activeItem ? (noteDrafts[activeItem.id] ?? activeItem.adminNote ?? "") : "";

  async function updateTicket(nextStatus: string, nextNote: string) {
    if (!activeItem) return;
    setSaving(true);
    try {
      const updated = await adminJson<GrievanceRecord>(
        `/api/grievances/${activeItem.id}`,
        {
          method: "PUT",
          body: JSON.stringify({ status: nextStatus, adminNote: nextNote }),
        }
      );
      setRows((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
      setNoteDrafts((prev) => ({
        ...prev,
        [updated.id]: updated.adminNote ?? "",
      }));
      showToast(lang === "hi" ? "टिकट अद्यतन हुआ" : "Ticket updated");
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <PageHead
        eyebrow={t.grievances.eyebrow}
        title={t.grievances.title}
        sub={t.grievances.sub}
      />

      <div className="chips">
        <button
          type="button"
          className={`chip ${statusFilter === "all" ? "on" : ""}`}
          onClick={() => setStatusFilter("all")}
        >
          {t.grievances.allStatuses} ({rows.length})
        </button>
        {ADMIN_STATUS_KEYS.map((st) => {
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
        <div className="toolbar-group">
          <input
            type="search"
            className="input"
            style={{ maxWidth: 360 }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.grievances.search}
          />
          <select
            className="select"
            style={{ maxWidth: 210 }}
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
          >
            <option value="all">{t.grievances.allCategories}</option>
            {GRIEVANCE_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {translateCategory("grievance", c, lang)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="card">{t.common.loading}</div>
      ) : filtered.length === 0 ? (
        <Empty big={t.grievances.emptyBig} small={t.grievances.emptySmall} />
      ) : (
        <div className="split-pane">
          <div className="ticket-list" role="listbox" aria-label={t.grievances.title}>
            {filtered.map((g) => {
              const sel = activeItem?.id === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  role="option"
                  aria-selected={sel}
                  className={`ticket-item ${sel ? "sel" : ""}`}
                  onClick={() => setSelectedId(g.id)}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <span className="serif num" style={{ fontWeight: 700, fontSize: "0.84rem" }}>
                      {g.ticketNo}
                    </span>
                    <Stamp value={g.status} labels={t.statuses} />
                  </div>
                  <div style={{ fontWeight: 700, color: "var(--navy)", marginTop: 4 }}>
                    {g.subject}
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "var(--ink-soft)", marginTop: 3 }}>
                    {g.name}
                    {g.village ? ` · ${g.village}` : ""} · {formatShortDate(g.createdAt, lang)}
                  </div>
                </button>
              );
            })}
          </div>

          {activeItem ? (
            <section className="card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 12,
                  paddingBottom: 12,
                  borderBottom: "3px double var(--rule-strong)",
                }}
              >
                <div>
                  <div className="serif num" style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--navy)" }}>
                    {activeItem.ticketNo}
                  </div>
                  <h2 style={{ margin: "4px 0 0", fontSize: "1.05rem", color: "var(--ink)" }}>
                    {activeItem.subject}
                  </h2>
                </div>
                <Stamp value={activeItem.status} labels={t.statuses} />
              </div>

              {/* Appellant card */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: 10,
                  marginTop: 14,
                  padding: "12px 14px",
                  background: "var(--paper)",
                  border: "1px solid var(--rule)",
                  fontSize: "0.84rem",
                }}
              >
                <div>
                  <div style={{ fontSize: "0.7rem", textTransform: "uppercase", color: "var(--ink-soft)" }}>
                    {t.grievances.appellantCard}
                  </div>
                  <strong>{activeItem.name}</strong>
                </div>
                <div>
                  <div style={{ fontSize: "0.7rem", textTransform: "uppercase", color: "var(--ink-soft)" }}>
                    {t.grievances.phone}
                  </div>
                  <a
                    href={`tel:${activeItem.phone.replace(/[^\d+]/g, "")}`}
                    className="link-plain num"
                  >
                    {activeItem.phone}
                  </a>
                  {activeItem.email ? (
                    <div style={{ marginTop: 2 }}>
                      <a href={`mailto:${activeItem.email}`} className="link-plain">
                        {activeItem.email}
                      </a>
                    </div>
                  ) : null}
                </div>
                <div>
                  <div style={{ fontSize: "0.7rem", textTransform: "uppercase", color: "var(--ink-soft)" }}>
                    {t.grievances.village}
                  </div>
                  <span>{activeItem.village || "—"}</span>
                </div>
                <div>
                  <div style={{ fontSize: "0.7rem", textTransform: "uppercase", color: "var(--ink-soft)" }}>
                    {t.grievances.category}
                  </div>
                  <span>{translateCategory("grievance", activeItem.category, lang)}</span>
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <div style={{ fontSize: "0.7rem", textTransform: "uppercase", color: "var(--ink-soft)" }}>
                    {t.grievances.received}
                  </div>
                  <span className="num">{formatDateTime(activeItem.createdAt, lang)}</span>
                </div>
              </div>

              <div style={{ marginTop: 14 }}>
                <div style={{ fontSize: "0.73rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-soft)" }}>
                  {t.grievances.fullComplaint}
                </div>
                <p style={{ margin: "6px 0 0", fontSize: "0.93rem", lineHeight: 1.6 }}>
                  {activeItem.details}
                </p>
              </div>

              <div className="slip-note">
                <div className="field" style={{ marginBottom: 10 }}>
                  <label htmlFor="grv-office-note">{t.grievances.officeNote}</label>
                  <textarea
                    id="grv-office-note"
                    className="textarea"
                    value={note}
                    onChange={(e) =>
                      setNoteDrafts((prev) => ({ ...prev, [activeItem.id]: e.target.value }))
                    }
                    placeholder={t.grievances.notePlaceholder}
                  />
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {activeItem.status === "new" ? (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={saving}
                      onClick={() => updateTicket("in_progress", note)}
                    >
                      {t.grievances.actions.takeUp}
                    </button>
                  ) : null}

                  {activeItem.status !== "resolved" ? (
                    <button
                      type="button"
                      className="btn btn-saffron btn-sm"
                      disabled={saving}
                      onClick={() => updateTicket("resolved", note)}
                    >
                      {t.grievances.actions.dispose}
                    </button>
                  ) : null}

                  {activeItem.status !== "closed" ? (
                    <button
                      type="button"
                      className="btn btn-sm"
                      disabled={saving}
                      onClick={() => updateTicket("closed", note)}
                    >
                      {t.grievances.actions.close}
                    </button>
                  ) : null}

                  {activeItem.status !== "new" && activeItem.status !== "in_progress" ? (
                    <button
                      type="button"
                      className="btn btn-sm"
                      disabled={saving}
                      onClick={() => updateTicket("in_progress", note)}
                    >
                      {t.grievances.actions.reopen}
                    </button>
                  ) : null}

                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    disabled={saving}
                    onClick={() => updateTicket(activeItem.status, note)}
                  >
                    {saving ? t.common.saving : t.grievances.actions.saveTicket}
                  </button>
                </div>
              </div>
            </section>
          ) : (
            <div className="card">{t.grievances.selectPrompt}</div>
          )}
        </div>
      )}

      <Toast text={toast} />
    </div>
  );
}

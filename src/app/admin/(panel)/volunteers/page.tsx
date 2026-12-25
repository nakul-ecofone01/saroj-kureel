"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { adminJson } from "@/lib/adminApiClient";
import { VOLUNTEER_STATUSES } from "@/lib/adminI18n";
import { useAdminLang } from "@/components/admin/LangProvider";
import { Empty, PageHead, Stamp, Toast } from "@/components/admin/AdminUi";

interface VolunteerRecord {
  id: string;
  name: string;
  phone: string;
  village: string | null;
  booth: string | null;
  skill: string | null;
  status: string;
  createdAt: string;
}

export default function AdminVolunteersPage() {
  const { lang, t } = useAdminLang();
  const [rows, setRows] = useState<VolunteerRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState("");

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  }, []);

  useEffect(() => {
    let active = true;
    adminJson<VolunteerRecord[]>("/api/volunteers")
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
    return rows.filter((v) => {
      if (statusFilter !== "all" && v.status !== statusFilter) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        v.name.toLowerCase().includes(q) ||
        (v.village ?? "").toLowerCase().includes(q) ||
        (v.booth ?? "").toLowerCase().includes(q) ||
        (v.skill ?? "").toLowerCase().includes(q) ||
        v.phone.toLowerCase().includes(q)
      );
    });
  }, [rows, statusFilter, query]);

  async function setStatus(id: string, status: string) {
    try {
      const updated = await adminJson<VolunteerRecord>(`/api/volunteers/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });
      setRows((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
      showToast(lang === "hi" ? "स्थिति अद्यतन हुई" : "Status updated");
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.errorGeneric);
    }
  }

  async function removeRow(id: string) {
    if (!window.confirm(t.common.confirmDelete)) return;
    try {
      await adminJson(`/api/volunteers/${id}`, { method: "DELETE" });
      setRows((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.errorGeneric);
    }
  }

  return (
    <div>
      <PageHead
        eyebrow={t.volunteers.eyebrow}
        title={t.volunteers.title}
        sub={t.volunteers.sub}
      />

      <div className="chips">
        <button
          type="button"
          className={`chip ${statusFilter === "all" ? "on" : ""}`}
          onClick={() => setStatusFilter("all")}
        >
          {t.volunteers.allStatuses} ({rows.length})
        </button>
        {VOLUNTEER_STATUSES.map((st) => {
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
          placeholder={t.volunteers.search}
        />
      </div>

      {loading ? (
        <div className="card">{t.common.loading}</div>
      ) : filtered.length === 0 ? (
        <Empty big={t.volunteers.emptyBig} small={t.volunteers.emptySmall} />
      ) : (
        <div className="tblwrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>{t.volunteers.columns.name}</th>
                <th>{t.volunteers.columns.village}</th>
                <th>{t.volunteers.columns.booth}</th>
                <th>{t.volunteers.columns.skill}</th>
                <th>{t.volunteers.columns.status}</th>
                <th>{t.volunteers.columns.actions}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => (
                <tr key={v.id}>
                  <td>
                    <strong style={{ color: "var(--navy)" }}>{v.name}</strong>
                    <div style={{ fontSize: "0.78rem" }}>
                      <a
                        href={`tel:${v.phone.replace(/[^\d+]/g, "")}`}
                        className="link-plain num"
                      >
                        {v.phone}
                      </a>
                    </div>
                  </td>
                  <td>{v.village || "—"}</td>
                  <td>{v.booth || "—"}</td>
                  <td>{v.skill || "—"}</td>
                  <td>
                    <Stamp value={v.status} labels={t.statuses} />
                  </td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <div style={{ display: "inline-flex", gap: 6, flexWrap: "wrap" }}>
                      {v.status !== "contacted" ? (
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() => setStatus(v.id, "contacted")}
                        >
                          {t.volunteers.actions.contacted}
                        </button>
                      ) : null}
                      {v.status !== "active" ? (
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => setStatus(v.id, "active")}
                        >
                          {t.volunteers.actions.active}
                        </button>
                      ) : null}
                      {v.status !== "new" ? (
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() => setStatus(v.id, "new")}
                        >
                          {t.volunteers.actions.reset}
                        </button>
                      ) : null}
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => removeRow(v.id)}
                      >
                        {t.common.delete}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Toast text={toast} />
    </div>
  );
}

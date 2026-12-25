"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { adminJson } from "@/lib/adminApiClient";
import { leaderInitials } from "@/lib/adminFormat";
import { LEADER_KINDS, translateCategory } from "@/lib/adminI18n";
import { useAdminLang } from "@/components/admin/LangProvider";
import { Empty, PageHead, Sheet, Toast } from "@/components/admin/AdminUi";

interface LeaderRecord {
  id: string;
  name: string;
  nameHi: string | null;
  role: string;
  roleHi: string | null;
  bio: string;
  bioHi: string | null;
  photoUrl: string | null;
  kind: string;
  sortOrder: number;
}

interface LeaderDraft {
  id?: string;
  name: string;
  nameHi: string;
  role: string;
  roleHi: string;
  kind: string;
  sortOrder: number;
  bio: string;
  bioHi: string;
  photoUrl: string;
}

function emptyLeaderDraft(nextOrder: number): LeaderDraft {
  return {
    name: "",
    nameHi: "",
    role: "",
    roleHi: "",
    kind: "party",
    sortOrder: nextOrder,
    bio: "",
    bioHi: "",
    photoUrl: "",
  };
}

export default function AdminLeadershipPage() {
  const { lang, t } = useAdminLang();
  const [rows, setRows] = useState<LeaderRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState<LeaderDraft | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  }, []);

  const refreshRows = useCallback(async () => {
    const list = await adminJson<LeaderRecord[]>("/api/leaders");
    setRows([...list].sort((a, b) => a.sortOrder - b.sortOrder));
  }, []);

  useEffect(() => {
    let active = true;
    adminJson<LeaderRecord[]>("/api/leaders")
      .then((list) => {
        if (active) setRows([...list].sort((a, b) => a.sortOrder - b.sortOrder));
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

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !draft) return;
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const data = await adminJson<{ url: string }>("/api/upload", {
        method: "POST",
        body: form,
      });
      setDraft({ ...draft, photoUrl: data.url });
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setUploading(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!draft) return;
    setSaving(true);
    try {
      const payload = {
        name: draft.name,
        nameHi: draft.nameHi || null,
        role: draft.role,
        roleHi: draft.roleHi || null,
        kind: draft.kind,
        sortOrder: Number(draft.sortOrder) || 0,
        bio: draft.bio,
        bioHi: draft.bioHi || null,
        photoUrl: draft.photoUrl || null,
      };
      if (draft.id) {
        await adminJson(`/api/leaders/${draft.id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      } else {
        await adminJson("/api/leaders", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }
      setDraft(null);
      await refreshRows();
      showToast(lang === "hi" ? "नेतृत्व कार्ड सहेजा गया" : "Leader card saved");
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setSaving(false);
    }
  }

  async function removeRow(id: string) {
    if (!window.confirm(t.common.confirmDelete)) return;
    try {
      await adminJson(`/api/leaders/${id}`, { method: "DELETE" });
      await refreshRows();
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.errorGeneric);
    }
  }

  return (
    <div>
      <PageHead
        eyebrow={t.leadership.eyebrow}
        title={t.leadership.title}
        sub={t.leadership.sub}
      />

      <div className="toolbar">
        <div />
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setDraft(emptyLeaderDraft(rows.length))}
        >
          + {t.leadership.addNew}
        </button>
      </div>

      {loading ? (
        <div className="card">{t.common.loading}</div>
      ) : rows.length === 0 ? (
        <Empty big={t.leadership.emptyBig} small={t.leadership.emptySmall} />
      ) : (
        <div className="leader-grid">
          {rows.map((item) => (
            <article key={item.id} className="leader-card" style={{ padding: 16 }}>
              <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                {item.photoUrl ? (
                  <div
                    style={{
                      position: "relative",
                      width: 68,
                      height: 68,
                      borderRadius: 999,
                      border: "2px solid var(--navy)",
                      overflow: "hidden",
                      flexShrink: 0,
                      background: "#fff",
                    }}
                  >
                    <Image
                      src={item.photoUrl}
                      alt={item.name}
                      fill
                      unoptimized
                      style={{ objectFit: "cover", objectPosition: "top" }}
                    />
                  </div>
                ) : (
                  <div className="monogram" aria-hidden="true">
                    {leaderInitials(item.name)}
                  </div>
                )}

                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "center" }}>
                    <span style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", color: "var(--saffron)" }}>
                      {translateCategory("leaderKind", item.kind, lang)}
                    </span>
                    <span className="stamp num">#{item.sortOrder}</span>
                  </div>

                  <h2 style={{ margin: "4px 0 2px", fontSize: "1.02rem", color: "var(--navy)" }}>
                    {lang === "hi" && item.nameHi ? item.nameHi : item.name}
                  </h2>
                  <div style={{ fontSize: "0.84rem", fontWeight: 600, color: "var(--ink)" }}>
                    {lang === "hi" && item.roleHi ? item.roleHi : item.role}
                  </div>
                  <p style={{ margin: "6px 0 12px", fontSize: "0.84rem", color: "var(--ink-soft)" }}>
                    {lang === "hi" && item.bioHi ? item.bioHi : item.bio}
                  </p>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() =>
                        setDraft({
                          id: item.id,
                          name: item.name,
                          nameHi: item.nameHi ?? "",
                          role: item.role,
                          roleHi: item.roleHi ?? "",
                          kind: item.kind,
                          sortOrder: item.sortOrder,
                          bio: item.bio,
                          bioHi: item.bioHi ?? "",
                          photoUrl: item.photoUrl ?? "",
                        })
                      }
                    >
                      {t.common.edit}
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => removeRow(item.id)}
                    >
                      {t.common.delete}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {draft ? (
        <Sheet
          title={draft.id ? t.leadership.editEntry : t.leadership.addNew}
          onClose={() => setDraft(null)}
          footer={
            <>
              <button type="button" className="btn" onClick={() => setDraft(null)}>
                {t.common.cancel}
              </button>
              <button
                type="submit"
                form="leader-form"
                className="btn btn-primary"
                disabled={saving || uploading}
              >
                {saving ? t.common.saving : t.common.save}
              </button>
            </>
          }
        >
          <form id="leader-form" onSubmit={handleSave}>
            <div className="form-row-2">
              <div className="field">
                <label htmlFor="ld-name">{t.leadership.fields.name}</label>
                <input
                  id="ld-name"
                  className="input"
                  required
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                />
              </div>

              <div className="field">
                <label htmlFor="ld-name-hi">{t.leadership.fields.nameHi}</label>
                <input
                  id="ld-name-hi"
                  className="input"
                  value={draft.nameHi}
                  onChange={(e) => setDraft({ ...draft, nameHi: e.target.value })}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="ld-role">{t.leadership.fields.role}</label>
                <input
                  id="ld-role"
                  className="input"
                  required
                  value={draft.role}
                  onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                />
              </div>

              <div className="field">
                <label htmlFor="ld-role-hi">{t.leadership.fields.roleHi}</label>
                <input
                  id="ld-role-hi"
                  className="input"
                  value={draft.roleHi}
                  onChange={(e) => setDraft({ ...draft, roleHi: e.target.value })}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="ld-kind">{t.leadership.fields.kind}</label>
                <select
                  id="ld-kind"
                  className="select"
                  value={draft.kind}
                  onChange={(e) => setDraft({ ...draft, kind: e.target.value })}
                >
                  {LEADER_KINDS.map((k) => (
                    <option key={k} value={k}>
                      {translateCategory("leaderKind", k, lang)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="ld-order">{t.leadership.fields.sortOrder}</label>
                <input
                  id="ld-order"
                  type="number"
                  className="input num"
                  value={draft.sortOrder}
                  onChange={(e) =>
                    setDraft({ ...draft, sortOrder: Number(e.target.value) })
                  }
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="ld-bio">{t.leadership.fields.bio}</label>
              <textarea
                id="ld-bio"
                className="textarea"
                required
                value={draft.bio}
                onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
              />
            </div>

            <div className="field">
              <label htmlFor="ld-bio-hi">{t.leadership.fields.bioHi}</label>
              <textarea
                id="ld-bio-hi"
                className="textarea"
                value={draft.bioHi}
                onChange={(e) => setDraft({ ...draft, bioHi: e.target.value })}
              />
            </div>

            <div className="field">
              <label htmlFor="ld-upload">{t.leadership.fields.uploadFile}</label>
              <input
                id="ld-upload"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleFileUpload}
              />
            </div>

            <div className="field">
              <label htmlFor="ld-url">{t.leadership.fields.photoUrl}</label>
              <input
                id="ld-url"
                className="input"
                value={draft.photoUrl}
                onChange={(e) => setDraft({ ...draft, photoUrl: e.target.value })}
                placeholder="/images/leadership/anupriya-patel.webp"
              />
            </div>
          </form>
        </Sheet>
      ) : null}

      <Toast text={toast} />
    </div>
  );
}

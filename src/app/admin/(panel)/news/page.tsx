"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { adminJson } from "@/lib/adminApiClient";
import { formatShortDate, toDateInputValue } from "@/lib/adminFormat";
import { NEWS_CATEGORIES, translateCategory } from "@/lib/adminI18n";
import { useAdminLang } from "@/components/admin/LangProvider";
import { Empty, PageHead, Sheet, Stamp, Toast } from "@/components/admin/AdminUi";

interface NewsRecord {
  id: string;
  slug: string | null;
  title: string;
  titleHi: string | null;
  category: string;
  body: string;
  bodyHi: string | null;
  imageUrl: string | null;
  date: string;
  isNew: boolean;
  published: boolean;
}

interface NewsDraft {
  id?: string;
  title: string;
  titleHi: string;
  category: string;
  date: string;
  imageUrl: string;
  body: string;
  bodyHi: string;
  isNew: boolean;
  published: boolean;
}

function emptyDraft(): NewsDraft {
  return {
    title: "",
    titleHi: "",
    category: "Development",
    date: toDateInputValue(new Date()),
    imageUrl: "",
    body: "",
    bodyHi: "",
    isNew: false,
    published: true,
  };
}

export default function AdminNewsPage() {
  const { lang, t } = useAdminLang();
  const [rows, setRows] = useState<NewsRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [section, setSection] = useState("all");
  const [draft, setDraft] = useState<NewsDraft | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  }, []);

  const refreshRows = useCallback(async () => {
    const list = await adminJson<NewsRecord[]>("/api/news");
    setRows(list);
  }, []);

  useEffect(() => {
    let active = true;
    adminJson<NewsRecord[]>("/api/news")
      .then((list) => {
        if (!active) return;
        setRows(list);
        if (new URLSearchParams(window.location.search).get("new") === "1") {
          setDraft(emptyDraft());
        }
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

  const filtered = rows.filter((item) => {
    if (section !== "all" && item.category !== section) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      (item.titleHi ?? "").toLowerCase().includes(q) ||
      item.body.toLowerCase().includes(q)
    );
  });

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
      setDraft({ ...draft, imageUrl: data.url });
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
        title: draft.title,
        titleHi: draft.titleHi || null,
        category: draft.category,
        date: draft.date,
        imageUrl: draft.imageUrl || null,
        body: draft.body,
        bodyHi: draft.bodyHi || null,
        isNew: draft.isNew,
        published: draft.published,
      };
      if (draft.id) {
        await adminJson(`/api/news/${draft.id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      } else {
        await adminJson("/api/news", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }
      setDraft(null);
      await refreshRows();
      showToast(lang === "hi" ? "समाचार सहेजा गया" : "News entry saved");
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm(t.common.confirmDelete)) return;
    try {
      await adminJson(`/api/news/${id}`, { method: "DELETE" });
      await refreshRows();
      showToast(lang === "hi" ? "प्रविष्टि हटाई गई" : "Entry removed");
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.errorGeneric);
    }
  }

  return (
    <div>
      <PageHead eyebrow={t.news.eyebrow} title={t.news.title} sub={t.news.sub} />

      <div className="toolbar">
        <div className="toolbar-group">
          <input
            type="search"
            className="input"
            style={{ maxWidth: 320 }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.news.search}
          />
          <select
            className="select"
            style={{ maxWidth: 210 }}
            value={section}
            onChange={(e) => setSection(e.target.value)}
          >
            <option value="all">{t.news.allSections}</option>
            {NEWS_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {translateCategory("news", c, lang)}
              </option>
            ))}
          </select>
        </div>

        <button type="button" className="btn btn-primary" onClick={() => setDraft(emptyDraft())}>
          + {t.news.addNew}
        </button>
      </div>

      {loading ? (
        <div className="card">{t.common.loading}</div>
      ) : filtered.length === 0 ? (
        <Empty big={t.news.emptyBig} small={t.news.emptySmall} />
      ) : (
        <div className="tblwrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>{t.news.columns.date}</th>
                <th>{t.news.columns.headline}</th>
                <th>{t.news.columns.section}</th>
                <th>{t.news.columns.status}</th>
                <th>{t.news.columns.actions}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td className="num" style={{ whiteSpace: "nowrap" }}>
                    {formatShortDate(item.date, lang)}
                  </td>
                  <td>
                    <div style={{ fontWeight: 700, color: "var(--navy)" }}>
                      {lang === "hi" && item.titleHi ? item.titleHi : item.title}
                      {item.isNew ? (
                        <span className="stamp st-highlight" style={{ marginLeft: 8 }}>
                          {t.news.newMarker}
                        </span>
                      ) : null}
                    </div>
                    {lang === "hi" ? (
                      <div style={{ fontSize: "0.78rem", color: "var(--ink-soft)", marginTop: 2 }}>
                        {item.title}
                      </div>
                    ) : item.titleHi ? (
                      <div style={{ fontSize: "0.78rem", color: "var(--ink-soft)", marginTop: 2 }}>
                        {item.titleHi}
                      </div>
                    ) : null}
                  </td>
                  <td>{translateCategory("news", item.category, lang)}</td>
                  <td>
                    <Stamp
                      value={item.published ? "pub" : "draft"}
                      labels={{ pub: t.news.publishedStamp, draft: t.news.draftStamp }}
                    />
                  </td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <div style={{ display: "inline-flex", gap: 6 }}>
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() =>
                          setDraft({
                            id: item.id,
                            title: item.title,
                            titleHi: item.titleHi ?? "",
                            category: item.category,
                            date: toDateInputValue(item.date),
                            imageUrl: item.imageUrl ?? "",
                            body: item.body,
                            bodyHi: item.bodyHi ?? "",
                            isNew: item.isNew,
                            published: item.published,
                          })
                        }
                      >
                        {t.common.edit}
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(item.id)}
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

      {draft ? (
        <Sheet
          title={draft.id ? t.news.editEntry : t.news.addNew}
          onClose={() => setDraft(null)}
          footer={
            <>
              <button type="button" className="btn" onClick={() => setDraft(null)}>
                {t.common.cancel}
              </button>
              <button type="submit" form="news-form" className="btn btn-primary" disabled={saving}>
                {saving ? t.common.saving : t.common.save}
              </button>
            </>
          }
        >
          <form id="news-form" onSubmit={handleSave}>
            <div className="field">
              <label htmlFor="news-title">{t.news.fields.title}</label>
              <input
                id="news-title"
                className="input"
                required
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              />
            </div>

            <div className="field">
              <label htmlFor="news-title-hi">{t.news.fields.titleHi}</label>
              <input
                id="news-title-hi"
                className="input"
                value={draft.titleHi}
                onChange={(e) => setDraft({ ...draft, titleHi: e.target.value })}
              />
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="news-cat">{t.news.fields.section}</label>
                <select
                  id="news-cat"
                  className="select"
                  value={draft.category}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                >
                  {NEWS_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {translateCategory("news", c, lang)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="news-date">{t.news.fields.date}</label>
                <input
                  id="news-date"
                  type="date"
                  className="input"
                  required
                  value={draft.date}
                  onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="news-image">{t.news.fields.imageUrl}</label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <input
                  id="news-image"
                  className="input"
                  style={{ flex: 1, minWidth: 200 }}
                  value={draft.imageUrl}
                  onChange={(e) => setDraft({ ...draft, imageUrl: e.target.value })}
                  placeholder="/images/gallery/ghatampur-meeting-sep2026.webp"
                />
                <label className="btn btn-sm" style={{ alignSelf: "center" }}>
                  {uploading ? t.common.uploading : t.common.uploadChoose}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    onChange={handleFileUpload}
                    style={{ display: "none" }}
                  />
                </label>
              </div>
              {draft.imageUrl ? (
                <div style={{ position: "relative", height: 140, marginTop: 8, border: "1px solid var(--rule)" }}>
                  <Image
                    src={draft.imageUrl}
                    alt={draft.title || "Preview"}
                    fill
                    unoptimized
                    style={{ objectFit: "cover", objectPosition: "top" }}
                  />
                </div>
              ) : null}
            </div>

            <div className="field">
              <label htmlFor="news-body">{t.news.fields.body}</label>
              <textarea
                id="news-body"
                className="textarea"
                required
                value={draft.body}
                onChange={(e) => setDraft({ ...draft, body: e.target.value })}
              />
            </div>

            <div className="field">
              <label htmlFor="news-body-hi">{t.news.fields.bodyHi}</label>
              <textarea
                id="news-body-hi"
                className="textarea"
                value={draft.bodyHi}
                onChange={(e) => setDraft({ ...draft, bodyHi: e.target.value })}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label className="check-row">
                <input
                  type="checkbox"
                  checked={draft.isNew}
                  onChange={(e) => setDraft({ ...draft, isNew: e.target.checked })}
                />
                <span>{t.news.fields.isNew}</span>
              </label>

              <label className="check-row">
                <input
                  type="checkbox"
                  checked={draft.published}
                  onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
                />
                <span>{t.news.fields.published}</span>
              </label>
            </div>
          </form>
        </Sheet>
      ) : null}

      <Toast text={toast} />
    </div>
  );
}

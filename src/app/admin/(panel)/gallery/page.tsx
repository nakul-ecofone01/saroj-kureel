"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { adminJson } from "@/lib/adminApiClient";
import { formatShortDate, toDateInputValue } from "@/lib/adminFormat";
import { GALLERY_ALBUMS, translateCategory } from "@/lib/adminI18n";
import { useAdminLang } from "@/components/admin/LangProvider";
import { Empty, PageHead, Sheet, Stamp, Toast } from "@/components/admin/AdminUi";

interface GalleryRecord {
  id: string;
  title: string;
  titleHi: string | null;
  category: string;
  url: string;
  date: string;
  published: boolean;
}

interface GalleryDraft {
  title: string;
  titleHi: string;
  category: string;
  date: string;
  url: string;
  published: boolean;
}

function emptyPhotoDraft(): GalleryDraft {
  return {
    title: "",
    titleHi: "",
    category: "Programmes",
    date: toDateInputValue(new Date()),
    url: "",
    published: true,
  };
}

export default function AdminGalleryPage() {
  const { lang, t } = useAdminLang();
  const [rows, setRows] = useState<GalleryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [album, setAlbum] = useState("all");
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState<GalleryDraft | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  }, []);

  useEffect(() => {
    let active = true;
    adminJson<GalleryRecord[]>("/api/gallery")
      .then((list) => {
        if (!active) return;
        setRows(list);
        if (new URLSearchParams(window.location.search).get("new") === "1") {
          setDraft(emptyPhotoDraft());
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
    if (album !== "all" && item.category !== album) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      (item.titleHi ?? "").toLowerCase().includes(q)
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
      setDraft({ ...draft, url: data.url });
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
      const created = await adminJson<GalleryRecord>("/api/gallery", {
        method: "POST",
        body: JSON.stringify(draft),
      });
      setRows((prev) => [created, ...prev]);
      setDraft(null);
      showToast(lang === "hi" ? "चित्र सहेजा गया" : "Photograph added");
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setSaving(false);
    }
  }

  async function togglePublished(item: GalleryRecord) {
    try {
      const updated = await adminJson<GalleryRecord>(`/api/gallery/${item.id}`, {
        method: "PUT",
        body: JSON.stringify({ published: !item.published }),
      });
      setRows((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.errorGeneric);
    }
  }

  async function removePhoto(id: string) {
    if (!window.confirm(t.common.confirmDelete)) return;
    try {
      await adminJson(`/api/gallery/${id}`, { method: "DELETE" });
      setRows((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.errorGeneric);
    }
  }

  return (
    <div>
      <PageHead eyebrow={t.gallery.eyebrow} title={t.gallery.title} sub={t.gallery.sub} />

      <div className="toolbar">
        <div className="toolbar-group">
          <input
            type="search"
            className="input"
            style={{ maxWidth: 300 }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.gallery.search}
          />
          <select
            className="select"
            style={{ maxWidth: 210 }}
            value={album}
            onChange={(e) => setAlbum(e.target.value)}
          >
            <option value="all">{t.gallery.allAlbums}</option>
            {GALLERY_ALBUMS.map((a) => (
              <option key={a} value={a}>
                {translateCategory("gallery", a, lang)}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setDraft(emptyPhotoDraft())}
        >
          + {t.gallery.addNew}
        </button>
      </div>

      {loading ? (
        <div className="card">{t.common.loading}</div>
      ) : filtered.length === 0 ? (
        <Empty big={t.gallery.emptyBig} small={t.gallery.emptySmall} />
      ) : (
        <div className="album-grid">
          {filtered.map((item) => (
            <article key={item.id} className="photo-card">
              <div className="photo-thumb">
                <Image
                  src={item.url}
                  alt={lang === "hi" && item.titleHi ? item.titleHi : item.title}
                  fill
                  unoptimized
                  style={{ objectFit: "cover", objectPosition: "top" }}
                />
              </div>

              <div style={{ padding: "12px 14px", display: "flex", flexDirection: "column", flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--saffron)" }}>
                    {translateCategory("gallery", item.category, lang)}
                  </span>
                  <Stamp
                    value={item.published ? "pub" : "draft"}
                    labels={{ pub: t.news.publishedStamp, draft: t.news.draftStamp }}
                  />
                </div>

                <h2 style={{ fontSize: "0.93rem", fontWeight: 700, color: "var(--navy)", margin: "6px 0 4px", lineHeight: 1.35 }}>
                  {lang === "hi" && item.titleHi ? item.titleHi : item.title}
                </h2>
                <div className="num" style={{ fontSize: "0.76rem", color: "var(--ink-soft)", marginBottom: 10 }}>
                  {formatShortDate(item.date, lang)}
                </div>

                <div style={{ marginTop: "auto", display: "flex", gap: 8 }}>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => togglePublished(item)}
                  >
                    {item.published ? t.gallery.hide : t.gallery.show}
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => removePhoto(item.id)}
                  >
                    {t.common.delete}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {draft ? (
        <Sheet
          title={t.gallery.addNew}
          onClose={() => setDraft(null)}
          footer={
            <>
              <button type="button" className="btn" onClick={() => setDraft(null)}>
                {t.common.cancel}
              </button>
              <button
                type="submit"
                form="gallery-form"
                className="btn btn-primary"
                disabled={saving || uploading || !draft.url}
              >
                {saving ? t.common.saving : t.common.save}
              </button>
            </>
          }
        >
          <form id="gallery-form" onSubmit={handleSave}>
            <div className="field">
              <label htmlFor="gal-title">{t.gallery.fields.title}</label>
              <input
                id="gal-title"
                className="input"
                required
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              />
            </div>

            <div className="field">
              <label htmlFor="gal-title-hi">{t.gallery.fields.titleHi}</label>
              <input
                id="gal-title-hi"
                className="input"
                value={draft.titleHi}
                onChange={(e) => setDraft({ ...draft, titleHi: e.target.value })}
              />
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="gal-album">{t.gallery.fields.album}</label>
                <select
                  id="gal-album"
                  className="select"
                  value={draft.category}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                >
                  {GALLERY_ALBUMS.map((a) => (
                    <option key={a} value={a}>
                      {translateCategory("gallery", a, lang)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="gal-date">{t.gallery.fields.date}</label>
                <input
                  id="gal-date"
                  type="date"
                  className="input"
                  required
                  value={draft.date}
                  onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="gal-upload">{t.gallery.fields.uploadFile}</label>
              <input
                id="gal-upload"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleFileUpload}
              />
            </div>

            <div className="field">
              <label htmlFor="gal-url">{t.gallery.fields.imageUrl}</label>
              <input
                id="gal-url"
                className="input"
                required
                value={draft.url}
                onChange={(e) => setDraft({ ...draft, url: e.target.value })}
                placeholder="/api/media/... or /images/gallery/..."
              />
            </div>

            {draft.url ? (
              <div className="photo-thumb" style={{ marginBottom: 14 }}>
                <Image
                  src={draft.url}
                  alt={draft.title || "Preview"}
                  fill
                  unoptimized
                  style={{ objectFit: "cover", objectPosition: "top" }}
                />
              </div>
            ) : null}

            <label className="check-row">
              <input
                type="checkbox"
                checked={draft.published}
                onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
              />
              <span>{t.gallery.fields.published}</span>
            </label>
          </form>
        </Sheet>
      ) : null}

      <Toast text={toast} />
    </div>
  );
}

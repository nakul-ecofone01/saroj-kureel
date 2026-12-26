"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { adminJson } from "@/lib/adminApiClient";
import { formatShortDate, toDateInputValue } from "@/lib/adminFormat";
import { GALLERY_ALBUMS, translateCategory } from "@/lib/adminI18n";
import { JOURNEY_MILESTONES } from "@/data/timeline";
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

interface TimelineOverrideRecord {
  image?: string;
  titleEn?: string;
  titleHi?: string;
  locationEn?: string;
  locationHi?: string;
  summaryEn?: string;
  summaryHi?: string;
  highlightsEn?: string;
  highlightsHi?: string;
  personNameEn?: string;
  personNameHi?: string;
  personRoleEn?: string;
  personRoleHi?: string;
  creditEn?: string;
  creditHi?: string;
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
  const [timelineOverrides, setTimelineOverrides] = useState<Record<string, string>>({});
  const [timelineContent, setTimelineContent] = useState<Record<string, TimelineOverrideRecord>>({});
  const [editingYear, setEditingYear] = useState<string | null>(null);
  const [uploadingYear, setUploadingYear] = useState<string | null>(null);
  const [savingTimeline, setSavingTimeline] = useState(false);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([
      adminJson<GalleryRecord[]>("/api/gallery"),
      adminJson<Record<string, string>>("/api/settings").catch(() => ({} as Record<string, string>)),
    ])
      .then(([list, settingsMap]) => {
        if (!active) return;
        setRows(list);
        if (settingsMap.timelineImages) {
          try {
            const parsed = JSON.parse(settingsMap.timelineImages) as Record<string, string>;
            if (parsed && typeof parsed === "object") setTimelineOverrides(parsed);
          } catch {
            // Keep empty overrides
          }
        }
        if (settingsMap.timelineOverrides) {
          try {
            const parsed = JSON.parse(settingsMap.timelineOverrides) as Record<string, TimelineOverrideRecord>;
            if (parsed && typeof parsed === "object") setTimelineContent(parsed);
          } catch {
            // Keep empty content overrides
          }
        }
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

  async function uploadTimelineYear(year: string, e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingYear(year);
    try {
      const form = new FormData();
      form.append("file", file);
      const data = await adminJson<{ url: string }>("/api/upload", {
        method: "POST",
        body: form,
      });
      setTimelineOverrides((prev) => ({ ...prev, [year]: data.url }));
      showToast(lang === "hi" ? `${year} का चित्र अपलोड हुआ — नीचे सहेजें` : `Uploaded image for ${year} — click Save below`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setUploadingYear(null);
    }
  }

  async function saveTimelineImages() {
    setSavingTimeline(true);
    try {
      const cleaned = Object.fromEntries(
        Object.entries(timelineOverrides).filter(([, v]) => v && v.trim().length > 0)
      );
      await adminJson("/api/settings", {
        method: "PUT",
        body: JSON.stringify({
          timelineImages: JSON.stringify(cleaned),
          timelineOverrides: JSON.stringify(timelineContent),
        }),
      });
      setTimelineOverrides(cleaned);
      showToast(lang === "hi" ? "टाइमलाइन सहेजी गई" : "Timeline images & content saved");
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setSavingTimeline(false);
    }
  }

  function updateYearField(year: string, key: keyof TimelineOverrideRecord, value: string) {
    setTimelineContent((prev) => ({
      ...prev,
      [year]: { ...(prev[year] || {}), [key]: value },
    }));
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

      {/* Journey Timeline (1995-2025) Background Images Editor */}
      <section className="card" style={{ marginTop: 26 }}>
        <div className="sec-head">
          <h2>
            {lang === "hi"
              ? "हमारी यात्रा (1995–2025) टाइमलाइन पृष्ठभूमि चित्र"
              : "Journey Timeline (1995–2025) Full-Screen Images"}
          </h2>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={savingTimeline}
            onClick={saveTimelineImages}
          >
            {savingTimeline
              ? t.common.saving
              : lang === "hi"
                ? "टाइमलाइन चित्र सहेजें"
                : "Save Timeline Images"}
          </button>
        </div>

        <div className="album-grid">
          {JOURNEY_MILESTONES.map((item) => {
            const customUrl = timelineOverrides[item.year] || "";
            const previewUrl = customUrl || item.image;
            return (
              <div key={item.year} className="photo-card">
                <div className="photo-thumb">
                  <Image
                    src={previewUrl}
                    alt={`${item.year} ${item.personName.en}`}
                    fill
                    unoptimized
                    style={{ objectFit: "cover", objectPosition: "top" }}
                  />
                </div>
                <div style={{ padding: "10px 12px", display: "grid", gap: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                    <strong className="serif num" style={{ color: "var(--navy)" }}>
                      {item.year}
                    </strong>
                    <span style={{ fontSize: "0.75rem", color: "var(--ink-soft)" }}>
                      {lang === "hi" ? item.personName.hi : item.personName.en}
                    </span>
                  </div>

                  <input
                    type="text"
                    className="input"
                    style={{ minHeight: 34, fontSize: "0.78rem" }}
                    value={customUrl}
                    onChange={(e) =>
                      setTimelineOverrides((prev) => ({
                        ...prev,
                        [item.year]: e.target.value,
                      }))
                    }
                    placeholder={item.image}
                  />

                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    <label className="btn btn-sm" style={{ flex: 1 }}>
                      {uploadingYear === item.year
                        ? t.common.uploading
                        : t.common.uploadChoose}
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        onChange={(e) => uploadTimelineYear(item.year, e)}
                        style={{ display: "none" }}
                      />
                    </label>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => setEditingYear(item.year)}
                    >
                      {lang === "hi" ? "पाठ संपादित करें" : "Edit Text"}
                    </button>
                    {customUrl ? (
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          setTimelineOverrides((prev) => {
                            const next = { ...prev };
                            delete next[item.year];
                            return next;
                          })
                        }
                      >
                        Reset
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {editingYear ? (() => {
        const base = JOURNEY_MILESTONES.find((m) => m.year === editingYear);
        if (!base) return null;
        const ov = timelineContent[editingYear] || {};
        return (
          <Sheet
            title={`${lang === "hi" ? "टाइमलाइन संपादन" : "Edit Timeline Content"} — ${editingYear}`}
            onClose={() => setEditingYear(null)}
            footer={
              <>
                <button type="button" className="btn" onClick={() => setEditingYear(null)}>
                  {t.common.cancel}
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={savingTimeline}
                  onClick={async () => {
                    await saveTimelineImages();
                    setEditingYear(null);
                  }}
                >
                  {savingTimeline ? t.common.saving : t.common.save}
                </button>
              </>
            }
          >
            <div className="form-row-2">
              <div className="field">
                <label>Title (English)</label>
                <input
                  className="input"
                  value={ov.titleEn ?? base.title.en}
                  onChange={(e) => updateYearField(editingYear, "titleEn", e.target.value)}
                />
              </div>
              <div className="field">
                <label>Title (Hindi)</label>
                <input
                  className="input"
                  value={ov.titleHi ?? base.title.hi}
                  onChange={(e) => updateYearField(editingYear, "titleHi", e.target.value)}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label>Location (English)</label>
                <input
                  className="input"
                  value={ov.locationEn ?? base.location.en}
                  onChange={(e) => updateYearField(editingYear, "locationEn", e.target.value)}
                />
              </div>
              <div className="field">
                <label>Location (Hindi)</label>
                <input
                  className="input"
                  value={ov.locationHi ?? base.location.hi}
                  onChange={(e) => updateYearField(editingYear, "locationHi", e.target.value)}
                />
              </div>
            </div>

            <div className="field">
              <label>Summary (English)</label>
              <textarea
                className="textarea"
                value={ov.summaryEn ?? base.summary.en}
                onChange={(e) => updateYearField(editingYear, "summaryEn", e.target.value)}
              />
            </div>

            <div className="field">
              <label>Summary (Hindi)</label>
              <textarea
                className="textarea"
                value={ov.summaryHi ?? base.summary.hi}
                onChange={(e) => updateYearField(editingYear, "summaryHi", e.target.value)}
              />
            </div>

            <div className="form-row-2">
              <div className="field">
                <label>Highlights EN (comma separated)</label>
                <input
                  className="input"
                  value={ov.highlightsEn ?? base.highlights.en.join(", ")}
                  onChange={(e) => updateYearField(editingYear, "highlightsEn", e.target.value)}
                />
              </div>
              <div className="field">
                <label>Highlights HI (comma separated)</label>
                <input
                  className="input"
                  value={ov.highlightsHi ?? base.highlights.hi.join(", ")}
                  onChange={(e) => updateYearField(editingYear, "highlightsHi", e.target.value)}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label>Person Name (EN)</label>
                <input
                  className="input"
                  value={ov.personNameEn ?? base.personName.en}
                  onChange={(e) => updateYearField(editingYear, "personNameEn", e.target.value)}
                />
              </div>
              <div className="field">
                <label>Person Name (HI)</label>
                <input
                  className="input"
                  value={ov.personNameHi ?? base.personName.hi}
                  onChange={(e) => updateYearField(editingYear, "personNameHi", e.target.value)}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label>Role / Caption (EN)</label>
                <input
                  className="input"
                  value={ov.personRoleEn ?? base.personRole.en}
                  onChange={(e) => updateYearField(editingYear, "personRoleEn", e.target.value)}
                />
              </div>
              <div className="field">
                <label>Role / Caption (HI)</label>
                <input
                  className="input"
                  value={ov.personRoleHi ?? base.personRole.hi}
                  onChange={(e) => updateYearField(editingYear, "personRoleHi", e.target.value)}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label>Photo Credit (EN)</label>
                <input
                  className="input"
                  value={ov.creditEn ?? base.credit.en}
                  onChange={(e) => updateYearField(editingYear, "creditEn", e.target.value)}
                />
              </div>
              <div className="field">
                <label>Photo Credit (HI)</label>
                <input
                  className="input"
                  value={ov.creditHi ?? base.credit.hi}
                  onChange={(e) => updateYearField(editingYear, "creditHi", e.target.value)}
                />
              </div>
            </div>
          </Sheet>
        );
      })() : null}

      <Toast text={toast} />
    </div>
  );
}

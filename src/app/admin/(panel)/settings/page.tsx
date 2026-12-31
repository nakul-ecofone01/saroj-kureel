"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { adminJson } from "@/lib/adminApiClient";
import { useAdminLang } from "@/components/admin/LangProvider";
import { PageHead } from "@/components/admin/AdminUi";
import {
  DEFAULT_FAMILY_BACKGROUND,
  mergeFamilyBackground,
  type FamilyBackgroundData,
} from "@/data/family";

const DEFAULT_VALUES: Record<string, string> = {
  mlaName: "Smt. Saroj Kureel",
  constituency: "218 Ghatampur (SC)",
  party: "Apna Dal (Sonelal)",
  phone: "+91 97938 85730",
  email: "Office@sarojkreel.com",
  officeAddress: "63D, Aachi Mohal, Ghatampur, District Kanpur Nagar, Uttar Pradesh 209401",
  officeHours: "Monday to Saturday, 9:30 am to 5:30 pm",
  facebook: "https://www.facebook.com/ApnaDal.Official/",
  x: "https://x.com/ApnaDalOfficial",
  instagram: "https://www.instagram.com/apnadalsonelalofficial",
  youtube: "https://www.youtube.com/@ApnaDalSonelal",
  whatsapp: "https://wa.me/919793885730",
  announcement: "",
  showAnnouncement: "false",
  defaultLanguage: "hi",
  heroBannerUrl: "/images/hero-banner.webp",
  aboutPhotoUrl: "/images/candidate/saroj-vidhan-sabha.webp",
  constituencyPhotoUrl: "/images/gallery/with-cm-yogi.webp",
  homeAboutHeadingEn: "",
  homeAboutHeadingHi: "",
  homeAboutLeadEn: "",
  homeAboutLeadHi: "",
  electorsCount: "3,24,443",
  turnoutPercent: "60.89%",
  votesSecured: "81,727 (41.60%)",
  victoryMargin: "14,474 (~7.37%)",
};

export default function AdminSettingsPage() {
  const { setLang, t } = useAdminLang();
  const [form, setForm] = useState<Record<string, string>>(DEFAULT_VALUES);
  const [family, setFamily] = useState<FamilyBackgroundData>(DEFAULT_FAMILY_BACKGROUND);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState("");
  const [error, setError] = useState("");
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);

  useEffect(() => {
    adminJson<Record<string, string>>("/api/settings")
      .then((data) => {
        setForm({ ...DEFAULT_VALUES, ...data });
        setFamily(mergeFamilyBackground(data.familyBackground));
      })
      .catch((err) => setError(err instanceof Error ? err.message : t.common.errorGeneric))
      .finally(() => setLoading(false));
  }, [t.common.errorGeneric]);

  function setKey(k: string, v: string) {
    setForm((prev) => ({ ...prev, [k]: v }));
  }

  async function uploadFile(file: File): Promise<string> {
    const fd = new FormData();
    fd.append("file", file);
    const res = await adminJson<{ url: string }>("/api/upload", { method: "POST", body: fd });
    return res.url;
  }

  async function handleImageUpload(settingKey: string, e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingKey(settingKey);
    setError("");
    try {
      const url = await uploadFile(file);
      setKey(settingKey, url);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setUploadingKey(null);
    }
  }

  async function handleFamilyPhotoUpload(
    member: "fatherInLaw" | "husband",
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    const key = `family-${member}`;
    setUploadingKey(key);
    setError("");
    try {
      const url = await uploadFile(file);
      setFamily((prev) => ({
        ...prev,
        [member]: { ...prev[member], photoUrl: url },
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setUploadingKey(null);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = {
        ...form,
        familyBackground: JSON.stringify(family),
      };
      const updated = await adminJson<Record<string, string>>("/api/settings", {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      setForm({ ...DEFAULT_VALUES, ...updated });
      setFamily(mergeFamilyBackground(updated.familyBackground));
      if (updated.defaultLanguage === "en" || updated.defaultLanguage === "hi") {
        setLang(updated.defaultLanguage);
      }
      const now = new Date();
      setSavedAt(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <PageHead eyebrow={t.settings.eyebrow} title={t.settings.title} sub={t.settings.sub} />

      {error ? (
        <div className="card" style={{ color: "var(--stamp-red)", marginBottom: 16 }}>
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="card">{t.common.loading}</div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 18 }}>
          {/* Section 1: Office & Representative */}
          <section className="card">
            <div className="sec-head">
              <h2>{t.settings.sections.office}</h2>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="st-mla">{t.settings.fields.mlaName}</label>
                <input
                  id="st-mla"
                  className="input"
                  value={form.mlaName}
                  onChange={(e) => setKey("mlaName", e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="st-const">{t.settings.fields.constituency}</label>
                <input
                  id="st-const"
                  className="input"
                  value={form.constituency}
                  onChange={(e) => setKey("constituency", e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="st-party">{t.settings.fields.party}</label>
                <input
                  id="st-party"
                  className="input"
                  value={form.party}
                  onChange={(e) => setKey("party", e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="st-phone">{t.settings.fields.phone}</label>
                <input
                  id="st-phone"
                  className="input num"
                  value={form.phone}
                  onChange={(e) => setKey("phone", e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="st-email">{t.settings.fields.email}</label>
                <input
                  id="st-email"
                  type="email"
                  className="input"
                  value={form.email}
                  onChange={(e) => setKey("email", e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="st-hours">{t.settings.fields.officeHours}</label>
                <input
                  id="st-hours"
                  className="input"
                  value={form.officeHours}
                  onChange={(e) => setKey("officeHours", e.target.value)}
                />
              </div>
            </div>

            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="st-addr">{t.settings.fields.officeAddress}</label>
              <input
                id="st-addr"
                className="input"
                value={form.officeAddress}
                onChange={(e) => setKey("officeAddress", e.target.value)}
              />
            </div>
          </section>

          {/* Section 2: Online presence */}
          <section className="card">
            <div className="sec-head">
              <h2>{t.settings.sections.online}</h2>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="st-fb">{t.settings.fields.facebook}</label>
                <input
                  id="st-fb"
                  className="input"
                  value={form.facebook}
                  onChange={(e) => setKey("facebook", e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="st-x">{t.settings.fields.x}</label>
                <input
                  id="st-x"
                  className="input"
                  value={form.x}
                  onChange={(e) => setKey("x", e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="st-ig">{t.settings.fields.instagram}</label>
                <input
                  id="st-ig"
                  className="input"
                  value={form.instagram}
                  onChange={(e) => setKey("instagram", e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="st-yt">{t.settings.fields.youtube}</label>
                <input
                  id="st-yt"
                  className="input"
                  value={form.youtube}
                  onChange={(e) => setKey("youtube", e.target.value)}
                />
              </div>
            </div>

            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="st-wa">{t.settings.fields.whatsapp}</label>
              <input
                id="st-wa"
                className="input"
                value={form.whatsapp}
                onChange={(e) => setKey("whatsapp", e.target.value)}
              />
            </div>
          </section>

          {/* Section 3: Notice Banner & Panel Preference */}
          <section className="card">
            <div className="sec-head">
              <h2>{t.settings.sections.banner}</h2>
            </div>

            <div className="field">
              <label htmlFor="st-notice">{t.settings.fields.announcement}</label>
              <input
                id="st-notice"
                className="input"
                value={form.announcement}
                onChange={(e) => setKey("announcement", e.target.value)}
              />
            </div>

            <div className="form-row-2" style={{ alignItems: "center" }}>
              <label className="check-row">
                <input
                  type="checkbox"
                  checked={form.showAnnouncement === "true"}
                  onChange={(e) =>
                    setKey("showAnnouncement", e.target.checked ? "true" : "false")
                  }
                />
                <span>{t.settings.fields.showAnnouncement}</span>
              </label>

              <div className="field" style={{ marginBottom: 0 }}>
                <label htmlFor="st-lang">{t.settings.fields.defaultLanguage}</label>
                <select
                  id="st-lang"
                  className="select"
                  value={form.defaultLanguage}
                  onChange={(e) => setKey("defaultLanguage", e.target.value)}
                >
                  <option value="hi">हिन्दी (Hindi)</option>
                  <option value="en">English</option>
                </select>
              </div>
            </div>
          </section>

          {/* Section 4: Portal Media & Key Constituency Data */}
          <section className="card">
            <div className="sec-head">
              <h2>Portal Images, Home Copy & Constituency Data</h2>
            </div>

            <div className="album-grid" style={{ marginBottom: 18 }}>
              {[
                { key: "heroBannerUrl", label: "Home Hero Banner (Full Width)" },
                { key: "aboutPhotoUrl", label: "Home About / Vidhan Sabha Photo" },
                { key: "constituencyPhotoUrl", label: "Constituency Heritage Photo" },
              ].map((imgField) => {
                const url = form[imgField.key] || DEFAULT_VALUES[imgField.key];
                return (
                  <div key={imgField.key} className="photo-card">
                    <div className="photo-thumb">
                      <Image
                        src={url}
                        alt={imgField.label}
                        fill
                        unoptimized
                        style={{ objectFit: "cover", objectPosition: "top" }}
                      />
                    </div>
                    <div style={{ padding: "10px 12px", display: "grid", gap: 8 }}>
                      <strong style={{ fontSize: "0.78rem", color: "var(--navy)" }}>
                        {imgField.label}
                      </strong>
                      <input
                        className="input"
                        style={{ minHeight: 34, fontSize: "0.78rem" }}
                        value={form[imgField.key]}
                        onChange={(e) => setKey(imgField.key, e.target.value)}
                      />
                      <label className="btn btn-sm">
                        {uploadingKey === imgField.key ? t.common.uploading : t.common.uploadChoose}
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif"
                          onChange={(e) => handleImageUpload(imgField.key, e)}
                          style={{ display: "none" }}
                        />
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="st-about-en">Home About Heading (EN — blank keeps default)</label>
                <input
                  id="st-about-en"
                  className="input"
                  value={form.homeAboutHeadingEn}
                  onChange={(e) => setKey("homeAboutHeadingEn", e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="st-about-hi">Home About Heading (HI — blank keeps default)</label>
                <input
                  id="st-about-hi"
                  className="input"
                  value={form.homeAboutHeadingHi}
                  onChange={(e) => setKey("homeAboutHeadingHi", e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="st-lead-en">Home About Lead (EN)</label>
                <textarea
                  id="st-lead-en"
                  className="textarea"
                  value={form.homeAboutLeadEn}
                  onChange={(e) => setKey("homeAboutLeadEn", e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="st-lead-hi">Home About Lead (HI)</label>
                <textarea
                  id="st-lead-hi"
                  className="textarea"
                  value={form.homeAboutLeadHi}
                  onChange={(e) => setKey("homeAboutLeadHi", e.target.value)}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="st-electors">Registered Electors (ECI)</label>
                <input
                  id="st-electors"
                  className="input num"
                  value={form.electorsCount}
                  onChange={(e) => setKey("electorsCount", e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="st-turnout">Voter Turnout %</label>
                <input
                  id="st-turnout"
                  className="input num"
                  value={form.turnoutPercent}
                  onChange={(e) => setKey("turnoutPercent", e.target.value)}
                />
              </div>
              <div className="field" style={{ marginBottom: 0 }}>
                <label htmlFor="st-votes">Votes Secured (2022)</label>
                <input
                  id="st-votes"
                  className="input num"
                  value={form.votesSecured}
                  onChange={(e) => setKey("votesSecured", e.target.value)}
                />
              </div>
              <div className="field" style={{ marginBottom: 0 }}>
                <label htmlFor="st-margin">Victory Margin (2022)</label>
                <input
                  id="st-margin"
                  className="input num"
                  value={form.victoryMargin}
                  onChange={(e) => setKey("victoryMargin", e.target.value)}
                />
              </div>
            </div>
          </section>

          {/* Section 5: Family Background (पारिवारिक पृष्ठभूमि) */}
          <section className="card">
            <div className="sec-head">
              <h2>पारिवारिक पृष्ठभूमि / Family Background (/about)</h2>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="fam-heading-hi">Tab & Section Heading (HI)</label>
                <input
                  id="fam-heading-hi"
                  className="input"
                  value={family.headingHi}
                  onChange={(e) => setFamily((p) => ({ ...p, headingHi: e.target.value }))}
                />
              </div>
              <div className="field">
                <label htmlFor="fam-heading-en">Tab & Section Heading (EN)</label>
                <input
                  id="fam-heading-en"
                  className="input"
                  value={family.headingEn}
                  onChange={(e) => setFamily((p) => ({ ...p, headingEn: e.target.value }))}
                />
              </div>
              <div className="field">
                <label htmlFor="fam-intro-hi">Intro Line (HI)</label>
                <textarea
                  id="fam-intro-hi"
                  className="textarea"
                  value={family.introHi}
                  onChange={(e) => setFamily((p) => ({ ...p, introHi: e.target.value }))}
                />
              </div>
              <div className="field">
                <label htmlFor="fam-intro-en">Intro Line (EN)</label>
                <textarea
                  id="fam-intro-en"
                  className="textarea"
                  value={family.introEn}
                  onChange={(e) => setFamily((p) => ({ ...p, introEn: e.target.value }))}
                />
              </div>
            </div>

            {/* Father-in-law: Late Jwala Prasad Kureel */}
            <div style={{ borderTop: "1px solid var(--rule)", paddingTop: 16, marginTop: 8 }}>
              <h3 style={{ margin: "0 0 12px", fontSize: "0.95rem", color: "var(--navy)" }}>
                1. {family.fatherInLaw.relationHi} — {family.fatherInLaw.nameHi}
              </h3>
              <div className="form-row-2" style={{ alignItems: "start" }}>
                <div className="photo-card" style={{ maxWidth: 260 }}>
                  <div className="photo-thumb" style={{ aspectRatio: "3 / 4" }}>
                    {family.fatherInLaw.photoUrl ? (
                      <Image
                        src={family.fatherInLaw.photoUrl}
                        alt={family.fatherInLaw.nameHi}
                        fill
                        unoptimized
                        style={{ objectFit: "cover", objectPosition: "top" }}
                      />
                    ) : null}
                  </div>
                  <div style={{ padding: "10px 12px", display: "grid", gap: 8 }}>
                    <input
                      className="input"
                      style={{ minHeight: 34, fontSize: "0.78rem" }}
                      value={family.fatherInLaw.photoUrl}
                      placeholder="Photo URL or upload"
                      onChange={(e) =>
                        setFamily((p) => ({
                          ...p,
                          fatherInLaw: { ...p.fatherInLaw, photoUrl: e.target.value },
                        }))
                      }
                    />
                    <label className="btn btn-sm">
                      {uploadingKey === "family-fatherInLaw"
                        ? t.common.uploading
                        : t.common.uploadChoose}
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        onChange={(e) => handleFamilyPhotoUpload("fatherInLaw", e)}
                        style={{ display: "none" }}
                      />
                    </label>
                  </div>
                </div>

                <div style={{ display: "grid", gap: 10 }}>
                  <div className="form-row-2">
                    <div className="field" style={{ marginBottom: 0 }}>
                      <label htmlFor="fil-rel-hi">Relation (HI)</label>
                      <input
                        id="fil-rel-hi"
                        className="input"
                        value={family.fatherInLaw.relationHi}
                        onChange={(e) =>
                          setFamily((p) => ({
                            ...p,
                            fatherInLaw: { ...p.fatherInLaw, relationHi: e.target.value },
                          }))
                        }
                      />
                    </div>
                    <div className="field" style={{ marginBottom: 0 }}>
                      <label htmlFor="fil-rel-en">Relation (EN)</label>
                      <input
                        id="fil-rel-en"
                        className="input"
                        value={family.fatherInLaw.relationEn}
                        onChange={(e) =>
                          setFamily((p) => ({
                            ...p,
                            fatherInLaw: { ...p.fatherInLaw, relationEn: e.target.value },
                          }))
                        }
                      />
                    </div>
                    <div className="field" style={{ marginBottom: 0 }}>
                      <label htmlFor="fil-name-hi">Name (HI)</label>
                      <input
                        id="fil-name-hi"
                        className="input"
                        value={family.fatherInLaw.nameHi}
                        onChange={(e) =>
                          setFamily((p) => ({
                            ...p,
                            fatherInLaw: { ...p.fatherInLaw, nameHi: e.target.value },
                          }))
                        }
                      />
                    </div>
                    <div className="field" style={{ marginBottom: 0 }}>
                      <label htmlFor="fil-name-en">Name (EN)</label>
                      <input
                        id="fil-name-en"
                        className="input"
                        value={family.fatherInLaw.nameEn}
                        onChange={(e) =>
                          setFamily((p) => ({
                            ...p,
                            fatherInLaw: { ...p.fatherInLaw, nameEn: e.target.value },
                          }))
                        }
                      />
                    </div>
                  </div>
                  <div className="field" style={{ marginBottom: 0 }}>
                    <label htmlFor="fil-sub-hi">Designation / Subtitle (HI)</label>
                    <input
                      id="fil-sub-hi"
                      className="input"
                      value={family.fatherInLaw.subtitleHi}
                      onChange={(e) =>
                        setFamily((p) => ({
                          ...p,
                          fatherInLaw: { ...p.fatherInLaw, subtitleHi: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="field" style={{ marginBottom: 0 }}>
                    <label htmlFor="fil-sub-en">Designation / Subtitle (EN)</label>
                    <input
                      id="fil-sub-en"
                      className="input"
                      value={family.fatherInLaw.subtitleEn}
                      onChange={(e) =>
                        setFamily((p) => ({
                          ...p,
                          fatherInLaw: { ...p.fatherInLaw, subtitleEn: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="field" style={{ marginBottom: 0 }}>
                    <label htmlFor="fil-meta-hi">Birth / Dates Line (HI)</label>
                    <input
                      id="fil-meta-hi"
                      className="input"
                      value={family.fatherInLaw.metaLineHi}
                      onChange={(e) =>
                        setFamily((p) => ({
                          ...p,
                          fatherInLaw: { ...p.fatherInLaw, metaLineHi: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="field" style={{ marginBottom: 0 }}>
                    <label htmlFor="fil-meta-en">Birth / Dates Line (EN)</label>
                    <input
                      id="fil-meta-en"
                      className="input"
                      value={family.fatherInLaw.metaLineEn}
                      onChange={(e) =>
                        setFamily((p) => ({
                          ...p,
                          fatherInLaw: { ...p.fatherInLaw, metaLineEn: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="form-row-2" style={{ marginTop: 12 }}>
                <div className="field">
                  <label htmlFor="fil-sum-hi">Biography Summary (HI)</label>
                  <textarea
                    id="fil-sum-hi"
                    className="textarea"
                    value={family.fatherInLaw.summaryHi}
                    onChange={(e) =>
                      setFamily((p) => ({
                        ...p,
                        fatherInLaw: { ...p.fatherInLaw, summaryHi: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="field">
                  <label htmlFor="fil-sum-en">Biography Summary (EN)</label>
                  <textarea
                    id="fil-sum-en"
                    className="textarea"
                    value={family.fatherInLaw.summaryEn}
                    onChange={(e) =>
                      setFamily((p) => ({
                        ...p,
                        fatherInLaw: { ...p.fatherInLaw, summaryEn: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="field">
                  <label htmlFor="fil-pos-hi">Social & Org Roles (HI — one per line)</label>
                  <textarea
                    id="fil-pos-hi"
                    className="textarea"
                    value={family.fatherInLaw.positionsHi.join("\n")}
                    onChange={(e) =>
                      setFamily((p) => ({
                        ...p,
                        fatherInLaw: {
                          ...p.fatherInLaw,
                          positionsHi: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean),
                        },
                      }))
                    }
                  />
                </div>
                <div className="field">
                  <label htmlFor="fil-pos-en">Social & Org Roles (EN — one per line)</label>
                  <textarea
                    id="fil-pos-en"
                    className="textarea"
                    value={family.fatherInLaw.positionsEn.join("\n")}
                    onChange={(e) =>
                      setFamily((p) => ({
                        ...p,
                        fatherInLaw: {
                          ...p.fatherInLaw,
                          positionsEn: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean),
                        },
                      }))
                    }
                  />
                </div>
                <div className="field">
                  <label htmlFor="fil-leg-hi">Education, Literature & Legacy (HI — one per line)</label>
                  <textarea
                    id="fil-leg-hi"
                    className="textarea"
                    value={family.fatherInLaw.legacyHi.join("\n")}
                    onChange={(e) =>
                      setFamily((p) => ({
                        ...p,
                        fatherInLaw: {
                          ...p.fatherInLaw,
                          legacyHi: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean),
                        },
                      }))
                    }
                  />
                </div>
                <div className="field">
                  <label htmlFor="fil-leg-en">Education, Literature & Legacy (EN — one per line)</label>
                  <textarea
                    id="fil-leg-en"
                    className="textarea"
                    value={family.fatherInLaw.legacyEn.join("\n")}
                    onChange={(e) =>
                      setFamily((p) => ({
                        ...p,
                        fatherInLaw: {
                          ...p.fatherInLaw,
                          legacyEn: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean),
                        },
                      }))
                    }
                  />
                </div>
              </div>
            </div>

            {/* Husband: Retd. Er. Satya Prakash Kureel */}
            <div style={{ borderTop: "1px solid var(--rule)", paddingTop: 16, marginTop: 8 }}>
              <h3 style={{ margin: "0 0 12px", fontSize: "0.95rem", color: "var(--navy)" }}>
                2. {family.husband.relationHi} — {family.husband.nameHi}
              </h3>
              <div className="form-row-2" style={{ alignItems: "start" }}>
                <div className="photo-card" style={{ maxWidth: 260 }}>
                  <div
                    className="photo-thumb"
                    style={{
                      aspectRatio: "3 / 4",
                      display: "grid",
                      placeItems: "center",
                      color: "var(--ink-soft)",
                      fontSize: "0.8rem",
                    }}
                  >
                    {family.husband.photoUrl ? (
                      <Image
                        src={family.husband.photoUrl}
                        alt={family.husband.nameHi}
                        fill
                        unoptimized
                        style={{ objectFit: "cover", objectPosition: "top" }}
                      />
                    ) : (
                      <span>No photo uploaded</span>
                    )}
                  </div>
                  <div style={{ padding: "10px 12px", display: "grid", gap: 8 }}>
                    <input
                      className="input"
                      style={{ minHeight: 34, fontSize: "0.78rem" }}
                      value={family.husband.photoUrl}
                      placeholder="Photo URL or upload"
                      onChange={(e) =>
                        setFamily((p) => ({
                          ...p,
                          husband: { ...p.husband, photoUrl: e.target.value },
                        }))
                      }
                    />
                    <label className="btn btn-sm">
                      {uploadingKey === "family-husband" ? t.common.uploading : t.common.uploadChoose}
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        onChange={(e) => handleFamilyPhotoUpload("husband", e)}
                        style={{ display: "none" }}
                      />
                    </label>
                  </div>
                </div>

                <div style={{ display: "grid", gap: 10 }}>
                  <div className="form-row-2">
                    <div className="field" style={{ marginBottom: 0 }}>
                      <label htmlFor="hub-rel-hi">Relation (HI)</label>
                      <input
                        id="hub-rel-hi"
                        className="input"
                        value={family.husband.relationHi}
                        onChange={(e) =>
                          setFamily((p) => ({
                            ...p,
                            husband: { ...p.husband, relationHi: e.target.value },
                          }))
                        }
                      />
                    </div>
                    <div className="field" style={{ marginBottom: 0 }}>
                      <label htmlFor="hub-rel-en">Relation (EN)</label>
                      <input
                        id="hub-rel-en"
                        className="input"
                        value={family.husband.relationEn}
                        onChange={(e) =>
                          setFamily((p) => ({
                            ...p,
                            husband: { ...p.husband, relationEn: e.target.value },
                          }))
                        }
                      />
                    </div>
                    <div className="field" style={{ marginBottom: 0 }}>
                      <label htmlFor="hub-name-hi">Name (HI)</label>
                      <input
                        id="hub-name-hi"
                        className="input"
                        value={family.husband.nameHi}
                        onChange={(e) =>
                          setFamily((p) => ({
                            ...p,
                            husband: { ...p.husband, nameHi: e.target.value },
                          }))
                        }
                      />
                    </div>
                    <div className="field" style={{ marginBottom: 0 }}>
                      <label htmlFor="hub-name-en">Name (EN)</label>
                      <input
                        id="hub-name-en"
                        className="input"
                        value={family.husband.nameEn}
                        onChange={(e) =>
                          setFamily((p) => ({
                            ...p,
                            husband: { ...p.husband, nameEn: e.target.value },
                          }))
                        }
                      />
                    </div>
                  </div>
                  <div className="field" style={{ marginBottom: 0 }}>
                    <label htmlFor="hub-sub-hi">Designation / Subtitle (HI)</label>
                    <input
                      id="hub-sub-hi"
                      className="input"
                      value={family.husband.subtitleHi}
                      onChange={(e) =>
                        setFamily((p) => ({
                          ...p,
                          husband: { ...p.husband, subtitleHi: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="field" style={{ marginBottom: 0 }}>
                    <label htmlFor="hub-sub-en">Designation / Subtitle (EN)</label>
                    <input
                      id="hub-sub-en"
                      className="input"
                      value={family.husband.subtitleEn}
                      onChange={(e) =>
                        setFamily((p) => ({
                          ...p,
                          husband: { ...p.husband, subtitleEn: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="form-row-2" style={{ marginTop: 12 }}>
                <div className="field">
                  <label htmlFor="hub-sum-hi">Biography Summary (HI)</label>
                  <textarea
                    id="hub-sum-hi"
                    className="textarea"
                    value={family.husband.summaryHi}
                    onChange={(e) =>
                      setFamily((p) => ({
                        ...p,
                        husband: { ...p.husband, summaryHi: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="field">
                  <label htmlFor="hub-sum-en">Biography Summary (EN)</label>
                  <textarea
                    id="hub-sum-en"
                    className="textarea"
                    value={family.husband.summaryEn}
                    onChange={(e) =>
                      setFamily((p) => ({
                        ...p,
                        husband: { ...p.husband, summaryEn: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="hub-hl-hi">Key Points (HI — one per line)</label>
                  <textarea
                    id="hub-hl-hi"
                    className="textarea"
                    value={family.husband.highlightsHi.join("\n")}
                    onChange={(e) =>
                      setFamily((p) => ({
                        ...p,
                        husband: {
                          ...p.husband,
                          highlightsHi: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean),
                        },
                      }))
                    }
                  />
                </div>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="hub-hl-en">Key Points (EN — one per line)</label>
                  <textarea
                    id="hub-hl-en"
                    className="textarea"
                    value={family.husband.highlightsEn.join("\n")}
                    onChange={(e) =>
                      setFamily((p) => ({
                        ...p,
                        husband: {
                          ...p.husband,
                          highlightsEn: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean),
                        },
                      }))
                    }
                  />
                </div>
              </div>
            </div>
          </section>

          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? t.common.saving : t.settings.saveAll}
            </button>
            {savedAt ? (
              <span className="stamp st-pub num" role="status">
                {t.settings.savedPrefix} {savedAt}
              </span>
            ) : null}
          </div>
        </form>
      )}
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { adminJson } from "@/lib/adminApiClient";
import { useAdminLang } from "@/components/admin/LangProvider";
import { PageHead } from "@/components/admin/AdminUi";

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
};

export default function AdminSettingsPage() {
  const { setLang, t } = useAdminLang();
  const [form, setForm] = useState<Record<string, string>>(DEFAULT_VALUES);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    adminJson<Record<string, string>>("/api/settings")
      .then((data) => setForm({ ...DEFAULT_VALUES, ...data }))
      .catch((err) => setError(err instanceof Error ? err.message : t.common.errorGeneric))
      .finally(() => setLoading(false));
  }, [t.common.errorGeneric]);

  function setKey(k: string, v: string) {
    setForm((prev) => ({ ...prev, [k]: v }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const updated = await adminJson<Record<string, string>>("/api/settings", {
        method: "PUT",
        body: JSON.stringify(form),
      });
      setForm({ ...DEFAULT_VALUES, ...updated });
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

"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { setStoredToken } from "@/lib/adminApiClient";
import { useAdminLang } from "./LangProvider";

export function LoginCard({
  showDemoHint = false,
  demoEmail = "admin@sarojkreel.com",
}: {
  showDemoHint?: boolean;
  demoEmail?: string;
}) {
  const router = useRouter();
  const { lang, setLang, t } = useAdminLang();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        token?: string;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || t.login.invalid);
        setSubmitting(false);
        return;
      }
      if (data.token) {
        setStoredToken(data.token);
      }
      router.replace("/admin");
    } catch {
      setError(t.common.errorGeneric);
      setSubmitting(false);
    }
  }

  return (
    <div className="karyalaya-admin">
      <div className="login-wrap">
        <div className="login-card">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              marginBottom: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="party-chip" aria-hidden="true">
                <span />
                <span />
              </div>
              <Image
                src="/images/brand/apna-dal-logo.webp"
                alt={t.brand.party}
                width={32}
                height={32}
                style={{ objectFit: "contain" }}
              />
            </div>

            <div className="lang-switch" role="group" aria-label="Language switch">
              <button
                type="button"
                className={lang === "en" ? "on" : ""}
                onClick={() => setLang("en")}
              >
                EN
              </button>
              <button
                type="button"
                className={lang === "hi" ? "on" : ""}
                onClick={() => setLang("hi")}
              >
                हिं
              </button>
            </div>
          </div>

          <div className="eyebrow">{t.login.eyebrow}</div>
          <h1 className="pagetitle" style={{ fontSize: "1.65rem" }}>
            {t.login.title}
          </h1>
          <p className="pagesub" style={{ fontSize: "0.86rem" }}>
            {t.login.sub}
          </p>
          <div className="pagerule" style={{ margin: "14px 0 18px" }} />

          {error ? (
            <div
              role="alert"
              style={{
                border: "1px solid #d6a4a4",
                background: "var(--stamp-red-bg)",
                color: "var(--stamp-red)",
                padding: "9px 12px",
                fontSize: "0.84rem",
                marginBottom: 14,
              }}
            >
              {error}
            </div>
          ) : null}

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="admin-email">{t.login.email}</label>
              <input
                id="admin-email"
                type="email"
                className="input"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@sarojkreel.com"
              />
            </div>

            <div className="field">
              <label htmlFor="admin-password">{t.login.password}</label>
              <input
                id="admin-password"
                type="password"
                className="input"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
              style={{ width: "100%", marginTop: 4 }}
            >
              {submitting ? t.login.signingIn : t.login.submit}
            </button>
          </form>

          {showDemoHint ? (
            <div className="slip-note" style={{ fontSize: "0.79rem", marginTop: 18 }}>
              <strong style={{ color: "var(--navy)" }}>{t.login.demoHeading}</strong>
              <div style={{ marginTop: 4 }}>
                Email: <code style={{ fontWeight: 700 }}>{demoEmail}</code>
              </div>
              <div style={{ marginTop: 2, color: "var(--ink-soft)" }}>{t.login.demoNote}</div>
            </div>
          ) : null}

          <div style={{ marginTop: 16, textAlign: "center" }}>
            <Link href="/" className="link-plain">
              {t.login.backToPortal}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

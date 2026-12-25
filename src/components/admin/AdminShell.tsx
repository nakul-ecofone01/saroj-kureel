"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { adminFetch, setStoredToken } from "@/lib/adminApiClient";
import { formatLongDate } from "@/lib/adminFormat";
import { useAdminLang } from "./LangProvider";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang, t } = useAdminLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const todayLabel = formatLongDate(new Date(), lang);

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await adminFetch("/api/auth/logout", { method: "POST" });
    } finally {
      setStoredToken(null);
      router.replace("/admin/login");
    }
  }

  return (
    <div className="karyalaya-admin">
      <div className="shell">
        {menuOpen ? (
          <div
            className="rail-backdrop"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
        ) : null}

        <aside className={`rail ${menuOpen ? "open" : ""}`} aria-label={t.topbar.menu}>
          <div className="rail-brand">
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
            <div>
              <div className="rail-brand-title">{t.brand.title}</div>
              <div className="rail-brand-sub">{t.brand.subtitle}</div>
            </div>
          </div>

          <div className="rail-meta">
            <strong>{t.brand.mla}</strong>
            <span>{t.brand.constituency}</span>
            <br />
            <span>{t.brand.party}</span>
          </div>

          <nav className="rail-nav">
            {t.nav.map((item) => {
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`nav-link ${active ? "active" : ""}`}
                >
                  <span className="nav-num num">{item.num}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="rail-foot">
            <div>63D, Aachi Mohal, Ghatampur</div>
            <div>Kanpur Nagar · UP 209401</div>
          </div>
        </aside>

        <div className="main">
          <header className="topbar">
            <div className="topbar-left">
              <button
                type="button"
                className="menu-btn"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
              >
                {t.topbar.menu}
              </button>
              <div className="topbar-date">{todayLabel}</div>
            </div>

            <div className="topbar-right">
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

              <Link href="/" className="btn btn-sm">
                {t.topbar.viewPortal}
              </Link>

              <button
                type="button"
                className="btn btn-sm"
                onClick={handleSignOut}
                disabled={signingOut}
              >
                {t.topbar.signOut}
              </button>
            </div>
          </header>

          <div className="page">{children}</div>
        </div>
      </div>
    </div>
  );
}

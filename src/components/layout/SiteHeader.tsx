"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, ChevronDown, Globe } from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { getCopy } from "@/messages/dictionary";
import { SITE_CONFIG } from "@/data/site";

export function SiteHeader() {
  const { locale, setLocale, fontScale, setFontScale } = usePortal();
  const copy = getCopy(locale);
  const pathname = usePathname();

  const [menuState, setMenuState] = useState<{ path: string; open: "mobile" | "about" | "media" | null }>({
    path: pathname,
    open: null,
  });
  const navRef = useRef<HTMLDivElement>(null);

  const activeMenu = menuState.path === pathname ? menuState.open : null;
  const mobileOpen = activeMenu === "mobile";
  const openDropdown = activeMenu === "about" || activeMenu === "media" ? activeMenu : null;

  const setOpenDropdown = (next: "about" | "media" | null) =>
    setMenuState({ path: pathname, open: next });
  const setMobileOpen = (open: boolean) =>
    setMenuState({ path: pathname, open: open ? "mobile" : null });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuState((prev) => ({ path: prev.path, open: null }));
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuState((prev) => (prev.open === "about" || prev.open === "media" ? { path: prev.path, open: null } : prev));
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/98 backdrop-blur-sm shadow-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-[60] focus:rounded-md focus:bg-saffron-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy-900"
      >
        {copy.skipToContent}
      </a>

      {/* Top Utility Bar (mirroring bjp.org institutional header pattern) */}
      <div className="bg-navy-950 text-white">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-4 py-1.5 text-xs sm:px-6">
          <div className="flex items-center gap-3">
            <span className="hidden text-white/80 sm:inline">
              {SITE_CONFIG.constituency[locale]} • {SITE_CONFIG.party[locale]}
            </span>
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white/95 hover:text-saffron-500 transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-saffron-500" aria-hidden="true" />
              <span className="tabular-nums">{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
          </div>

          <div className="flex items-center gap-3">
            {/* Accessibility Font Resizer */}
            <div
              className="hidden items-center gap-1 rounded border border-white/20 px-1.5 py-0.5 sm:flex"
              role="group"
              aria-label={locale === "hi" ? "फ़ॉन्ट आकार बदलें" : "Adjust text size"}
            >
              {(["sm", "md", "lg"] as const).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setFontScale(size)}
                  aria-pressed={fontScale === size}
                  className={`rounded px-1.5 py-0.5 font-semibold leading-none transition-colors ${
                    fontScale === size
                      ? "bg-saffron-500 text-navy-950"
                      : "text-white/85 hover:text-white"
                  }`}
                >
                  {size === "sm" ? "A-" : size === "md" ? "A" : "A+"}
                </button>
              ))}
            </div>

            {/* Bilingual Toggle */}
            <button
              type="button"
              onClick={() => setLocale(locale === "hi" ? "en" : "hi")}
              className="inline-flex items-center gap-1.5 rounded border border-white/25 bg-white/10 px-2.5 py-0.5 font-semibold text-white hover:bg-saffron-500 hover:border-saffron-500 hover:text-navy-950 transition-colors"
              aria-label={locale === "hi" ? "Switch language to English" : "भाषा हिंदी में बदलें"}
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{locale === "hi" ? "English" : "हिंदी"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-4 py-3 sm:px-6" ref={navRef}>
        <Link href="/" className="flex items-center gap-2.5 group shrink-0 sm:gap-3">
          <div className="flex items-center gap-1.5 shrink-0">
            <div className="relative h-10 w-10 sm:h-11 sm:w-11">
              <Image
                src="/images/brand/apna-dal-logo.webp"
                alt={SITE_CONFIG.party[locale]}
                fill
                sizes="44px"
                className="object-contain"
                priority
              />
            </div>
            <span className="h-6 w-px bg-border-subtle" aria-hidden="true" />
            <div className="relative h-9 w-9 rounded-full bg-white p-0.5 ring-1 ring-border-subtle sm:h-10 sm:w-10">
              <Image
                src="/images/brand/bjp-logo.webp"
                alt={locale === "hi" ? "भारतीय जनता पार्टी (भाजपा)" : "Bharatiya Janata Party (BJP)"}
                fill
                sizes="40px"
                className="object-contain p-0.5"
                priority
              />
            </div>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold text-navy-900 group-hover:text-saffron-700 transition-colors sm:text-lg">
              {SITE_CONFIG.candidateName[locale]}
            </div>
            <div className="text-[10px] font-medium text-text-secondary sm:text-xs">
              {SITE_CONFIG.designation[locale]}, {SITE_CONFIG.constituency[locale]}
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label={locale === "hi" ? "मुख्य नेविगेशन" : "Primary navigation"}>
          <Link
            href="/"
            className={`rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
              isActive("/") ? "text-saffron-700 bg-saffron-50" : "text-navy-900 hover:bg-surface-muted"
            }`}
          >
            {copy.nav.home}
          </Link>

          {/* About Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === "about" ? null : "about")}
              aria-expanded={openDropdown === "about"}
              className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                isActive("/about") || isActive("/works")
                  ? "text-saffron-700 bg-saffron-50"
                  : "text-navy-900 hover:bg-surface-muted"
              }`}
            >
              {copy.nav.about}
              <ChevronDown className={`h-4 w-4 transition-transform ${openDropdown === "about" ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            {openDropdown === "about" && (
              <div className="absolute left-0 top-full mt-1.5 w-56 rounded-xl border border-border-subtle bg-white p-1.5 shadow-lg">
                <Link
                  href="/about"
                  className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-navy-900 hover:bg-saffron-50 hover:text-saffron-700"
                >
                  {copy.nav.biography}
                </Link>
                <Link
                  href="/works"
                  className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-navy-900 hover:bg-saffron-50 hover:text-saffron-700"
                >
                  {copy.nav.works}
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/constituency"
            className={`rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
              isActive("/constituency") ? "text-saffron-700 bg-saffron-50" : "text-navy-900 hover:bg-surface-muted"
            }`}
          >
            {copy.nav.constituency}
          </Link>

          {/* Media Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === "media" ? null : "media")}
              aria-expanded={openDropdown === "media"}
              className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                isActive("/gallery") || isActive("/news")
                  ? "text-saffron-700 bg-saffron-50"
                  : "text-navy-900 hover:bg-surface-muted"
              }`}
            >
              {copy.nav.media}
              <ChevronDown className={`h-4 w-4 transition-transform ${openDropdown === "media" ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            {openDropdown === "media" && (
              <div className="absolute left-0 top-full mt-1.5 w-56 rounded-xl border border-border-subtle bg-white p-1.5 shadow-lg">
                <Link
                  href="/gallery"
                  className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-navy-900 hover:bg-saffron-50 hover:text-saffron-700"
                >
                  {copy.nav.gallery}
                </Link>
                <Link
                  href="/news"
                  className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-navy-900 hover:bg-saffron-50 hover:text-saffron-700"
                >
                  {copy.nav.news}
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/party-leadership"
            className={`rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
              isActive("/party-leadership") ? "text-saffron-700 bg-saffron-50" : "text-navy-900 hover:bg-surface-muted"
            }`}
          >
            {copy.nav.partyLeadership}
          </Link>

          <Link
            href="/contact"
            className={`rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
              isActive("/contact") ? "text-saffron-700 bg-saffron-50" : "text-navy-900 hover:bg-surface-muted"
            }`}
          >
            {copy.nav.contact}
          </Link>

          <Link
            href="/connect?tab=grievance"
            className="ml-2 rounded-lg bg-saffron-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-navy-900 transition-colors"
          >
            {copy.nav.grievanceCta}
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle text-navy-900 hover:bg-surface-muted lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Signature Apna Dal (S) dual-tone split ribbon */}
      <div className="party-split-bar" aria-hidden="true" />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-border-subtle bg-white px-4 pb-5 pt-2 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label={locale === "hi" ? "मोबाइल नेविगेशन" : "Mobile navigation"}>
            {[
              { href: "/", label: copy.nav.home },
              { href: "/about", label: copy.nav.biography },
              { href: "/works", label: copy.nav.works },
              { href: "/constituency", label: copy.nav.constituency },
              { href: "/gallery", label: copy.nav.gallery },
              { href: "/news", label: copy.nav.news },
              { href: "/party-leadership", label: copy.nav.partyLeadership },
              { href: "/contact", label: copy.nav.contact },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2.5 text-sm font-semibold ${
                  isActive(item.href)
                    ? "bg-saffron-50 text-saffron-700"
                    : "text-navy-900 hover:bg-surface-muted"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/connect?tab=grievance"
              className="mt-2 rounded-lg bg-saffron-700 px-4 py-3 text-center text-sm font-semibold text-white"
            >
              {copy.nav.grievanceCta}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

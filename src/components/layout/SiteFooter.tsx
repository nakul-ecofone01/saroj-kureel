"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { resolveSettingText, usePortalData } from "@/components/providers/PortalDataContext";
import { getCopy } from "@/messages/dictionary";
import { SITE_CONFIG } from "@/data/site";

export function SiteFooter() {
  const { locale } = usePortal();
  const { settings } = usePortalData();
  const copy = getCopy(locale);

  return (
    <footer className="bg-navy-950 text-white pb-16 lg:pb-0">
      <div className="party-split-bar" aria-hidden="true" />
      <div className="w-full px-4 py-12 sm:px-8 lg:px-12 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 shrink-0">
                <div className="relative h-11 w-11">
                  <Image
                    src="/images/brand/apna-dal-logo.webp"
                    alt={resolveSettingText(settings.party, SITE_CONFIG.party, locale)}
                    fill
                    sizes="44px"
                    className="object-contain"
                  />
                </div>
                <div className="relative h-10 w-10 rounded-full bg-white p-1">
                  <Image
                    src="/images/brand/bjp-logo.webp"
                    alt={locale === "hi" ? "भारतीय जनता पार्टी (भाजपा)" : "Bharatiya Janata Party (BJP)"}
                    fill
                    sizes="40px"
                    className="object-contain p-0.5"
                  />
                </div>
              </div>
              <div>
                <div className="text-base font-bold text-white sm:text-lg">
                  {resolveSettingText(settings.mlaName, SITE_CONFIG.candidateName, locale)}
                </div>
                <div className="text-xs font-medium text-saffron-500">
                  {resolveSettingText(settings.party, SITE_CONFIG.party, locale)} • {locale === "hi" ? "भाजपा (NDA)" : "BJP (NDA)"}
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/80">
              {copy.footer.aboutLine}
            </p>
            <div className="flex items-center gap-2 pt-1">
              {[
                { label: "Facebook", href: settings.facebook, short: "f" },
                { label: "X", href: settings.x, short: "𝕏" },
                { label: "Instagram", href: settings.instagram, short: "IG" },
                { label: "YouTube", href: settings.youtube, short: "YT" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-xs font-bold text-white hover:border-saffron-500 hover:bg-saffron-500 hover:text-navy-950 transition-colors"
                >
                  {s.short}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-saffron-500">
              {copy.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li><Link href="/about" className="hover:text-white transition-colors">{copy.nav.biography}</Link></li>
              <li><Link href="/constituency" className="hover:text-white transition-colors">{copy.nav.constituency}</Link></li>
              <li><Link href="/works" className="hover:text-white transition-colors">{copy.nav.works}</Link></li>
              <li><Link href="/party-leadership" className="hover:text-white transition-colors">{copy.nav.partyLeadership}</Link></li>
              <li><Link href="/gallery" className="hover:text-white transition-colors">{copy.nav.gallery}</Link></li>
              <li><Link href="/news" className="hover:text-white transition-colors">{copy.nav.news}</Link></li>
            </ul>
          </div>

          {/* Col 3: Citizen Desk */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-saffron-500">
              {copy.footer.citizenDesk}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li><Link href="/connect?tab=grievance" className="hover:text-white transition-colors">{copy.nav.grievanceCta}</Link></li>
              <li><Link href="/connect?tab=appointment" className="hover:text-white transition-colors">{locale === "hi" ? "भेंट का समय लें" : "Book Appointment"}</Link></li>
              <li><Link href="/connect?tab=volunteer" className="hover:text-white transition-colors">{locale === "hi" ? "कार्यकर्ता पंजीकरण" : "Volunteer Signup"}</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">{copy.nav.contact}</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">{copy.footer.privacy}</Link></li>
              <li><Link href="/disclaimer" className="hover:text-white transition-colors">{copy.footer.disclaimer}</Link></li>
            </ul>
          </div>

          {/* Col 4: Office */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-saffron-500">
              {copy.footer.officeTitle}
            </h3>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron-500" aria-hidden="true" />
                <span>{resolveSettingText(settings.officeAddress, SITE_CONFIG.contact.officeAddress, locale)}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-saffron-500" aria-hidden="true" />
                <a href={settings.phoneHref} className="tabular-nums hover:text-white">
                  {settings.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-saffron-500" aria-hidden="true" />
                <a href={`mailto:${settings.email}`} className="hover:text-white">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-saffron-500" aria-hidden="true" />
                <span>{resolveSettingText(settings.officeHours, SITE_CONFIG.contact.officeHours, locale)}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-xs text-white/65 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {copy.footer.copyright}</p>
          <p className="text-white/55">{copy.footer.sampleNote}</p>
        </div>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-3 border-t border-white/15 bg-navy-900 shadow-2xl lg:hidden">
        <a
          href={settings.phoneHref}
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold text-white hover:bg-navy-800"
        >
          <Phone className="h-4 w-4 text-saffron-500" aria-hidden="true" />
          <span>{copy.mobileBar.call}</span>
        </a>
        <Link
          href="/connect?tab=grievance"
          className="flex flex-col items-center justify-center gap-1 bg-saffron-500 py-2.5 text-[11px] font-bold text-navy-950"
        >
          <span className="leading-none text-sm" aria-hidden="true">📝</span>
          <span>{copy.mobileBar.grievance}</span>
        </Link>
        <a
          href={settings.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold text-white hover:bg-navy-800"
        >
          <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <span>{copy.mobileBar.whatsapp}</span>
        </a>
      </div>
    </footer>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FileText,
  Calendar,
  Users,
  ArrowRight,
  Landmark,
  MapPin,
  Droplets,
  Wheat,
  Scale,
  BookOpen,
  Heart,
  Route,
  ExternalLink,
} from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { resolveSettingText, usePortalData } from "@/components/providers/PortalDataContext";
import { getCopy } from "@/messages/dictionary";
import { SITE_CONFIG } from "@/data/site";
import { WORK_FOCUS_AREAS } from "@/data/news";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { JourneyTimeline } from "@/components/home/JourneyTimeline";
import { DistrictIssuesStrip } from "@/components/home/DistrictIssuesStrip";
import { SocialUpdatesSection } from "@/components/home/SocialUpdatesSection";

const ACTION_ICONS = [FileText, Calendar, Users];

const LEADER_WIKIPEDIA: Array<[RegExp, string]> = [
  [/narendra modi/i, "https://en.wikipedia.org/wiki/Narendra_Modi"],
  [/yogi adityanath/i, "https://en.wikipedia.org/wiki/Yogi_Adityanath"],
  [/sonelal patel/i, "https://en.wikipedia.org/wiki/Sonelal_Patel"],
  [/anupriya patel/i, "https://en.wikipedia.org/wiki/Anupriya_Patel"],
  [/ashish.*patel/i, "https://en.wikipedia.org/wiki/Ashish_Singh_Patel"],
  [/saroj kureel/i, "https://en.wikipedia.org/wiki/Saroj_Kureel"],
];

function getLeaderHref(nameEn: string): { href: string; external: boolean } {
  for (const [pattern, url] of LEADER_WIKIPEDIA) {
    if (pattern.test(nameEn)) return { href: url, external: true };
  }
  return { href: "/about", external: false };
}

const FOCUS_ICON_MAP = {
  road: Route,
  droplets: Droplets,
  book: BookOpen,
  wheat: Wheat,
  heart: Heart,
  landmark: Landmark,
};

export function HomeView() {
  const { locale } = usePortal();
  const { gallery, news, ndaLeaders, partyLeaders, districtIssues, settings } = usePortalData();
  const copy = getCopy(locale);

  const galleryPhotos = gallery.length > 0 ? gallery : [];
  const partyLabel = resolveSettingText(settings.party, SITE_CONFIG.party, locale);

  return (
    <div className="portal-snap-root">
      <HeroCarousel />

      {/* Citizen Quick Action Hub */}
      <section className="relative z-10 w-full pt-6 px-4 sm:px-8 lg:px-12" aria-label={locale === "hi" ? "त्वरित सेवाएं" : "Quick actions"}>
        <div className="grid gap-4 md:grid-cols-3">
          {copy.quickActions.map((action, idx) => {
            const Icon = ACTION_ICONS[idx];
            return (
              <Link
                key={action.href}
                href={action.href}
                className="portal-card group flex flex-col justify-between p-5 hover:border-saffron-500 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-saffron-50 text-saffron-700 group-hover:bg-navy-900 group-hover:text-saffron-500 transition-colors">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-navy-900 group-hover:text-saffron-700 transition-colors">
                      {action.title}
                    </h2>
                    <p className="mt-1 text-sm text-text-secondary leading-snug">
                      {action.desc}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-end gap-1.5 text-xs font-bold text-saffron-700">
                  <span>{action.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* About & UP Vidhan Sabha Presence */}
      <section className="w-full px-4 py-10 sm:px-8 lg:px-12 lg:py-12">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-border-subtle shadow-lg">
              <div className="party-split-bar" aria-hidden="true" />
              <div className="relative aspect-square w-full bg-surface-muted">
                <Image
                  src={settings.aboutPhotoUrl || "/images/candidate/saroj-vidhan-sabha.webp"}
                  alt={locale === "hi" ? "उत्तर प्रदेश विधानसभा में श्रीमती सरोज कुरील" : "Smt. Saroj Kureel inside UP Vidhan Sabha"}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  unoptimized={(settings.aboutPhotoUrl || "").startsWith("/api/") || /^https?:\/\//i.test(settings.aboutPhotoUrl || "")}
                  className="object-cover object-top"
                />
              </div>
              <div className="bg-navy-900 px-5 py-3 text-xs font-medium text-white/90">
                {locale === "hi"
                  ? "उत्तर प्रदेश विधानसभा सदन — ई-विधान डिजिटल पटल"
                  : "Uttar Pradesh Legislative Assembly — e-Vidhan Desk"}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 text-sm font-bold text-saffron-700">
              <span className="h-0.5 w-6 bg-saffron-500" aria-hidden="true" />
              <span>{copy.homeAbout.eyebrow}</span>
            </div>
            <h2 className="text-[clamp(1.65rem,3vw,2.35rem)] font-bold text-navy-900 leading-tight">
              {(locale === "hi" ? settings.homeAboutHeadingHi : settings.homeAboutHeadingEn) || copy.homeAbout.heading}
            </h2>
            <p className="mt-4 text-base font-medium text-text-primary leading-relaxed">
              {(locale === "hi" ? settings.homeAboutLeadHi : settings.homeAboutLeadEn) || copy.homeAbout.lead}
            </p>
            <p className="mt-3 text-sm text-text-secondary leading-relaxed sm:text-base">
              {copy.homeAbout.body}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-saffron-700 transition-colors"
              >
                <span>{copy.homeAbout.cta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/works"
                className="inline-flex items-center gap-2 rounded-lg border border-navy-900/25 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-surface-muted transition-colors"
              >
                {copy.nav.works}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 218 Ghatampur Constituency & Unified Priority Ledger + District Issues Slideshow */}
      <section className="w-full bg-saffron-50/75 pt-8 lg:pt-10 pb-0 border-y border-border-subtle">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-1.5 inline-flex items-center gap-2 text-xs font-bold text-saffron-700 uppercase tracking-wider">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.homeConstituency.eyebrow}</span>
              </div>
              <h2 className="text-[clamp(1.55rem,2.6vw,2.1rem)] font-bold text-navy-900 leading-tight">
                {copy.homeConstituency.heading}
              </h2>
              <p className="mt-1.5 text-sm text-text-secondary">
                {copy.homeConstituency.sub}
              </p>
            </div>
            <Link
              href="/constituency"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-saffron-700 transition-colors"
            >
              <span>{copy.homeConstituency.cta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-6 w-full grid border-t border-border-subtle bg-white sm:grid-cols-2 lg:grid-cols-3">
          {WORK_FOCUS_AREAS.map((area, idx) => {
            const Icon = FOCUS_ICON_MAP[area.icon];
            return (
              <div
                key={area.id}
                className={`px-4 py-4 sm:px-8 sm:py-5 border-border-subtle ${
                  idx > 0 ? "border-t" : ""
                } ${idx === 1 ? "sm:border-t-0" : ""} ${
                  idx < 3 ? "lg:border-t-0" : "lg:border-t"
                } ${idx % 2 === 1 ? "sm:border-l" : "sm:border-l-0"} ${
                  idx % 3 !== 0 ? "lg:border-l" : "lg:border-l-0"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0 text-saffron-700" aria-hidden="true" />
                  <h3 className="text-sm font-bold text-navy-900 sm:text-base">
                    {area.title[locale]}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs text-text-secondary leading-relaxed sm:text-sm">
                  {area.description[locale]}
                </p>
              </div>
            );
          })}
        </div>

        <DistrictIssuesStrip issues={districtIssues} />
      </section>

      {/* Interactive Apna Dal (S) & 218 Ghatampur Journey Timeline (1995–2025) */}
      <JourneyTimeline />

      {/* Featured Engagements & Dynamic Looping Photo Slideshow */}
      <section className="w-full py-10 lg:py-12">
        <div className="w-full px-4 sm:px-8 lg:px-12 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="mb-1.5 inline-flex items-center gap-2 text-xs font-bold text-saffron-700 uppercase tracking-wider">
              <span className="h-0.5 w-6 bg-saffron-500" aria-hidden="true" />
              <span>{copy.homeGallery.eyebrow}</span>
            </div>
            <h2 className="text-[clamp(1.55rem,2.6vw,2.1rem)] font-bold text-navy-900 leading-tight">
              {copy.homeGallery.heading}
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs sm:text-sm font-bold text-saffron-700 hover:text-navy-900 transition-colors"
          >
            <span>{copy.homeGallery.cta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div
          className="gallery-marquee-wrap mt-6 w-full overflow-hidden border-y border-border-subtle bg-surface-muted/40 py-4"
          style={
            {
              "--marquee-duration": `${Math.max(24, galleryPhotos.length * 5)}s`,
            } as React.CSSProperties
          }
        >
          <div className="gallery-marquee-track">
            {[0, 1].map((pass) => (
              <div
                key={pass}
                className="flex shrink-0"
                aria-hidden={pass === 1 || undefined}
              >
                {galleryPhotos.map((item) => (
                  <div
                    key={`${pass}-${item.id}`}
                    className="w-[290px] shrink-0 pr-4 sm:w-[340px] lg:w-[380px]"
                  >
                    <Link
                      href="/gallery"
                      tabIndex={pass === 1 ? -1 : undefined}
                      className="group block overflow-hidden rounded-lg border border-border-subtle bg-white transition-colors hover:border-saffron-500"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
                        <Image
                          src={item.src}
                          alt={pass === 1 ? "" : item.title[locale]}
                          fill
                          sizes="(max-width: 640px) 290px, (max-width: 1024px) 340px, 380px"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          unoptimized={item.src.startsWith("/api/") || /^https?:\/\//i.test(item.src)}
                        />
                      </div>
                      <div className="p-3.5">
                        <h3 className="text-sm font-bold text-navy-900 leading-snug line-clamp-2 group-hover:text-saffron-700 transition-colors">
                          {item.title[locale]}
                        </h3>
                        {item.date && (
                          <p className="mt-1.5 text-xs font-medium text-text-secondary tabular-nums">
                            {item.date}
                          </p>
                        )}
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News & Press Releases — Dynamic Looping Slideshow */}
      <section className="w-full bg-surface-muted py-10 lg:py-12 border-t border-border-subtle">
        <div className="w-full px-4 sm:px-8 lg:px-12 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="mb-1.5 inline-flex items-center gap-2 text-xs font-bold text-saffron-700 uppercase tracking-wider">
              <span className="h-0.5 w-6 bg-saffron-500" aria-hidden="true" />
              <span>{copy.homeNews.eyebrow}</span>
            </div>
            <h2 className="text-[clamp(1.55rem,2.6vw,2.1rem)] font-bold text-navy-900 leading-tight">
              {copy.homeNews.heading}
            </h2>
          </div>
          <Link
            href="/news"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs sm:text-sm font-bold text-saffron-700 hover:text-navy-900 transition-colors"
          >
            <span>{copy.homeNews.viewAll}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div
          className="gallery-marquee-wrap mt-6 w-full overflow-hidden border-y border-border-subtle bg-white/70 py-4"
          style={
            {
              "--marquee-duration": `${Math.max(26, news.length * 6)}s`,
            } as React.CSSProperties
          }
        >
          <div className="gallery-marquee-track">
            {[0, 1].map((pass) => (
              <div
                key={pass}
                className="flex shrink-0"
                aria-hidden={pass === 1 || undefined}
              >
                {news.map((article) => (
                  <div
                    key={`${pass}-${article.slug}`}
                    className="w-[300px] shrink-0 pr-4 sm:w-[360px] lg:w-[400px]"
                  >
                    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border-subtle bg-white transition-colors hover:border-saffron-500">
                      <div className="relative aspect-[16/10] w-full bg-surface-muted">
                        <Image
                          src={article.image}
                          alt={pass === 1 ? "" : article.imageAlt[locale]}
                          fill
                          sizes="(max-width: 640px) 300px, (max-width: 1024px) 360px, 400px"
                          className="object-cover object-top"
                          unoptimized={article.image.startsWith("/api/") || /^https?:\/\//i.test(article.image)}
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-4">
                        <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                          <div className="flex items-center gap-1.5">
                            <span className="rounded bg-saffron-50 px-2 py-0.5 text-saffron-700">
                              {article.category[locale]}
                            </span>
                            {"isNew" in article && Boolean((article as { isNew?: boolean }).isNew) ? (
                              <span className="rounded bg-[#DC2626] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                                New
                              </span>
                            ) : null}
                          </div>
                          <time className="text-text-secondary tabular-nums">{article.date}</time>
                        </div>
                        <h3 className="mt-2.5 text-sm font-bold text-navy-900 leading-snug line-clamp-2 sm:text-base">
                          {article.title[locale]}
                        </h3>
                        <p className="mt-1.5 flex-1 text-xs text-text-secondary leading-relaxed line-clamp-2 sm:text-sm">
                          {article.excerpt[locale]}
                        </p>
                        <Link
                          href={`/news/${article.slug}`}
                          tabIndex={pass === 1 ? -1 : undefined}
                          className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-saffron-700 hover:text-navy-900"
                        >
                          <span>{copy.homeNews.readMore}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compact NDA & Apna Dal (S) Leadership Strip */}
      <section className="bg-navy-900 text-white py-10 lg:py-12">
        <div className="w-full px-4 sm:px-8 lg:px-12 space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="relative h-10 w-10 shrink-0">
                    <Image
                      src="/images/brand/apna-dal-logo.webp"
                      alt={partyLabel}
                      fill
                      sizes="40px"
                      className="object-contain"
                    />
                  </div>
                  <div className="relative h-9 w-9 shrink-0 rounded-full bg-white p-1">
                    <Image
                      src="/images/brand/bjp-logo.webp"
                      alt={locale === "hi" ? "भारतीय जनता पार्टी" : "Bharatiya Janata Party"}
                      fill
                      sizes="36px"
                      className="object-contain p-0.5"
                    />
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFC58A]">
                  <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{locale === "hi" ? "अपना दल (एस) • भाजपा — NDA गठबंधन" : "Apna Dal (S) • BJP — NDA Alliance"}</span>
                </div>
              </div>
              <h2 className="mt-3 text-2xl font-bold leading-snug sm:text-3xl">
                {locale === "hi" ? "NDA शीर्ष मार्गदर्शन एवं अपना दल (एस) नेतृत्व" : "NDA Guidance & Apna Dal (S) Leadership"}
              </h2>
              <p className="mt-1.5 text-sm text-white/80 leading-relaxed">
                {copy.partyStrip.body}
              </p>
            </div>
            <Link
              href="/party-leadership"
              className="inline-flex shrink-0 self-start items-center gap-2 rounded-md bg-saffron-500 px-4 py-2 text-xs sm:text-sm font-bold text-navy-950 hover:bg-[#FF8C26] transition-colors md:self-auto"
            >
              <span>{copy.partyStrip.cta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 overflow-hidden rounded-lg border border-white/15 bg-navy-950/60">
            {[...ndaLeaders, ...partyLeaders].map((leader, idx) => {
              const target = getLeaderHref(leader.name.en);
              const cardContent = (
                <>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                    <Image
                      src={leader.image}
                      alt={leader.imageAlt[locale]}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      unoptimized={leader.image.startsWith("/api/") || /^https?:\/\//i.test(leader.image)}
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-3.5">
                    <div>
                      <div className="text-xs font-bold text-white group-hover:text-[#FFC58A] sm:text-sm leading-snug">
                        {leader.name[locale]}
                      </div>
                      <div className="mt-1 text-[11px] text-white/75 line-clamp-2 leading-snug">
                        {leader.role[locale]}
                      </div>
                    </div>
                    <div className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#FFC58A]">
                      <span>
                        {target.external
                          ? locale === "hi"
                            ? "विकिपीडिया"
                            : "Wikipedia"
                          : locale === "hi"
                            ? "परिचय"
                            : "About"}
                      </span>
                      {target.external ? (
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      )}
                    </div>
                  </div>
                </>
              );

              const cellClass = `group flex flex-col border-white/15 transition-colors hover:bg-white/[0.05] ${
                idx < 2 ? "border-t-2 border-t-saffron-500" : "border-t border-white/15 lg:border-t-0"
              } ${idx % 2 === 1 ? "border-l sm:border-l-0" : ""} ${
                idx % 3 !== 0 ? "sm:border-l lg:border-l-0" : ""
              } ${idx > 0 ? "lg:border-l" : ""}`;

              return target.external ? (
                <a
                  key={leader.id}
                  href={target.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cellClass}
                >
                  {cardContent}
                </a>
              ) : (
                <Link key={leader.id} href={target.href} className={cellClass}>
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live News + X / Twitter + Facebook 3-column hub */}
      <SocialUpdatesSection />

      {/* Social Connect Strip */}
      <section className="w-full px-4 py-10 sm:px-8 lg:px-12 lg:py-12">
        <div className="flex flex-col items-start justify-between gap-6 rounded-lg border border-border-subtle bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-bold text-navy-900">{copy.socialHub.heading}</h2>
            <p className="mt-1 text-sm text-text-secondary">{copy.socialHub.sub}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={settings.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#16803C] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
            >
              <svg className="h-4 w-4 shrink-0 fill-white" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12.031 2C6.516 2 2.031 6.485 2.031 12c0 1.763.461 3.485 1.337 5.002L2 22l5.121-1.343A9.946 9.946 0 0 0 12.031 22c5.514 0 10-4.485 10-10S17.545 2 12.031 2Zm5.826 14.122c-.246.693-1.434 1.326-1.99 1.404-.521.073-1.181.104-1.906-.12-.441-.14-1.007-.328-1.732-.641-3.047-1.315-5.036-4.38-5.188-4.582-.152-.202-1.238-1.646-1.238-3.14 0-1.494.783-2.229 1.061-2.532.278-.303.606-.379.808-.379.202 0 .404.002.581.011.186.009.436-.071.682.521.253.607.86 2.099.936 2.25.076.152.126.329.025.531-.101.202-.152.328-.303.505-.152.177-.319.395-.455.531-.151.151-.31.316-.133.619.177.303.786 1.298 1.688 2.103 1.159 1.034 2.137 1.355 2.44 1.506.303.152.48.126.657-.076.177-.202.758-.884.96-1.187.202-.303.404-.253.682-.152.278.101 1.768.834 2.071.986.303.151.505.227.581.353.076.126.076.732-.17 1.425Z" />
              </svg>
              <span>WhatsApp</span>
            </a>

            <a
              href={settings.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1877F2] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
            >
              <svg className="h-4 w-4 shrink-0 fill-white" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.514c-1.491 0-1.956.93-1.956 1.886v2.268h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
              </svg>
              <span>Facebook</span>
            </a>

            <a
              href={settings.x}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F1419] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
            >
              <svg className="h-4 w-4 shrink-0 fill-white" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
              </svg>
              <span>X / Twitter</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

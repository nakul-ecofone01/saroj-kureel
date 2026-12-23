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
  MessageCircle,
} from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { getCopy } from "@/messages/dictionary";
import { SITE_CONFIG } from "@/data/site";
import { GALLERY_ITEMS } from "@/data/gallery";
import { NEWS_ITEMS, WORK_FOCUS_AREAS } from "@/data/news";
import { PARTY_LEADERS, NDA_LEADERS } from "@/data/leaders";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { JourneyTimeline } from "@/components/home/JourneyTimeline";

const ACTION_ICONS = [FileText, Calendar, Users];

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
  const copy = getCopy(locale);

  const featuredPhotos = GALLERY_ITEMS.filter((item) => item.featured).slice(0, 6);

  return (
    <>
      <HeroCarousel />

      {/* Overlapping Citizen Quick Action Hub (bjp.org engagement pattern) */}
      <section className="relative z-10 mx-auto -mt-10 max-w-[1240px] px-4 sm:px-6" aria-label={locale === "hi" ? "त्वरित सेवाएं" : "Quick actions"}>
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
      <section className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-border-subtle shadow-lg">
              <div className="party-split-bar" aria-hidden="true" />
              <div className="relative aspect-square w-full bg-surface-muted">
                <Image
                  src="/images/candidate/saroj-vidhan-sabha.webp"
                  alt={locale === "hi" ? "उत्तर प्रदेश विधानसभा में श्रीमती सरोज कुरील" : "Smt. Saroj Kureel inside UP Vidhan Sabha"}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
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
              {copy.homeAbout.heading}
            </h2>
            <p className="mt-4 text-base font-medium text-text-primary leading-relaxed">
              {copy.homeAbout.lead}
            </p>
            <p className="mt-3 text-sm text-text-secondary leading-relaxed sm:text-base">
              {copy.homeAbout.body}
            </p>

            {/* Electoral Mandate Stats */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {SITE_CONFIG.electionStats.map((stat) => (
                <div
                  key={stat.value}
                  className="rounded-xl border border-border-subtle bg-surface-muted px-4 py-3.5"
                >
                  <div className="text-2xl font-bold text-navy-900 tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-text-secondary">
                    {stat.label[locale]}
                  </div>
                </div>
              ))}
            </div>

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

      {/* 218 Ghatampur Constituency & Priority Pillars */}
      <section className="bg-saffron-50 py-16 lg:py-20 border-y border-saffron-100">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-2 inline-flex items-center gap-2 text-sm font-bold text-saffron-700">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>{copy.homeConstituency.eyebrow}</span>
              </div>
              <h2 className="text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold text-navy-900 leading-tight">
                {copy.homeConstituency.heading}
              </h2>
              <p className="mt-2.5 text-sm text-text-secondary sm:text-base">
                {copy.homeConstituency.sub}
              </p>
            </div>
            <Link
              href="/constituency"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-saffron-700 transition-colors"
            >
              <span>{copy.homeConstituency.cta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WORK_FOCUS_AREAS.map((area) => {
              const Icon = FOCUS_ICON_MAP[area.icon];
              return (
                <div
                  key={area.id}
                  className="portal-card p-6 border-t-4 border-t-navy-900 hover:border-t-saffron-500 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-saffron-50 text-saffron-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-navy-900">
                    {area.title[locale]}
                  </h3>
                  <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">
                    {area.description[locale]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Apna Dal (S) & 218 Ghatampur Journey Timeline (1995–2025) */}
      <JourneyTimeline />

      {/* Featured Engagements & Photo Gallery Preview */}
      <section className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-sm font-bold text-saffron-700">
              <span className="h-0.5 w-6 bg-saffron-500" aria-hidden="true" />
              <span>{copy.homeGallery.eyebrow}</span>
            </div>
            <h2 className="text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold text-navy-900">
              {copy.homeGallery.heading}
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-saffron-700 hover:text-navy-900 transition-colors"
          >
            <span>{copy.homeGallery.cta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPhotos.map((item) => (
            <Link
              key={item.id}
              href="/gallery"
              className="portal-card group overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
                <Image
                  src={item.src}
                  alt={item.title[locale]}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <h3 className="text-sm font-bold text-navy-900 leading-snug group-hover:text-saffron-700 transition-colors">
                  {item.title[locale]}
                </h3>
                {item.date && (
                  <p className="mt-2 text-xs font-medium text-text-secondary tabular-nums">
                    {item.date}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* News & Press Releases */}
      <section className="bg-surface-muted py-16 lg:py-20 border-t border-border-subtle">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 text-sm font-bold text-saffron-700">
                <span className="h-0.5 w-6 bg-saffron-500" aria-hidden="true" />
                <span>{copy.homeNews.eyebrow}</span>
              </div>
              <h2 className="text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold text-navy-900">
                {copy.homeNews.heading}
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-saffron-700 hover:text-navy-900 transition-colors"
            >
              <span>{copy.homeNews.viewAll}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {NEWS_ITEMS.map((article) => (
              <article key={article.slug} className="portal-card overflow-hidden flex flex-col">
                <div className="relative aspect-[16/10] w-full bg-surface-muted">
                  <Image
                    src={article.image}
                    alt={article.imageAlt[locale]}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="rounded bg-saffron-50 px-2 py-0.5 text-saffron-700">
                      {article.category[locale]}
                    </span>
                    <time className="text-text-secondary tabular-nums">{article.date}</time>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-navy-900 leading-snug">
                    {article.title[locale]}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-text-secondary leading-relaxed">
                    {article.excerpt[locale]}
                  </p>
                  <Link
                    href={`/news/${article.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-saffron-700 hover:text-navy-900"
                  >
                    <span>{copy.homeNews.readMore}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Compact NDA & Apna Dal (S) Leadership Strip */}
      <section className="bg-navy-900 text-white py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 space-y-10">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="relative h-11 w-11 shrink-0">
                    <Image
                      src="/images/brand/apna-dal-logo.webp"
                      alt={SITE_CONFIG.party[locale]}
                      fill
                      sizes="44px"
                      className="object-contain"
                    />
                  </div>
                  <div className="relative h-10 w-10 shrink-0 rounded-full bg-white p-1">
                    <Image
                      src="/images/brand/bjp-logo.webp"
                      alt={locale === "hi" ? "भारतीय जनता पार्टी" : "Bharatiya Janata Party"}
                      fill
                      sizes="40px"
                      className="object-contain p-0.5"
                    />
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFC58A]">
                  <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{locale === "hi" ? "अपना दल (एस) • भाजपा — NDA गठबंधन" : "Apna Dal (S) • BJP — NDA Alliance"}</span>
                </div>
              </div>
              <h2 className="mt-4 text-2xl font-bold leading-snug sm:text-3xl">
                {locale === "hi" ? "NDA शीर्ष मार्गदर्शन एवं अपना दल (एस) नेतृत्व" : "NDA Guidance & Apna Dal (S) Leadership"}
              </h2>
              <p className="mt-2.5 text-sm text-white/85 leading-relaxed sm:text-base">
                {copy.partyStrip.body}
              </p>
            </div>
            <Link
              href="/party-leadership"
              className="inline-flex shrink-0 self-start items-center gap-2 rounded-lg bg-saffron-500 px-5 py-2.5 text-sm font-bold text-navy-950 hover:bg-[#FF8C26] transition-colors md:self-auto"
            >
              <span>{copy.partyStrip.cta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {[...NDA_LEADERS, ...PARTY_LEADERS].map((leader, idx) => (
              <Link
                key={leader.id}
                href="/party-leadership"
                className={`group flex flex-col items-center rounded-xl border p-4 text-center transition-colors ${
                  idx < 2
                    ? "border-saffron-500/60 bg-white/10 hover:border-saffron-500"
                    : "border-white/15 bg-white/5 hover:border-saffron-500"
                }`}
              >
                <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-saffron-500 bg-white sm:h-24 sm:w-24">
                  <Image
                    src={leader.image}
                    alt={leader.imageAlt[locale]}
                    fill
                    sizes="96px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="mt-3 text-xs font-bold text-white group-hover:text-saffron-500 sm:text-sm">
                  {leader.name[locale]}
                </div>
                <div className="mt-0.5 text-[11px] text-white/80 line-clamp-2">
                  {leader.role[locale]}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Social Connect Strip */}
      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
        <div className="portal-card flex flex-col items-start justify-between gap-6 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-bold text-navy-900">{copy.socialHub.heading}</h2>
            <p className="mt-1 text-sm text-text-secondary">{copy.socialHub.sub}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#166534] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            {[
              { name: "Facebook", href: SITE_CONFIG.socials.facebook },
              { name: "X / Twitter", href: SITE_CONFIG.socials.x },
              { name: "Instagram", href: SITE_CONFIG.socials.instagram },
              { name: "YouTube", href: SITE_CONFIG.socials.youtube },
            ].map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border-subtle px-4 py-2.5 text-sm font-semibold text-navy-900 hover:border-saffron-500 hover:bg-saffron-50 transition-colors"
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

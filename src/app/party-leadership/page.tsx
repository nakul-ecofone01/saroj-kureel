"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Scale, Sprout, GraduationCap, Shield, ArrowLeft, CheckCircle2 } from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { PARTY_IDEOLOGY, PARTY_CONSTITUTION } from "@/data/leaders";
import { SITE_CONFIG } from "@/data/site";
import { usePortalData } from "@/components/providers/PortalDataContext";

const IDEOLOGY_ICONS = {
  scale: Scale,
  sprout: Sprout,
  graduation: GraduationCap,
  shield: Shield,
};

export default function PartyLeadershipPage() {
  const { locale } = usePortal();
  const { ndaLeaders, partyLeaders } = usePortalData();

  return (
    <div className="bg-white">
      {/* Split Saffron / Navy Party Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-white py-12 lg:py-16">
        <div className="absolute inset-x-0 top-0 h-2 bg-saffron-500" aria-hidden="true" />
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="flex items-center gap-3 shrink-0">
              <div className="relative h-20 w-20 rounded-full bg-white p-1.5 shadow-lg sm:h-24 sm:w-24">
                <Image
                  src="/images/brand/apna-dal-logo.webp"
                  alt={SITE_CONFIG.party[locale]}
                  fill
                  sizes="96px"
                  className="object-contain"
                  priority
                />
              </div>
              <div className="relative h-20 w-20 rounded-full bg-white p-2.5 shadow-lg sm:h-24 sm:w-24">
                <Image
                  src="/images/brand/bjp-logo.webp"
                  alt={locale === "hi" ? "भारतीय जनता पार्टी (भाजपा)" : "Bharatiya Janata Party (BJP)"}
                  fill
                  sizes="96px"
                  className="object-contain p-1.5"
                  priority
                />
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#FFC58A]">
                {locale === "hi" ? SITE_CONFIG.party.allianceHi : SITE_CONFIG.party.allianceEn} •{" "}
                {locale === "hi" ? "स्थापना: 1995" : "Est. 1995"}
              </p>
              <h1 className="mt-1.5 text-3xl font-bold sm:text-4xl">
                {locale === "hi"
                  ? "अपना दल (एस) — नेतृत्व, परिचय एवं विचारधारा"
                  : "Apna Dal (S) — Leadership, About & Ideology"}
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm text-white/85 leading-relaxed sm:text-base">
                {locale === "hi"
                  ? "यह पृष्ठ अपना दल (एस) के संस्थापक, वरिष्ठ नेतृत्व, ध्वज प्रतीक एवं दल के उद्देश्य-सिद्धांतों को समर्पित है, जिनके मार्गदर्शन में श्रीमती सरोज कुरील जी 218 घाटमपुर विधानसभा क्षेत्र में जनसेवा कर रही हैं।"
                  : "This page presents the founder, senior leadership, flag symbolism, and constitutional objectives of Apna Dal (S), guiding Smt. Saroj Kureel's public service in 218 Ghatampur."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NDA National & State Leadership (PM Narendra Modi & CM Yogi Adityanath) */}
      <section className="w-full px-4 pt-14 pb-4 sm:px-8 lg:px-12">
        <div className="mb-8 max-w-2xl">
          <div className="mb-2 inline-flex items-center gap-2 text-sm font-bold text-saffron-700">
            <span className="h-0.5 w-6 bg-saffron-500" aria-hidden="true" />
            <span>{locale === "hi" ? "NDA राष्ट्रीय एवं प्रदेश नेतृत्व" : "NDA National & State Leadership"}</span>
          </div>
          <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">
            {locale === "hi" ? "माननीय प्रधानमंत्री एवं मुख्यमंत्री जी का मार्गदर्शन" : "Guidance of Hon'ble PM & Chief Minister"}
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {ndaLeaders.map((leader) => (
            <article
              key={leader.id}
              className="portal-card overflow-hidden flex flex-col sm:flex-row border-t-4 border-t-navy-900"
            >
              <div className="flex shrink-0 items-center justify-center bg-gradient-to-b from-saffron-50 to-white p-6 sm:w-52">
                <div className="relative h-40 w-40 overflow-hidden rounded-full border-4 border-saffron-500 bg-white shadow-md">
                  <Image
                    src={leader.image}
                    alt={leader.imageAlt[locale]}
                    fill
                    sizes="160px"
                    unoptimized={leader.image.startsWith("/api/") || /^https?:\/\//i.test(leader.image)}
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="flex-1 p-6 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-navy-900">{leader.name[locale]}</h3>
                <p className="mt-1 text-sm font-bold text-saffron-700">{leader.role[locale]}</p>
                {leader.secondaryRole && (
                  <p className="mt-0.5 text-xs font-medium text-text-secondary">
                    {leader.secondaryRole[locale]}
                  </p>
                )}
                <p className="mt-3 text-sm text-text-secondary leading-relaxed">
                  {leader.summary[locale]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* The 3 Key Leaders (Directly satisfies the WhatsApp audio note directive) */}
      <section className="w-full px-4 py-14 sm:px-8 lg:px-12 lg:py-18">
        <div className="mb-10 max-w-2xl">
          <div className="mb-2 inline-flex items-center gap-2 text-sm font-bold text-saffron-700">
            <span className="h-0.5 w-6 bg-saffron-500" aria-hidden="true" />
            <span>{locale === "hi" ? "संस्थापक एवं शीर्ष नेतृत्व" : "Founder & Senior Leadership"}</span>
          </div>
          <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">
            {locale === "hi" ? "अपना दल (एस) के प्रमुख व्यक्तित्व" : "Key Leaders of Apna Dal (S)"}
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {partyLeaders.map((leader) => (
            <article
              key={leader.id}
              className="portal-card overflow-hidden flex flex-col border-t-4 border-t-saffron-500"
            >
              <div className="flex flex-col items-center bg-gradient-to-b from-saffron-50 to-white px-6 pt-8 pb-5">
                <div
                  className={`relative overflow-hidden border-4 border-navy-900 bg-white shadow-md ${
                    leader.circularFrame
                      ? "h-44 w-44 rounded-full"
                      : "h-48 w-48 rounded-2xl"
                  }`}
                >
                  <Image
                    src={leader.image}
                    alt={leader.imageAlt[locale]}
                    fill
                    sizes="200px"
                    unoptimized={leader.image.startsWith("/api/") || /^https?:\/\//i.test(leader.image)}
                    className={leader.circularFrame ? "object-cover object-top" : "object-contain object-bottom pt-2"}
                  />
                </div>
                <h3 className="mt-5 text-center text-xl font-bold text-navy-900">
                  {leader.name[locale]}
                </h3>
                <p className="mt-1 text-center text-sm font-bold text-saffron-700">
                  {leader.role[locale]}
                </p>
                {leader.secondaryRole && (
                  <p className="mt-1 text-center text-xs font-medium text-text-secondary">
                    {leader.secondaryRole[locale]}
                  </p>
                )}
              </div>

              <div className="flex-1 p-6 pt-3 flex flex-col">
                <p className="text-sm text-text-secondary leading-relaxed">
                  {leader.summary[locale]}
                </p>
                <ul className="mt-4 space-y-2 border-t border-border-subtle pt-4 text-xs text-text-primary sm:text-sm">
                  {leader.highlights[locale].map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-navy-900" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Official Apna Dal (S) Flag, Constitution & Ideology Section */}
      <section
        id="constitution"
        className="scroll-mt-24 bg-surface-muted py-14 lg:py-18 border-y border-border-subtle"
      >
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-2 inline-flex items-center gap-2 text-sm font-bold text-saffron-700">
                <span className="h-0.5 w-6 bg-saffron-500" aria-hidden="true" />
                <span>{locale === "hi" ? "अपना दल (एस) परिचय एवं संविधान" : "About Apna Dal (S) & Constitution"}</span>
              </div>
              <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">
                {locale === "hi"
                  ? "दल का झण्डा, चुनाव चिन्ह, उद्देश्य एवं सिद्धांत"
                  : "Party Flag, Election Symbol, Objectives & Principles"}
              </h2>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border-subtle bg-white px-4 py-2.5 shrink-0">
              <span className="h-5 w-5 rounded bg-saffron-500" aria-hidden="true" />
              <span className="text-xs font-semibold text-navy-900">{locale === "hi" ? "केसरिया (पहचान)" : "Saffron (Identity)"}</span>
              <span className="h-5 w-5 rounded bg-navy-900 ml-2" aria-hidden="true" />
              <span className="text-xs font-semibold text-navy-900">{locale === "hi" ? "नीला (ज्ञान व विज्ञान)" : "Blue (Knowledge & Science)"}</span>
            </div>
          </div>

          {/* Visual Apna Dal (S) Flag Banner per Article 1, Section 2 */}
          <figure className="mb-10 overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-sm">
            <div className="relative h-[220px] w-full overflow-hidden sm:h-[310px] md:h-[380px]">
              {/* Top 1/2 Saffron, Bottom 1/2 Deep Blue */}
              <div className="flex h-full w-full flex-col" aria-hidden="true">
                <div className="h-1/2 w-full bg-saffron-500" />
                <div className="h-1/2 w-full bg-navy-900" />
              </div>

              {/* Left: Cup-Plate Election Symbol */}
              <div className="absolute inset-y-0 left-0 z-10 flex w-1/2 items-center justify-center p-4 sm:p-8">
                <div className="relative h-28 w-28 rounded-full bg-white p-1.5 shadow-lg ring-4 ring-white/85 sm:h-36 sm:w-36 md:h-44 md:w-44">
                  <Image
                    src="/images/brand/apna-dal-logo.webp"
                    alt={
                      locale === "hi"
                        ? "अपना दल (एस) का चुनाव चिन्ह — कप प्लेट"
                        : "Apna Dal (S) election symbol — Cup and Saucer"
                    }
                    fill
                    sizes="(max-width: 640px) 112px, 176px"
                    className="object-contain p-1"
                    priority
                  />
                </div>
              </div>

              {/* Right: Founder Dr. Sonelal Patel */}
              <div className="absolute inset-y-0 right-0 z-10 flex w-1/2 items-end justify-center px-3 pt-4 sm:px-6 sm:pt-6">
                <div className="relative h-[196px] w-[220px] sm:h-[280px] sm:w-[320px] md:h-[344px] md:w-[390px]">
                  <Image
                    src="/images/leadership/sonelal-patel.webp"
                    alt={
                      locale === "hi"
                        ? "डॉ. सोनेलाल पटेल — संस्थापक, अपना दल"
                        : "Dr. Sonelal Patel — Founder, Apna Dal"
                    }
                    fill
                    sizes="(max-width: 640px) 220px, 390px"
                    className="object-contain object-bottom drop-shadow-[0_10px_22px_rgba(0,0,0,0.4)]"
                    priority
                  />
                </div>
              </div>
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-white px-5 py-3 text-xs font-medium text-text-secondary sm:text-sm">
              <span>
                {locale === "hi"
                  ? "अपना दल (एस) ध्वज — ऊपर 1/2 केसरिया, नीचे 1/2 नीला • बाईं ओर चुनाव चिन्ह (कप प्लेट), दाहिनी ओर डॉ. सोनेलाल पटेल"
                  : "Apna Dal (S) Flag — upper half saffron, lower half deep blue • Cup & Saucer symbol on left, Dr. Sonelal Patel on right"}
              </span>
              <a
                href="https://apnadal.in/about"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-saffron-700 hover:text-navy-900 transition-colors"
              >
                {locale === "hi" ? "संदर्भ: apnadal.in" : "Reference: apnadal.in"}
              </a>
            </figcaption>
          </figure>

          {/* Article 1 & Article 2 Clauses */}
          <div className="grid gap-6 lg:grid-cols-2 mb-10">
            <div className="portal-card p-6 sm:p-7 border-t-4 border-t-saffron-500">
              <h3 className="text-lg font-bold text-navy-900 sm:text-xl">
                {PARTY_CONSTITUTION.article1Title[locale]}
              </h3>
              <div className="mt-4 divide-y divide-border-subtle">
                {PARTY_CONSTITUTION.article1Clauses.map((clause) => (
                  <div key={clause.id} className="py-4 first:pt-1 last:pb-0">
                    <h4 className="text-sm font-bold text-saffron-700">
                      {clause.label[locale]}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-primary sm:text-[15px]">
                      {clause.body[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="portal-card p-6 sm:p-7 border-t-4 border-t-navy-900">
              <h3 className="text-lg font-bold text-navy-900 sm:text-xl">
                {PARTY_CONSTITUTION.article2Title[locale]}
              </h3>
              <div className="mt-4 divide-y divide-border-subtle">
                {PARTY_CONSTITUTION.article2Clauses.map((clause) => (
                  <div key={clause.id} className="py-4 first:pt-1 last:pb-0">
                    <h4 className="text-sm font-bold text-navy-900">
                      {clause.label[locale]}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-primary sm:text-[15px]">
                      {clause.body[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PARTY_IDEOLOGY.map((pillar) => {
              const Icon = IDEOLOGY_ICONS[pillar.icon];
              return (
                <div key={pillar.icon} className="portal-card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-saffron-500">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-navy-900">
                    {pillar.title[locale]}
                  </h3>
                  <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">
                    {pillar.description[locale]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Joint Moments with Smt. Saroj Kureel */}
      <section className="w-full px-4 py-14 sm:px-8 lg:px-12">
        <h2 className="text-2xl font-bold text-navy-900">
          {locale === "hi" ? "श्रीमती सरोज कुरील जी एवं पार्टी नेतृत्व" : "Smt. Saroj Kureel with Party Leadership"}
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            {
              src: "/images/gallery/with-anupriya-patel.webp",
              caption: {
                hi: "राष्ट्रीय अध्यक्ष श्रीमती अनुप्रिया पटेल जी के साथ",
                en: "With National President Smt. Anupriya Patel",
              },
            },
            {
              src: "/images/gallery/with-ashish-patel.webp",
              caption: {
                hi: "कैबिनेट मंत्री श्री आशीष पटेल जी के साथ कार्यालयी भेंट",
                en: "Office meeting with Cabinet Minister Shri Ashish Patel",
              },
            },
            {
              src: "/images/gallery/ghatampur-meeting-sep2026.webp",
              caption: {
                hi: "घाटमपुर विधानसभा में समीक्षा एवं तैयारी बैठक",
                en: "Ghatampur constituency review meeting",
              },
            },
          ].map((m) => (
            <figure key={m.src} className="portal-card overflow-hidden">
              <div className="relative aspect-[4/3] w-full bg-surface-muted">
                <Image
                  src={m.src}
                  alt={m.caption[locale]}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="p-4 text-sm font-semibold text-navy-900">
                {m.caption[locale]}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-navy-900/25 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-surface-muted transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{locale === "hi" ? "श्रीमती सरोज कुरील मुख्य पोर्टल पर लौटें" : "Back to Smt. Saroj Kureel Portfolio"}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

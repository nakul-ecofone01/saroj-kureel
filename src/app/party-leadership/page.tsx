"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Scale, Sprout, GraduationCap, Shield, ArrowLeft, CheckCircle2 } from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { PARTY_IDEOLOGY, PARTY_LEADERS, NDA_LEADERS } from "@/data/leaders";
import { SITE_CONFIG } from "@/data/site";

const IDEOLOGY_ICONS = {
  scale: Scale,
  sprout: Sprout,
  graduation: GraduationCap,
  shield: Shield,
};

export default function PartyLeadershipPage() {
  const { locale } = usePortal();

  return (
    <div className="bg-white">
      {/* Split Saffron / Navy Party Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-white py-12 lg:py-16">
        <div className="absolute inset-x-0 top-0 h-2 bg-saffron-500" aria-hidden="true" />
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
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
                {SITE_CONFIG.party.allianceHi} • {locale === "hi" ? "स्थापना: 1995" : "Est. 1995"}
              </p>
              <h1 className="mt-1.5 text-3xl font-bold sm:text-4xl">
                {locale === "hi"
                  ? "अपना दल (सोनेलाल) — नेतृत्व एवं विचारधारा"
                  : "Apna Dal (Sonelal) — Leadership & Ideology"}
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm text-white/85 leading-relaxed sm:text-base">
                {locale === "hi"
                  ? "यह पृष्ठ अपना दल (सोनेलाल) के संस्थापक एवं वरिष्ठ राष्ट्रीय-राज्य नेतृत्व को समर्पित है, जिनके मार्गदर्शन में श्रीमती सरोज कुरील जी 218 घाटमपुर विधानसभा क्षेत्र में जनसेवा कर रही हैं।"
                  : "This page presents the founder and senior leadership of Apna Dal (Sonelal), whose vision guides Smt. Saroj Kureel's public service in the 218 Ghatampur constituency."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NDA National & State Leadership (PM Narendra Modi & CM Yogi Adityanath) */}
      <section className="mx-auto max-w-[1240px] px-4 pt-14 pb-4 sm:px-6">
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
          {NDA_LEADERS.map((leader) => (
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
      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:py-18">
        <div className="mb-10 max-w-2xl">
          <div className="mb-2 inline-flex items-center gap-2 text-sm font-bold text-saffron-700">
            <span className="h-0.5 w-6 bg-saffron-500" aria-hidden="true" />
            <span>{locale === "hi" ? "संस्थापक एवं शीर्ष नेतृत्व" : "Founder & Senior Leadership"}</span>
          </div>
          <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">
            {locale === "hi" ? "अपना दल (सोनेलाल) के प्रमुख व्यक्तित्व" : "Key Leaders of Apna Dal (Sonelal)"}
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {PARTY_LEADERS.map((leader) => (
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

      {/* Party Flag & Ideology Section */}
      <section className="bg-surface-muted py-14 lg:py-18 border-y border-border-subtle">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">
                {locale === "hi" ? "पार्टी के मूल सिद्धांत एवं ध्वज प्रतीक" : "Core Principles & Emblem"}
              </h2>
              <p className="mt-2 text-sm text-text-secondary sm:text-base">
                {locale === "hi"
                  ? "केसरिया रंग हमारी पहचान एवं ऊर्जा का तथा नीला रंग ज्ञान, शिक्षा और प्रगति की असीम संभावनाओं का प्रतीक है। चुनाव चिह्न: कप और प्लेट।"
                  : "Saffron represents heritage and energy, while deep blue signifies knowledge, education, and limitless progress. Official election symbol: Cup and Saucer."}
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border-subtle bg-white px-4 py-2.5">
              <span className="h-5 w-5 rounded bg-saffron-500" aria-hidden="true" />
              <span className="text-xs font-semibold text-navy-900">{locale === "hi" ? "केसरिया" : "Saffron"}</span>
              <span className="h-5 w-5 rounded bg-navy-900 ml-2" aria-hidden="true" />
              <span className="text-xs font-semibold text-navy-900">{locale === "hi" ? "नीला" : "Deep Blue"}</span>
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
      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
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

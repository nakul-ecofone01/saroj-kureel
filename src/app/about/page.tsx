"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Award, User } from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { resolveSettingText, usePortalData } from "@/components/providers/PortalDataContext";
import { SITE_CONFIG } from "@/data/site";

type AboutTab = "profile" | "family";

function MemberPortrait({
  src,
  alt,
  aspectClass = "aspect-[3/4]",
}: {
  src: string;
  alt: string;
  aspectClass?: string;
}) {
  const cleanSrc = src.trim();
  const isRemote = cleanSrc.startsWith("/api/") || /^https?:\/\//i.test(cleanSrc);

  return (
    <div
      className={`relative ${aspectClass} w-full overflow-hidden rounded-lg border border-border-subtle bg-surface-muted`}
    >
      {cleanSrc ? (
        <Image
          src={cleanSrc}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 300px"
          unoptimized={isRemote}
          className="object-cover object-top"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F5F2EC] text-navy-900/50">
          <User className="h-14 w-14 stroke-[1.4]" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}

export default function AboutPage() {
  const { locale } = usePortal();
  const { settings, familyBackground: fam } = usePortalData();
  const [activeTab, setActiveTab] = useState<AboutTab>("profile");

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#family") {
        setActiveTab("family");
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const switchTab = (tab: AboutTab) => {
    setActiveTab(tab);
    const nextUrl = tab === "family" ? "#family" : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  };

  const candidateName = resolveSettingText(settings.mlaName, SITE_CONFIG.candidateName, locale);
  const constituency = resolveSettingText(settings.constituency, SITE_CONFIG.constituency, locale);
  const partyName = resolveSettingText(settings.party, SITE_CONFIG.party, locale);
  const fil = fam.fatherInLaw;
  const hub = fam.husband;

  return (
    <div className="bg-white">
      {/* Page Hero with right-aligned Family Background tab */}
      <section className="bg-navy-900 text-white py-10 lg:py-14">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#FFC58A]">
                {locale === "hi" ? "जीवनी एवं विधानसभा प्रतिनिधित्व" : "Biography & Legislative Profile"}
              </p>
              <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{candidateName}</h1>
              <p className="mt-2 text-base text-white/85">
                {SITE_CONFIG.designation[locale]} — {constituency}, {SITE_CONFIG.district[locale]}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={locale === "hi" ? "परिचय अनुभाग" : "Profile sections"}
              className="inline-flex w-full shrink-0 rounded-lg border border-white/20 bg-white/10 p-1 sm:w-auto"
            >
              <button
                type="button"
                role="tab"
                id="tab-profile"
                aria-selected={activeTab === "profile"}
                aria-controls="panel-profile"
                onClick={() => switchTab("profile")}
                className={`flex-1 rounded-md px-5 py-2.5 text-sm font-semibold transition-colors sm:flex-none whitespace-nowrap ${
                  activeTab === "profile"
                    ? "bg-white text-navy-900"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
              >
                {locale === "hi" ? "विधायक परिचय" : "MLA Profile"}
              </button>
              <button
                type="button"
                role="tab"
                id="tab-family"
                aria-selected={activeTab === "family"}
                aria-controls="panel-family"
                onClick={() => switchTab("family")}
                className={`flex-1 rounded-md px-5 py-2.5 text-sm font-semibold transition-colors sm:flex-none whitespace-nowrap ${
                  activeTab === "family"
                    ? "bg-saffron-700 text-white"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
              >
                {locale === "hi" ? fam.headingHi : fam.headingEn}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Tab 1: MLA Profile */}
      {activeTab === "profile" ? (
        <section
          id="panel-profile"
          role="tabpanel"
          aria-labelledby="tab-profile"
          className="w-full px-4 py-10 sm:px-8 lg:px-12 lg:py-12"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 space-y-6">
              <div className="portal-card overflow-hidden">
                <div className="relative aspect-square w-full bg-saffron-50 p-4">
                  <Image
                    src="/images/candidate/saroj-badge.webp"
                    alt={candidateName}
                    fill
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-contain"
                  />
                </div>
                <div className="p-5 space-y-2 text-sm">
                  <div className="flex justify-between gap-2 border-b border-border-subtle pb-2">
                    <span className="text-text-secondary">{locale === "hi" ? "पद" : "Role"}</span>
                    <span className="font-semibold text-navy-900">{SITE_CONFIG.designation[locale]}</span>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-border-subtle pb-2">
                    <span className="text-text-secondary">{locale === "hi" ? "विधानसभा" : "Constituency"}</span>
                    <span className="font-semibold text-navy-900">{constituency}</span>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-border-subtle pb-2">
                    <span className="text-text-secondary">{locale === "hi" ? "दल" : "Party"}</span>
                    <span className="font-semibold text-navy-900">{partyName}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-text-secondary">{locale === "hi" ? "लोकसभा क्षेत्र" : "Lok Sabha"}</span>
                    <span className="font-semibold text-navy-900">{SITE_CONFIG.lokSabha[locale]}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-navy-900">
                  {locale === "hi" ? "सार्वजनिक जीवन एवं संकल्प" : "Public Life & Commitment"}
                </h2>
                <p className="mt-4 text-base text-text-primary leading-relaxed">
                  {locale === "hi"
                    ? "श्रीमती सरोज कुरील उत्तर प्रदेश की 18वीं विधानसभा में 218 घाटमपुर (अनुसूचित जाति), कानपुर नगर विधानसभा क्षेत्र की निर्वाचित विधायक हैं। वे एक दशक से अधिक समय से घाटमपुर क्षेत्र की जनता के सुख-दुःख और लोकतांत्रिक प्रतिनिधित्व से सक्रिय रूप से जुड़ी हुई हैं।"
                    : "Smt. Saroj Kureel is the elected Member of the 18th Uttar Pradesh Legislative Assembly representing the 218 Ghatampur (SC) constituency in Kanpur Nagar district. She has remained actively engaged in public representation across Ghatampur for over a decade."}
                </p>
                <p className="mt-3 text-base text-text-secondary leading-relaxed">
                  {locale === "hi"
                    ? "अपना दल (एस) के सिद्धांतों — सामाजिक न्याय, समता और किसान-कल्याण — के अनुरूप वे सड़क, पेयजल, शिक्षा, स्वास्थ्य एवं सरकारी जनकल्याण योजनाओं को पात्र परिवारों तक पहुँचाने के लिए कार्य कर रही हैं।"
                    : "Aligned with Apna Dal (S)'s core principles of social justice, equality, and rural welfare, she focuses on road connectivity, drinking water, education, healthcare outreach, and effective delivery of public schemes."}
                </p>
              </div>

              {/* Vidhan Sabha Photo */}
              <div className="grid gap-6 rounded-xl border border-border-subtle bg-surface-muted p-5 sm:grid-cols-2 sm:items-center">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/images/candidate/saroj-vidhan-sabha.webp"
                    alt={locale === "hi" ? "उत्तर प्रदेश विधानसभा सत्र में" : "Inside UP Legislative Assembly"}
                    fill
                    sizes="(max-width: 640px) 100vw, 320px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-navy-900">
                    {locale === "hi" ? "विधानसभा में सक्रिय भूमिका" : "Active Role in the Assembly"}
                  </h3>
                  <ul className="space-y-2 text-sm text-text-secondary">
                    {(locale === "hi"
                      ? [
                          "18वीं उत्तर प्रदेश विधानसभा में 218 घाटमपुर का प्रतिनिधित्व",
                          "ई-विधान डिजिटल प्रणाली के माध्यम से सदन कार्यवाही में सहभागिता",
                          "क्षेत्रीय जनसमस्याओं व विकास प्रस्तावों हेतु विभागीय समन्वय",
                        ]
                      : [
                          "Represents 218 Ghatampur in the 18th UP Legislative Assembly",
                          "Participates in proceedings through the e-Vidhan digital desk",
                          "Coordinates with state departments on constituent petitions",
                        ]
                    ).map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-saffron-700" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Electoral Timeline */}
          <div className="mt-10 border-t border-border-subtle pt-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-saffron-700" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-navy-900">
                  {locale === "hi" ? "निर्वाचन यात्रा (सार्वजनिक रिकॉर्ड)" : "Electoral Journey (Public Record)"}
                </h2>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/connect?tab=grievance"
                  className="inline-flex items-center gap-2 rounded-lg bg-saffron-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-900 transition-colors"
                >
                  <span>{locale === "hi" ? "जनसमस्या दर्ज करें" : "Submit Grievance"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/party-leadership#constitution"
                  className="inline-flex items-center gap-2 rounded-lg border border-navy-900/25 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-surface-muted transition-colors"
                >
                  {locale === "hi" ? "अपना दल (एस) नेतृत्व एवं संविधान देखें" : "View Apna Dal (S) Leadership & Constitution"}
                </Link>
              </div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {SITE_CONFIG.electoralHistory.map((item) => (
                <div
                  key={item.year}
                  className="flex flex-col justify-between gap-3 rounded-lg border border-border-subtle border-t-4 border-t-saffron-500 bg-white p-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded bg-navy-900 px-2.5 py-0.5 text-xs font-bold text-white tabular-nums">
                        {item.year}
                      </span>
                      <span className="rounded-full bg-saffron-50 px-3 py-1 text-xs font-semibold text-saffron-700">
                        {item.party[locale]}
                      </span>
                    </div>
                    <div className="mt-3 text-sm font-bold text-navy-900">
                      {item.result[locale]}
                    </div>
                    <p className="mt-1.5 text-sm text-text-secondary">
                      {item.detail[locale]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        /* Tab 2: Family Background (पारिवारिक पृष्ठभूमि:) */
        <section
          id="panel-family"
          role="tabpanel"
          aria-labelledby="tab-family"
          className="w-full px-4 py-10 sm:px-8 lg:px-12 lg:py-12"
        >
          <div className="border-b-2 border-navy-900 pb-4">
            <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">
              {locale === "hi" ? `${fam.headingHi}:` : `${fam.headingEn}:`}
            </h2>
            <p className="mt-2 max-w-4xl text-sm text-text-secondary leading-relaxed sm:text-base">
              {locale === "hi" ? fam.introHi : fam.introEn}
            </p>
          </div>

          {/* Entry 1: Daughter-in-law — Late Jwala Prasad Kureel */}
          <article className="mt-8 grid gap-8 border-b border-border-subtle pb-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-3 space-y-3">
              <div className="max-w-[260px]">
                <MemberPortrait
                  src={fil.photoUrl}
                  alt={locale === "hi" ? fil.nameHi : fil.nameEn}
                  aspectClass="aspect-[3/4]"
                />
              </div>
              <div className="text-sm leading-snug">
                <p className="font-semibold text-saffron-700">
                  {locale === "hi" ? fil.relationHi : fil.relationEn}
                </p>
                <p className="font-bold text-navy-900">
                  {locale === "hi" ? fil.nameHi : fil.nameEn}
                </p>
              </div>
            </div>

            <div className="lg:col-span-9 space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-navy-900">
                  {locale === "hi"
                    ? `${fil.relationHi} — ${fil.nameHi}`
                    : `${fil.relationEn} ${fil.nameEn}`}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-saffron-700 sm:text-base">
                  {locale === "hi" ? fil.subtitleHi : fil.subtitleEn}
                </p>
                <p className="mt-2 text-xs text-text-secondary tabular-nums sm:text-sm">
                  {locale === "hi" ? fil.metaLineHi : fil.metaLineEn}
                </p>
                <p className="mt-4 max-w-4xl text-base text-text-primary leading-relaxed">
                  {locale === "hi" ? fil.summaryHi : fil.summaryEn}
                </p>
              </div>

              {/* Parliamentary & Legislative Record Table */}
              <div>
                <h4 className="mb-3 text-base font-bold text-navy-900 sm:text-lg">
                  {locale === "hi"
                    ? "संसदीय एवं विधायी कार्यकाल"
                    : "Parliamentary & Legislative Terms"}
                </h4>
                <div className="overflow-x-auto rounded-lg border border-border-subtle">
                  <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="bg-navy-900 text-white">
                        <th className="px-4 py-3 font-semibold">
                          {locale === "hi" ? "संवैधानिक सदन / क्षेत्र" : "House / Constituency"}
                        </th>
                        <th className="px-4 py-3 font-semibold whitespace-nowrap">
                          {locale === "hi" ? "अवधि" : "Term"}
                        </th>
                        <th className="px-4 py-3 font-semibold">
                          {locale === "hi" ? "संदर्भ एवं टिप्पणी" : "Context & Record"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {fil.terms.map((row, idx) => (
                        <tr
                          key={`${row.period}-${idx}`}
                          className={`border-t border-border-subtle ${
                            idx % 2 === 1 ? "bg-surface-muted" : "bg-white"
                          }`}
                        >
                          <td className="px-4 py-3 font-semibold text-navy-900">
                            {locale === "hi" ? row.houseHi : row.houseEn}
                          </td>
                          <td className="px-4 py-3 font-semibold text-saffron-700 tabular-nums whitespace-nowrap">
                            {row.period}
                          </td>
                          <td className="px-4 py-3 text-text-secondary">
                            {locale === "hi" ? row.noteHi : row.noteEn}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Three-column archival life breakdown (clean hairlines, no card soup) */}
              <div className="grid gap-6 border-t border-border-subtle pt-6 md:grid-cols-3">
                <div>
                  <h4 className="text-sm font-bold text-navy-900 sm:text-base">
                    {locale === "hi" ? fil.teachingTitleHi : fil.teachingTitleEn}
                  </h4>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                    {locale === "hi" ? fil.teachingBodyHi : fil.teachingBodyEn}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-navy-900 sm:text-base">
                    {locale === "hi" ? fil.positionsTitleHi : fil.positionsTitleEn}
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-text-secondary leading-relaxed">
                    {(locale === "hi" ? fil.positionsHi : fil.positionsEn).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron-700" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-navy-900 sm:text-base">
                    {locale === "hi" ? fil.legacyTitleHi : fil.legacyTitleEn}
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-text-secondary leading-relaxed">
                    {(locale === "hi" ? fil.legacyHi : fil.legacyEn).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-900" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>

          {/* Entry 2: Wife — Retd. Er. Satya Prakash Kureel */}
          <article className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-3 space-y-3">
              <div className="max-w-[260px]">
                <MemberPortrait
                  src={hub.photoUrl}
                  alt={locale === "hi" ? hub.nameHi : hub.nameEn}
                  aspectClass="aspect-[3/4]"
                />
              </div>
              <div className="text-sm leading-snug">
                <p className="font-semibold text-saffron-700">
                  {locale === "hi" ? hub.relationHi : hub.relationEn}
                </p>
                <p className="font-bold text-navy-900">
                  {locale === "hi" ? hub.nameHi : hub.nameEn}
                </p>
              </div>
            </div>

            <div className="lg:col-span-9 space-y-4">
              <div>
                <h3 className="text-2xl font-bold text-navy-900">
                  {locale === "hi"
                    ? `${hub.relationHi} — ${hub.nameHi}`
                    : `${hub.relationEn} ${hub.nameEn}`}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-saffron-700 sm:text-base">
                  {locale === "hi" ? hub.subtitleHi : hub.subtitleEn}
                </p>
                <p className="mt-4 max-w-4xl text-base text-text-primary leading-relaxed">
                  {locale === "hi" ? hub.summaryHi : hub.summaryEn}
                </p>
              </div>

              <ul className="space-y-2 border-t border-border-subtle pt-4 text-sm text-text-secondary sm:text-base">
                {(locale === "hi" ? hub.highlightsHi : hub.highlightsEn).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-saffron-700" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </section>
      )}
    </div>
  );
}

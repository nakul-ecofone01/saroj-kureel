"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Award } from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { resolveSettingText, usePortalData } from "@/components/providers/PortalDataContext";
import { SITE_CONFIG } from "@/data/site";

export default function AboutPage() {
  const { locale } = usePortal();
  const { settings } = usePortalData();
  const candidateName = resolveSettingText(settings.mlaName, SITE_CONFIG.candidateName, locale);
  const constituency = resolveSettingText(settings.constituency, SITE_CONFIG.constituency, locale);
  const partyName = resolveSettingText(settings.party, SITE_CONFIG.party, locale);

  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="bg-navy-900 text-white py-12 lg:py-16">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <p className="text-sm font-semibold text-[#FFC58A]">
            {locale === "hi" ? "जीवनी एवं विधानसभा प्रतिनिधित्व" : "Biography & Legislative Profile"}
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            {candidateName}
          </h1>
          <p className="mt-2 text-base text-white/85">
            {SITE_CONFIG.designation[locale]} — {constituency}, {SITE_CONFIG.district[locale]}
          </p>
        </div>
      </section>

      {/* Main Profile Split */}
      <section className="w-full px-4 py-10 sm:px-8 lg:px-12 lg:py-12">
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
    </div>
  );
}

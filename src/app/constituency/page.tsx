"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Users,
  Landmark,
  ArrowRight,
  Building2,
  Zap,
  Train,
  Award,
  Vote,
} from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { usePortalData } from "@/components/providers/PortalDataContext";
import { SITE_CONFIG } from "@/data/site";

const ADMINISTRATIVE_UNITS = [
  {
    id: "ghatampur-np",
    title: { hi: "घाटमपुर नगर पालिका परिषद", en: "Ghatampur Nagar Palika Parishad" },
    meta: {
      hi: "25 नगरीय वार्ड • जनसंख्या 40,623 (जनगणना 2011) • साक्षरता 75.51%",
      en: "25 Municipal Wards • 40,623 pop. (2011 Census) • 75.51% literacy",
    },
  },
  {
    id: "ghatampur-block",
    title: { hi: "घाटमपुर विकासखंड", en: "Ghatampur Development Block" },
    meta: {
      hi: "तहसील मुख्यालय एवं प्रमुख कृषि-ग्रामीण पंचायत क्लस्टर",
      en: "Tehsil headquarters & core rural gram panchayat cluster",
    },
  },
  {
    id: "bhitargaon-block",
    title: { hi: "भीतरगाँव विकासखंड", en: "Bhitargaon Development Block" },
    meta: {
      hi: "ऐतिहासिक गुप्तकालीन ईंट मंदिर क्षेत्र एवं कृषि पट्टी",
      en: "5th–6th century Gupta brick temple heritage & agrarian belt",
    },
  },
  {
    id: "patara-circle",
    title: { hi: "पतारा ब्लॉक / राजस्व क्षेत्र", en: "Patara Block & Revenue Circle" },
    meta: {
      hi: "कानपुर–बांदा रेल मार्ग एवं ग्रामीण संपर्क बाजार केंद्र",
      en: "Kanpur–Banda rail corridor & rural agricultural market hub",
    },
  },
  {
    id: "rewna-circle",
    title: { hi: "रेवना राजस्व क्षेत्र", en: "Rewna Revenue Circle" },
    meta: {
      hi: "पीएचसी एवं ग्रामीण स्वास्थ्य-सिंचाई समन्वय क्षेत्र",
      en: "PHC catchment & rural irrigation / feeder coordination zone",
    },
  },
  {
    id: "baripal-circle",
    title: { hi: "बारीपाल राजस्व क्षेत्र", en: "Baripal Revenue Circle" },
    meta: {
      hi: "सड़क संपर्क, नहर टेल सिंचाई व पशुधन-कृषि क्षेत्र",
      en: "Rural link roads, canal tail irrigation & farming cluster",
    },
  },
];

export default function ConstituencyPage() {
  const { locale } = usePortal();
  const { settings } = usePortalData();

  const snapshotFacts = [
    {
      icon: Building2,
      val: "218 (SC)",
      label: locale === "hi" ? "विधानसभा संख्या एवं श्रेणी" : "Assembly No. & Category",
    },
    {
      icon: Users,
      val: settings.electorsCount || "3,24,443",
      label: locale === "hi" ? "कुल पंजीकृत मतदाता (ECI 2022)" : "Registered Electors (ECI 2022)",
    },
    {
      icon: Vote,
      val: settings.turnoutPercent || "60.89%",
      label:
        locale === "hi"
          ? "2022 मतदान प्रतिशत (1,96,466 मत)"
          : "2022 Turnout (1,96,466 polled)",
    },
    {
      icon: Landmark,
      val: locale === "hi" ? "अकबरपुर" : "Akbarpur",
      label: locale === "hi" ? "लोकसभा संसदीय क्षेत्र" : "Lok Sabha Segment",
    },
  ];

  return (
    <div className="bg-white">
      <section className="bg-navy-900 text-white py-10 lg:py-12">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#FFC58A]">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{SITE_CONFIG.district[locale]}</span>
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            {SITE_CONFIG.constituency[locale]}
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-white/85 sm:text-base">
            {locale === "hi"
              ? "अकबरपुर लोकसभा क्षेत्र के अंतर्गत स्थित 218 घाटमपुर (अनुसूचित जाति) विधानसभा क्षेत्र नगरीय वार्डों, प्रमुख कृषि विकासखंडों, NUPPL ऊर्जा परियोजना एवं प्राचीन सांस्कृतिक धरोहरों का संगम है।"
              : "Part of Akbarpur Lok Sabha constituency, 218 Ghatampur (SC) brings together a 25-ward municipal hub, major agrarian blocks, the 1,980 MW NUPPL power corridor, and ancient heritage landmarks."}
          </p>
        </div>
      </section>

      <section className="w-full px-4 py-10 sm:px-8 lg:px-12 space-y-10">
        {/* Unified 4-Column Constituency Fact Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-lg border border-border-subtle bg-white">
          {snapshotFacts.map((fact, idx) => (
            <div
              key={fact.val}
              className={`p-5 border-border-subtle ${
                idx >= 2 ? "border-t lg:border-t-0" : ""
              } ${idx % 2 === 1 ? "border-l" : ""} ${
                idx > 0 ? "lg:border-l" : ""
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-saffron-700">
                <fact.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{fact.label}</span>
              </div>
              <div className="mt-2 text-2xl font-bold text-navy-900 tabular-nums sm:text-3xl">
                {fact.val}
              </div>
            </div>
          ))}
        </div>

        {/* Administrative Directory & Maa Kushmanda Devi Heritage */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7 flex flex-col">
            <h2 className="text-2xl font-bold text-navy-900">
              {locale === "hi"
                ? "नगर निकाय, विकासखंड एवं राजस्व क्षेत्र"
                : "Municipal Body, Blocks & Revenue Circles"}
            </h2>
            <p className="mt-1.5 text-sm text-text-secondary sm:text-base">
              {locale === "hi"
                ? "घाटमपुर तहसील के अंतर्गत आने वाले प्रमुख प्रशासनिक एवं जनसंपर्क क्षेत्र।"
                : "Key administrative units and community clusters across Ghatampur tehsil."}
            </p>

            <div className="mt-5 flex-1 grid overflow-hidden rounded-lg border border-border-subtle bg-white sm:grid-cols-2">
              {ADMINISTRATIVE_UNITS.map((unit, idx) => (
                <div
                  key={unit.id}
                  className={`flex flex-col justify-center p-4 sm:p-5 border-border-subtle ${
                    idx > 0 ? "border-t" : ""
                  } ${idx === 1 ? "sm:border-t-0" : ""} ${
                    idx % 2 === 1 ? "sm:border-l" : ""
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-saffron-700" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-navy-900">{unit.title[locale]}</h3>
                  </div>
                  <p className="mt-1 pl-6 text-xs text-text-secondary leading-relaxed">
                    {unit.meta[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col overflow-hidden rounded-lg border border-border-subtle bg-white">
            <div className="relative aspect-[16/9] w-full bg-surface-muted">
              <Image
                src={settings.constituencyPhotoUrl || "/images/gallery/with-cm-yogi.webp"}
                alt={
                  locale === "hi"
                    ? "घाटमपुर सांस्कृतिक धरोहर भेंट"
                    : "Presenting Ghatampur heritage memento"
                }
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                unoptimized={(settings.constituencyPhotoUrl || "").startsWith("/api/") || /^https?:\/\//i.test(settings.constituencyPhotoUrl || "")}
                className="object-cover object-top"
              />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-navy-900">
                {locale === "hi"
                  ? "सांस्कृतिक आस्था: माँ कूष्मांडा देवी मंदिर"
                  : "Cultural Centre: Maa Kushmanda Devi Mandir"}
              </h3>
              <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">
                {locale === "hi"
                  ? "घाटमपुर नगर स्थित प्राचीन श्री कूष्मांडा देवी (कुड़ाहा देवी) मंदिर नवदुर्गा उपासना एवं क्षेत्र की आस्था का प्रमुख केंद्र है, जहाँ नवरात्रि में हजारों श्रद्धालु दर्शन हेतु पधारते हैं।"
                  : "Located in Ghatampur town, the ancient Shri Kushmanda Devi (Kudaha Devi) Temple is a major Navdurga pilgrimage site drawing thousands of devotees across Kanpur Nagar and Bundelkhand during Navaratri."}
              </p>
              <Link
                href="/connect?tab=grievance"
                className="mt-4 inline-flex items-center gap-2 rounded-md bg-saffron-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-navy-900 transition-colors"
              >
                <span>
                  {locale === "hi" ? "अपने क्षेत्र की समस्या बताएं" : "Report a Local Issue"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Verified Infrastructure, Heritage & 2022 Mandate Ledger */}
        <div className="grid overflow-hidden rounded-lg border border-border-subtle bg-white lg:grid-cols-3">
          {/* Col 1: Infrastructure */}
          <div className="p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-saffron-700">
              <Zap className="h-4 w-4" aria-hidden="true" />
              <span>
                {locale === "hi" ? "ऊर्जा, रेल एवं राजमार्ग" : "Power, Rail & Highways"}
              </span>
            </div>
            <h3 className="mt-2 text-lg font-bold text-navy-900">
              {locale === "hi"
                ? "प्रमुख अवसंरचना एवं संपर्क"
                : "Key Infrastructure & Connectivity"}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-text-secondary">
              <li className="flex items-start gap-2">
                <Zap className="mt-0.5 h-4 w-4 shrink-0 text-navy-900" aria-hidden="true" />
                <span>
                  <strong className="text-navy-900">NUPPL (1,980 MW):</strong>{" "}
                  {locale === "hi"
                    ? "NLC इंडिया व UPRVUNL की 3 × 660 मेगावाट सुपर-क्रिटिकल तापीय विद्युत परियोजना।"
                    : "3 × 660 MW super-critical thermal power station (NLC India & UPRVUNL joint venture)."}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Train className="mt-0.5 h-4 w-4 shrink-0 text-navy-900" aria-hidden="true" />
                <span>
                  <strong className="text-navy-900">
                    {locale === "hi" ? "घाटमपुर रेलवे स्टेशन (GTM):" : "Ghatampur Station (GTM):"}
                  </strong>{" "}
                  {locale === "hi"
                    ? "उत्तर मध्य रेलवे (झांसी मंडल) के अंतर्गत कानपुर सेंट्रल, बांदा, चित्रकूट व लखनऊ से ब्रॉड-गेज रेल संपर्क।"
                    : "North Central Railway (Jhansi Division) connecting Kanpur Central, Banda, Chitrakoot & Lucknow."}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-navy-900" aria-hidden="true" />
                <span>
                  <strong className="text-navy-900">NH-34:</strong>{" "}
                  {locale === "hi"
                    ? "कानपुर नगर–घाटमपुर–हमीरपुर प्रमुख राष्ट्रीय राजमार्ग कॉरिडोर।"
                    : "Arterial highway corridor linking Kanpur Nagar, Ghatampur, and Bundelkhand."}
                </span>
              </li>
            </ul>
          </div>

          {/* Col 2: Heritage & Urban Profile */}
          <div className="border-t border-border-subtle p-5 sm:p-6 lg:border-l lg:border-t-0">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-saffron-700">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>
                {locale === "hi" ? "ऐतिहासिक धरोहर एवं नगरीय तथ्य" : "Heritage & Urban Profile"}
              </span>
            </div>
            <h3 className="mt-2 text-lg font-bold text-navy-900">
              {locale === "hi" ? "भीतरगाँव मंदिर एवं नगर आंकड़े" : "Bhitargaon & Urban Metrics"}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-text-secondary">
              <li>
                <strong className="text-navy-900">
                  {locale === "hi" ? "भीतरगाँव गुप्तकालीन मंदिर:" : "Bhitargaon Gupta Temple:"}
                </strong>{" "}
                {locale === "hi"
                  ? "5वीं–6ठी शताब्दी का भारत के प्राचीनतम शेष टेराकोटा-अलंकरण वाले ईंट शिखर मंदिरों में से एक।"
                  : "5th–6th century terracotta-panelled brick temple, among the oldest surviving brick shikharas in India."}
              </li>
              <li>
                <strong className="text-navy-900">
                  {locale === "hi" ? "नगर पालिका जनसांख्यिकी:" : "Municipal Demographics:"}
                </strong>{" "}
                {locale === "hi"
                  ? "2011 जनगणना के अनुसार 40,623 जनसंख्या (75.51% साक्षरता — पुरुष 80.03%, महिला 70.49%, लिंगानुपात 904)।"
                  : "2011 Census: 40,623 residents across 25 wards (75.51% literacy — 80.03% male, 70.49% female; sex ratio 904)."}
              </li>
            </ul>
          </div>

          {/* Col 3: 2022 Assembly Mandate */}
          <div className="border-t border-border-subtle bg-surface-muted/50 p-5 sm:p-6 lg:border-l lg:border-t-0 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-saffron-700">
                <Vote className="h-4 w-4" aria-hidden="true" />
                <span>
                  {locale === "hi" ? "2022 विधानसभा जनादेश (ECI)" : "2022 Assembly Mandate (ECI)"}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-bold text-navy-900">
                {locale === "hi" ? "श्रीमती सरोज कुरील — विधायक" : "Smt. Saroj Kureel — MLA"}
              </h3>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between gap-2 border-b border-border-subtle pb-1.5">
                  <dt className="text-text-secondary">
                    {locale === "hi" ? "प्राप्त मत" : "Votes Secured"}
                  </dt>
                  <dd className="font-bold text-navy-900 tabular-nums">{settings.votesSecured || "81,727 (41.60%)"}</dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-border-subtle pb-1.5">
                  <dt className="text-text-secondary">
                    {locale === "hi" ? "विजय अंतर" : "Victory Margin"}
                  </dt>
                  <dd className="font-bold text-saffron-700 tabular-nums">{settings.victoryMargin || "14,474 (~7.37%)"}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-text-secondary">
                    {locale === "hi" ? "कुल मतदाता / मतदान" : "Electors / Polled"}
                  </dt>
                  <dd className="font-semibold text-navy-900 tabular-nums">3,24,443 / 1,96,466</dd>
                </div>
              </dl>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                href="/works"
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-saffron-700 transition-colors"
              >
                <span>{locale === "hi" ? "विकास प्राथमिकताएं" : "Works & Priorities"}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-md border border-navy-900/25 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-saffron-50 transition-colors"
              >
                <span>{locale === "hi" ? "कार्यालय संपर्क" : "Office Contact"}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

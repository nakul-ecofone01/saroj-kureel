"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Users, Landmark, ArrowRight, Building2 } from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { GHATAMPUR_BLOCKS, SITE_CONFIG } from "@/data/site";

export default function ConstituencyPage() {
  const { locale } = usePortal();

  return (
    <div className="bg-white">
      <section className="bg-navy-900 text-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FFC58A]">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span>{SITE_CONFIG.district[locale]}</span>
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            {SITE_CONFIG.constituency[locale]}
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm text-white/85 sm:text-base">
            {locale === "hi"
              ? "अकबरपुर लोकसभा क्षेत्र के अंतर्गत स्थित घाटमपुर विधानसभा क्षेत्र अनुसूचित जाति (SC) के लिए आरक्षित महत्वपूर्ण ग्रामीण एवं अर्ध-नगरीय क्षेत्र है।"
              : "A Scheduled Caste (SC) reserved legislative assembly segment of the Akbarpur Lok Sabha constituency in Kanpur Nagar, Uttar Pradesh."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 space-y-14">
        {/* Snapshot Stats */}
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            {
              icon: Building2,
              label: locale === "hi" ? "विधानसभा संख्या एवं श्रेणी" : "Assembly No. & Category",
              val: "218 (SC)",
            },
            {
              icon: Users,
              label: locale === "hi" ? "अनुमानित मतदाता संख्या" : "Approx. Electors",
              val: "~3.1 – 3.25 Lakh",
            },
            {
              icon: Landmark,
              label: locale === "hi" ? "लोकसभा क्षेत्र" : "Lok Sabha Segment",
              val: locale === "hi" ? "अकबरपुर" : "Akbarpur",
            },
          ].map((s) => (
            <div key={s.val} className="portal-card p-6 border-t-4 border-t-saffron-500">
              <s.icon className="h-5 w-5 text-saffron-700" aria-hidden="true" />
              <div className="mt-3 text-2xl font-bold text-navy-900 tabular-nums">{s.val}</div>
              <div className="mt-1 text-sm text-text-secondary">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Administrative Blocks & Circles */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold text-navy-900">
              {locale === "hi" ? "प्रमुख नगर निकाय, ब्लॉक एवं क्षेत्र" : "Major Towns, Blocks & Revenue Circles"}
            </h2>
            <p className="mt-2 text-sm text-text-secondary sm:text-base">
              {locale === "hi"
                ? "घाटमपुर विधानसभा क्षेत्र में नगर पालिका परिषद घाटमपुर के साथ ग्रामीण कृषि प्रधान ब्लॉक एवं प्रमुख राजस्व क्षेत्र सम्मिलित हैं।"
                : "The constituency encompasses Ghatampur Nagar Palika Parishad alongside major agrarian community development blocks and circles."}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {GHATAMPUR_BLOCKS.filter((b) => b.id !== "other").map((block) => (
                <div
                  key={block.id}
                  className="flex items-center gap-3 rounded-xl border border-border-subtle bg-surface-muted px-4 py-3.5"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-saffron-700" aria-hidden="true" />
                  <span className="text-sm font-semibold text-navy-900">{block[locale]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Heritage Card */}
          <div className="lg:col-span-5 portal-card overflow-hidden">
            <div className="relative aspect-[3/2] w-full bg-surface-muted">
              <Image
                src="/images/gallery/with-cm-yogi.webp"
                alt={locale === "hi" ? "घाटमपुर सांस्कृतिक धरोहर भेंट" : "Presenting Ghatampur heritage memento"}
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover object-top"
              />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-bold text-navy-900">
                {locale === "hi" ? "सांस्कृतिक आस्था: माँ कूष्मांडा देवी मंदिर" : "Cultural Heritage: Maa Kushmanda Devi Mandir"}
              </h3>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                {locale === "hi"
                  ? "घाटमपुर नगर में स्थित प्राचीन श्री कूष्मांडा देवी (कुड़ाहा देवी) मंदिर संपूर्ण कानपुर नगर एवं आसपास के जनपदों की आस्था का प्रमुख केंद्र है। नवरात्रि के अवसर पर यहाँ विशाल मेला एवं श्रद्धालुओं का संगम होता है।"
                  : "Located in Ghatampur town, the ancient Shri Kushmanda Devi (Kudaha Devi) Temple is a deeply revered pilgrimage site drawing thousands of devotees from Kanpur Nagar and neighboring districts, especially during Navaratri."}
              </p>
              <Link
                href="/connect?tab=grievance"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-saffron-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-900 transition-colors"
              >
                <span>{locale === "hi" ? "अपने क्षेत्र की समस्या बताएं" : "Report a Local Issue"}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { Route, Droplets, BookOpen, Wheat, Heart, Landmark, ArrowRight, FileCheck2 } from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { WORK_FOCUS_AREAS } from "@/data/news";

const ICON_MAP = {
  road: Route,
  droplets: Droplets,
  book: BookOpen,
  wheat: Wheat,
  heart: Heart,
  landmark: Landmark,
};

export default function WorksPage() {
  const { locale } = usePortal();

  return (
    <div className="bg-white">
      <section className="bg-navy-900 text-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <p className="text-sm font-semibold text-[#FFC58A]">
            {locale === "hi" ? "विकास कार्य एवं प्राथमिकताएं" : "Development Works & Priorities"}
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            {locale === "hi" ? "218 घाटमपुर हेतु कार्य-प्राथमिकताएं" : "Priority Focus Areas for 218 Ghatampur"}
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm text-white/85 sm:text-base">
            {locale === "hi"
              ? "ग्रामीण सड़कों, स्वच्छ पेयजल, शिक्षा, किसान हित, स्वास्थ्य सेवाओं एवं जनकल्याण योजनाओं के प्रभावी क्रियान्वयन पर सतत ध्यान।"
              : "Focused coordination across rural roads, drinking water, education, farmer support, healthcare, and public welfare access."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WORK_FOCUS_AREAS.map((area) => {
            const Icon = ICON_MAP[area.icon];
            return (
              <div key={area.id} className="portal-card p-6 border-t-4 border-t-navy-900">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-saffron-50 text-saffron-700">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-navy-900">{area.title[locale]}</h2>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                  {area.description[locale]}
                </p>
              </div>
            );
          })}
        </div>

        {/* Verified Ledger Notice */}
        <div className="mt-12 rounded-2xl border border-saffron-100 bg-saffron-50 p-6 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-saffron-700 border border-saffron-100">
              <FileCheck2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-navy-900">
                {locale === "hi"
                  ? "सत्यापित विकास कार्य एवं विधानसभा प्रश्न संग्रह"
                  : "Verified Works & Assembly Questions Archive"}
              </h2>
              <p className="mt-1 text-sm text-text-secondary">
                {locale === "hi"
                  ? "विधायक निधि के स्वीकृत/पूर्ण कार्यों की ब्लॉक-वार सूची एवं विधानसभा में पूछे गए प्रश्नों के PDF दस्तावेज़ कार्यालय से प्राप्त होते ही यहाँ जोड़े जाएंगे।"
                  : "Block-wise records of completed MLA-fund projects and official UP Vidhan Sabha question PDFs can be published here once supplied by the MLA office."}
              </p>
            </div>
          </div>
          <Link
            href="/connect?tab=grievance"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-saffron-700 transition-colors"
          >
            <span>{locale === "hi" ? "विकास सुझाव भेजें" : "Send a Suggestion"}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

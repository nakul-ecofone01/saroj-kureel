"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { usePortalData } from "@/components/providers/PortalDataContext";

export default function NewsPage() {
  const { locale } = usePortal();
  const { news } = usePortalData();

  return (
    <div className="bg-white">
      <section className="bg-navy-900 text-white py-12 lg:py-16">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <p className="text-sm font-semibold text-[#FFC58A]">
            {locale === "hi" ? "मीडिया संसाधन" : "Media Resources"}
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            {locale === "hi" ? "समाचार एवं प्रेस विज्ञप्तियाँ" : "News & Press Releases"}
          </h1>
          <p className="mt-2 text-sm text-white/85 sm:text-base">
            {locale === "hi"
              ? "घाटमपुर विधानसभा क्षेत्र के प्रमुख कार्यक्रमों, बैठकों और आधिकारिक वक्तव्यों का संग्रह।"
              : "Official updates, constituency meetings, and public announcements."}
          </p>
        </div>
      </section>

      <section className="w-full px-4 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-6 md:grid-cols-3">
          {news.map((article) => (
            <article key={article.slug} className="portal-card overflow-hidden flex flex-col">
              <div className="relative aspect-[16/10] w-full bg-surface-muted">
                <Image
                  src={article.image}
                  alt={article.imageAlt[locale]}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover object-top"
                  unoptimized={article.image.startsWith("/api/") || /^https?:\/\//i.test(article.image)}
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  <span className="rounded bg-saffron-50 px-2 py-0.5 text-saffron-700">
                    {article.category[locale]}
                  </span>
                  <time className="text-text-secondary tabular-nums">{article.date}</time>
                </div>
                <h2 className="mt-3 text-base font-bold text-navy-900 leading-snug">
                  {article.title[locale]}
                </h2>
                <p className="mt-2 flex-1 text-sm text-text-secondary leading-relaxed">
                  {article.excerpt[locale]}
                </p>
                <Link
                  href={`/news/${article.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-saffron-700 hover:text-navy-900"
                >
                  <span>{locale === "hi" ? "पूरा पढ़ें" : "Read full release"}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import type { NewsItem } from "@/data/news";

export function NewsArticleClient({ article }: { article: NewsItem }) {
  const { locale } = usePortal();

  return (
    <article className="bg-white">
      <div className="bg-navy-900 text-white py-10 lg:py-14">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFC58A] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === "hi" ? "सभी समाचारों पर लौटें" : "Back to all news"}</span>
          </Link>
          <div className="mt-4 flex items-center gap-3 text-xs font-semibold">
            <span className="rounded bg-saffron-500 px-2.5 py-0.5 text-navy-950">
              {article.category[locale]}
            </span>
            <time className="text-white/80 tabular-nums">{article.date}</time>
          </div>
          <h1 className="mt-3 text-2xl font-bold leading-snug sm:text-3xl">
            {article.title[locale]}
          </h1>
        </div>
      </div>

      <div className="w-full px-4 py-10 sm:px-8 lg:px-12">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border-subtle bg-surface-muted shadow-sm">
          <Image
            src={article.image}
            alt={article.imageAlt[locale]}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover object-top"
            unoptimized={article.image.startsWith("/api/") || /^https?:\/\//i.test(article.image)}
            priority
          />
        </div>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-text-primary">
          {article.content[locale].map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="mt-10 border-t border-border-subtle pt-6">
          <Link
            href="/connect?tab=grievance"
            className="inline-flex items-center rounded-lg bg-saffron-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-900 transition-colors"
          >
            {locale === "hi" ? "जनसमस्या / सुझाव दर्ज करें" : "Submit Grievance or Suggestion"}
          </Link>
        </div>
      </div>
    </article>
  );
}

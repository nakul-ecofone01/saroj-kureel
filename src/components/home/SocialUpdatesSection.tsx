"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { NEWS_ITEMS } from "@/data/news";
import { SITE_CONFIG } from "@/data/site";

export function SocialUpdatesSection() {
  const { locale } = usePortal();
  const fbPluginUrl =
    "https://www.facebook.com/plugins/page.php" +
    `?href=${encodeURIComponent(SITE_CONFIG.socials.facebook)}` +
    "&tabs=timeline&width=380&height=460&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true";

  const curatorScript = SITE_CONFIG.socials.curatorFeedScript.trim();

  useEffect(() => {
    const scriptId = curatorScript ? "curator-feed-script" : "twitter-wjs";
    if (document.getElementById(scriptId)) return;
    const s = document.createElement("script");
    s.id = scriptId;
    s.async = true;
    s.src = curatorScript || "https://platform.twitter.com/widgets.js";
    s.charset = "utf-8";
    document.body.appendChild(s);
  }, [curatorScript]);

  return (
    <section
      className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6"
      aria-label={locale === "hi" ? "ताज़ा समाचार एवं सोशल मीडिया" : "Latest news and social feeds"}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Column 1: Latest News */}
        <div className="flex flex-col">
          <h2 className="mb-3 text-xl font-bold text-navy-900">
            {locale === "hi" ? "ताज़ा समाचार" : "Latest News"}
          </h2>
          <div className="flex h-[460px] flex-col overflow-hidden rounded-xl border border-border-subtle bg-white shadow-sm">
            <ul className="flex-1 divide-y divide-border-subtle overflow-y-auto px-4 py-2">
              {NEWS_ITEMS.map((item, idx) => (
                <li key={item.slug} className="py-3">
                  <Link
                    href={`/news/${item.slug}`}
                    className="group block text-sm font-semibold leading-snug text-navy-900 hover:text-saffron-700"
                  >
                    <span className="mr-1.5 text-saffron-600" aria-hidden="true">
                      •
                    </span>
                    <span>{item.title[locale]}</span>
                    {idx === 0 && (
                      <span className="ml-1.5 inline-block rounded bg-[#DC2626] px-1.5 py-0.5 align-middle text-[10px] font-bold uppercase text-white">
                        New
                      </span>
                    )}
                    <div className="mt-1 pl-3 text-[11px] font-medium text-text-secondary">
                      {item.date} • {item.category[locale]}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/news"
              className="block w-full bg-navy-900 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-saffron-700"
            >
              {locale === "hi" ? "सभी अपडेट देखें" : "View All Updates"}
            </Link>
          </div>
        </div>

        {/* Column 2: X / Twitter Feed (Curator.io-ready + official timeline fallback) */}
        <div className="flex flex-col">
          <h2 className="mb-3 text-xl font-bold text-navy-900">
            {locale === "hi" ? "पार्टी का X अपडेट" : "Latest Posts on X"}
          </h2>
          <div className="flex h-[460px] flex-col overflow-hidden rounded-xl border border-border-subtle bg-white shadow-sm">
            {curatorScript ? (
              <div id="curator-feed-default-feed-layout" className="flex-1 overflow-y-auto" />
            ) : (
              <div className="flex flex-1 flex-col overflow-y-auto p-4">
                <a
                  className="twitter-timeline"
                  data-height="380"
                  data-theme="light"
                  href={`https://twitter.com/${SITE_CONFIG.socials.xHandle}?ref_src=twsrc%5Etfw`}
                >
                  <div className="rounded-lg border border-border-subtle bg-surface-muted p-4">
                    <div className="text-base font-bold text-navy-900">Apna Dal (S)</div>
                    <div className="text-xs font-medium text-saffron-700">
                      @{SITE_CONFIG.socials.xHandle}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                      {locale === "hi"
                        ? "आधिकारिक X (Twitter) अपडेट देखने के लिए नीचे दिए बटन पर क्लिक करें।"
                        : "Official updates from @ApnaDalOfficial. X limits embedded timelines for logged-out browsers."}
                    </p>
                  </div>
                </a>
              </div>
            )}
            <a
              href={SITE_CONFIG.socials.x}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-1.5 border-t border-border-subtle bg-surface-muted py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-saffron-50 hover:text-saffron-700"
            >
              <span>
                {locale === "hi"
                  ? `@${SITE_CONFIG.socials.xHandle} को फॉलो करें`
                  : `Follow @${SITE_CONFIG.socials.xHandle}`}
              </span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Column 3: Official Facebook Page Plugin */}
        <div className="flex flex-col">
          <h2 className="mb-3 text-xl font-bold text-navy-900">
            {locale === "hi" ? "फ़ेसबुक पेज" : "Facebook Updates"}
          </h2>
          <div className="flex h-[460px] flex-col overflow-hidden rounded-xl border border-border-subtle bg-white shadow-sm">
            <iframe
              src={fbPluginUrl}
              title="Apna Dal (S) Official Facebook Page"
              className="w-full flex-1 border-0"
              loading="lazy"
              scrolling="yes"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            />
            <a
              href={SITE_CONFIG.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-1.5 border-t border-border-subtle bg-surface-muted py-2.5 text-xs font-semibold text-navy-900 transition-colors hover:bg-saffron-50 hover:text-saffron-700"
            >
              <span>{locale === "hi" ? "फ़ेसबुक पर खोलें" : "Open Facebook Page"}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { usePortalData } from "@/components/providers/PortalDataContext";
import { JOURNEY_MILESTONES } from "@/data/timeline";

const AUTO_ADVANCE_MS = 5500;

export function JourneyTimeline() {
  const { locale } = usePortal();
  const { timelineImages, timelineOverrides } = usePortalData();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHeld, setIsHeld] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const tablistRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mountedRef = useRef(false);

  const base = JOURNEY_MILESTONES[activeIndex];
  const ov = timelineOverrides[base.year] || {};
  const splitTags = (raw: string | undefined, fallback: string[]) => {
    if (!raw || !raw.trim()) return fallback;
    return raw.split(",").map((s) => s.trim()).filter(Boolean);
  };
  const active = {
    ...base,
    image: ov.image?.trim() || timelineImages[base.year] || base.image,
    location: {
      en: ov.locationEn?.trim() || base.location.en,
      hi: ov.locationHi?.trim() || base.location.hi,
    },
    title: {
      en: ov.titleEn?.trim() || base.title.en,
      hi: ov.titleHi?.trim() || base.title.hi,
    },
    summary: {
      en: ov.summaryEn?.trim() || base.summary.en,
      hi: ov.summaryHi?.trim() || base.summary.hi,
    },
    highlights: {
      en: splitTags(ov.highlightsEn, base.highlights.en),
      hi: splitTags(ov.highlightsHi, base.highlights.hi),
    },
    personName: {
      en: ov.personNameEn?.trim() || base.personName.en,
      hi: ov.personNameHi?.trim() || base.personName.hi,
    },
    personRole: {
      en: ov.personRoleEn?.trim() || base.personRole.en,
      hi: ov.personRoleHi?.trim() || base.personRole.hi,
    },
    credit: {
      en: ov.creditEn?.trim() || base.credit.en,
      hi: ov.creditHi?.trim() || base.credit.hi,
    },
  };
  const activeImage = active.image;
  const hasCustomImage = Boolean(ov.image?.trim() || timelineImages[base.year]);

  useEffect(() => {
    if (isHeld) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % JOURNEY_MILESTONES.length);
    }, AUTO_ADVANCE_MS);
    return () => clearTimeout(timer);
  }, [activeIndex, isHeld]);

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    const container = tablistRef.current;
    const btn = tabRefs.current[activeIndex];
    if (container && btn) {
      const targetLeft =
        btn.offsetLeft - container.clientWidth / 2 + btn.clientWidth / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  }, [activeIndex]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft" && activeIndex > 0) {
      e.preventDefault();
      setActiveIndex((i) => i - 1);
    } else if (e.key === "ArrowRight" && activeIndex < JOURNEY_MILESTONES.length - 1) {
      e.preventDefault();
      setActiveIndex((i) => i + 1);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="journey-timeline"
      onKeyDown={handleKeyDown}
      onPointerDown={() => setIsHeld(true)}
      onPointerUp={() => setIsHeld(false)}
      onPointerCancel={() => setIsHeld(false)}
      onPointerLeave={() => setIsHeld(false)}
      aria-label={locale === "hi" ? "अपना दल (एस) एवं घाटमपुर विकास यात्रा" : "Apna Dal (S) & Ghatampur Journey Timeline"}
      className="relative flex select-none flex-col overflow-hidden bg-navy-950 text-white scroll-mt-0 lg:h-[100svh] lg:min-h-[640px]"
    >
      {/* Apna Dal (S) signature top split bar */}
      <div className="party-split-bar relative z-20" aria-hidden="true" />

      {/* Full-bleed zoomed milestone backdrop (no inner box) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          key={`${active.year}-${activeImage}`}
          className="timeline-image-in absolute inset-0 scale-105"
        >
          <Image
            src={activeImage}
            alt=""
            fill
            sizes="100vw"
            unoptimized={activeImage.startsWith("/api/") || /^https?:\/\//i.test(activeImage)}
            className={
              active.imageMode === "cutout" && !hasCustomImage
                ? "object-contain object-right-bottom opacity-85 lg:scale-110"
                : "object-cover object-top opacity-75"
            }
            priority={activeIndex === 0}
          />
        </div>
        {/* Smooth navy directional scrim so text on the left stays crisp */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/20" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-navy-950 via-navy-950/70 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-navy-950/60 to-transparent" />
      </div>

      {/* Right-edge vertical dot indicator (desktop) */}
      <nav
        aria-label={locale === "hi" ? "टाइमलाइन बिंदु नेविगेशन" : "Timeline milestone dots"}
        className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-2 xl:right-6 xl:flex"
      >
        {JOURNEY_MILESTONES.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.year}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`${locale === "hi" ? "वर्ष" : "Jump to"} ${item.year}`}
              aria-current={isActive ? "step" : undefined}
              className={`h-2.5 w-2.5 rounded-full transition-all focus-visible:outline-saffron-500 ${
                isActive
                  ? "scale-125 bg-saffron-500 shadow-[0_0_8px_#FE7600]"
                  : "bg-white/35 hover:bg-white/80"
              }`}
            />
          );
        })}
      </nav>

      {/* Main full-width editorial stage */}
      <div className="relative z-10 flex w-full flex-1 min-h-[540px] flex-col justify-between px-4 pt-10 pb-6 sm:px-8 lg:min-h-0 lg:px-12 lg:py-10 xl:pr-16">
        <div className="my-auto max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FFC58A] sm:text-sm">
            <span className="h-0.5 w-6 bg-saffron-500" aria-hidden="true" />
            <span>
              {locale === "hi" ? "1995 – 2025 • जनसेवा और विकास का सफर" : "1995 – 2025 • Verified Milestones"}
            </span>
          </div>

          <h2 className="text-[clamp(2rem,4.5vw,3.4rem)] font-bold uppercase leading-[1.08] tracking-tight text-white">
            {locale === "hi" ? "हमारी यात्रा" : "OUR JOURNEY"}
          </h2>

          <div key={active.year} className="timeline-slide-in">
            <div className="mt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <span
                className="text-[clamp(2.25rem,4vw,3.25rem)] font-light leading-none tracking-tight text-white tabular-nums"
                aria-live="polite"
              >
                {active.year}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-saffron-500/60 bg-navy-950/60 px-3 py-1 text-xs font-semibold text-[#FFC58A] sm:text-sm">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-saffron-500" aria-hidden="true" />
                <span>{active.location[locale]}</span>
              </span>
            </div>

            <h3 className="mt-4 text-lg font-bold leading-snug text-[#FFBE7D] sm:text-xl">
              {active.title[locale]}
            </h3>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
              {active.summary[locale]}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label={locale === "hi" ? "प्रमुख कार्य" : "Key highlights"}>
              {active.highlights[locale].map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-white/25 bg-navy-950/55 px-3 py-1.5 text-xs font-medium text-white sm:text-[13px]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Lower-right floating caption (no card box) */}
        <div className="mt-6 self-end text-right xl:pr-4">
          <div className="text-base font-bold leading-snug text-white sm:text-lg drop-shadow">
            {active.personName[locale]}
          </div>
          <div className="text-xs font-medium text-[#FFC58A] sm:text-sm drop-shadow">
            {active.personRole[locale]}
          </div>
          <div className="mt-0.5 text-[11px] italic text-white/70">
            {active.credit[locale]}
          </div>
        </div>
      </div>

      {/* Bottom Interactive Horizontal Ruler Scrubber */}
      <div className="relative z-20 shrink-0 border-t border-white/15 bg-navy-950/95">
        <div className="flex w-full items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-3.5 lg:px-12">
          <div
            ref={tablistRef}
            role="tablist"
            aria-label={locale === "hi" ? "ऐतिहासिक वर्ष चुनें" : "Select milestone year"}
            className="no-scrollbar flex flex-1 items-end justify-between gap-0.5 overflow-x-auto pb-1 sm:gap-1"
          >
            {JOURNEY_MILESTONES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={item.year}
                  className="flex min-w-[54px] shrink-0 flex-col items-start border-l border-white/20 pl-2 sm:min-w-[58px] lg:min-w-0 lg:flex-1"
                >
                  <button
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left text-sm font-semibold tabular-nums transition-colors sm:text-[15px] focus-visible:outline-saffron-500 ${
                      isActive ? "text-white" : "text-white/55 hover:text-white/95"
                    }`}
                  >
                    <span>{item.year}</span>
                    <span
                      className="mt-1 block h-[3px] w-full overflow-hidden rounded-full bg-white/10"
                      aria-hidden="true"
                    >
                      {isActive && (
                        <span
                          key={active.year}
                          style={{
                            animationPlayState: isHeld ? "paused" : "running",
                          }}
                          className="timeline-progress block h-full w-full rounded-full bg-saffron-500 shadow-[0_0_8px_#FE7600]"
                        />
                      )}
                    </span>
                  </button>
                  <div className="flex items-end gap-1.5 pt-1 opacity-45" aria-hidden="true">
                    {[0, 1, 2, 3].map((tick) => (
                      <span key={tick} className="h-2 w-px bg-white/40" />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

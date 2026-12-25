"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ChevronUp, MapPin, Pause, Play } from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { JOURNEY_MILESTONES } from "@/data/timeline";

const AUTO_ADVANCE_MS = 5500;

export function JourneyTimeline() {
  const { locale } = usePortal();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const tablistRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mountedRef = useRef(false);

  const active = JOURNEY_MILESTONES[activeIndex];
  const isPlaying = !paused && !hovered;

  useEffect(() => {
    if (!isPlaying) return;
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
  }, [activeIndex, isPlaying]);

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    // Scroll only the horizontal ruler so auto-advance never hijacks vertical page scroll.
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

  const resetToStart = () => {
    setActiveIndex(0);
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={sectionRef}
      id="journey-timeline"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={locale === "hi" ? "अपना दल (एस) एवं घाटमपुर विकास यात्रा" : "Apna Dal (S) & Ghatampur Journey Timeline"}
      className="relative flex flex-col overflow-hidden bg-navy-950 text-white scroll-mt-0 lg:h-[100svh] lg:min-h-[640px]"
    >
      {/* Apna Dal (S) signature top split bar */}
      <div className="party-split-bar relative z-20" aria-hidden="true" />

      {/* Atmospheric navy-blended backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/images/gallery/ghatampur-meeting-sep2026.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-[0.09] grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/90 to-navy-950/95" />
        <div
          className="absolute inset-y-0 right-0 hidden w-[46%] bg-navy-800/35 lg:block"
          style={{ clipPath: "polygon(18% 0, 100% 0, 100% 100%, 0% 100%)" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-950 to-transparent" />
      </div>

      {/* Scoped right-edge vertical dot indicator (desktop) */}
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
                  : "bg-white/30 hover:bg-white/75"
              }`}
            />
          );
        })}
      </nav>

      {/* Main 2-column editorial stage (locked single size across every year) */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 min-h-[600px] items-center gap-8 overflow-hidden px-4 pt-10 pb-8 sm:px-8 lg:min-h-0 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-8 xl:pr-16">
        {/* Left: Heading, Year, Location & Verified Work */}
        <div className="no-scrollbar flex max-h-full flex-col justify-center overflow-y-auto lg:col-span-6">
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
              <span className="inline-flex items-center gap-1.5 rounded-full border border-saffron-500/50 bg-saffron-500/15 px-3 py-1 text-xs font-semibold text-[#FFC58A] sm:text-sm">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-saffron-500" aria-hidden="true" />
                <span>{active.location[locale]}</span>
              </span>
            </div>

            <h3 className="mt-4 text-lg font-bold leading-snug text-[#FFBE7D] sm:text-xl">
              {active.title[locale]}
            </h3>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              {active.summary[locale]}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label={locale === "hi" ? "प्रमुख कार्य" : "Key highlights"}>
              {active.highlights[locale].map((tag) => (
                <li
                  key={tag}
                  className="rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/95 sm:text-[13px]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Featured Portrait / Photo with Navy Vignette & Lower-Right Caption */}
        <div className="flex flex-col items-end justify-center lg:col-span-6">
          <div className="relative w-full max-w-[620px] overflow-hidden rounded-2xl border border-white/15 bg-navy-900/80 shadow-xl">
            <div
              key={`${active.year}-${active.image}`}
              className="timeline-image-in relative h-[300px] w-full sm:h-[360px] lg:h-[440px]"
            >
              <Image
                src={active.image}
                alt={active.imageAlt[locale]}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className={
                  active.imageMode === "cutout"
                    ? "object-contain object-bottom pt-4"
                    : "object-cover object-top"
                }
              />
              {/* Soft navy vignettes fading smoothly into the dark navy ground */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/35 via-transparent to-navy-950/20"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-950 via-navy-950/60 to-transparent"
                aria-hidden="true"
              />

              {/* Lower-right editorial caption matching Stitch layout */}
              <div className="absolute bottom-4 right-5 z-10 max-w-[85%] text-right sm:bottom-5 sm:right-6">
                <div className="text-base font-bold leading-snug text-white sm:text-lg">
                  {active.personName[locale]}
                </div>
                <div className="text-xs font-medium text-[#FFC58A] sm:text-sm">
                  {active.personRole[locale]}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-2 w-full max-w-[620px] pr-1 text-right text-[11px] italic text-white/60">
            {active.credit[locale]}
          </div>
        </div>
      </div>

      {/* Bottom Interactive Horizontal Ruler Scrubber */}
      <div className="relative z-20 shrink-0 border-t border-white/15 bg-navy-950/95">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-3.5 lg:px-12">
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
                          key={`${active.year}-${isPlaying ? "play" : "pause"}`}
                          className={`block h-full w-full rounded-full bg-saffron-500 shadow-[0_0_8px_#FE7600] ${
                            isPlaying ? "timeline-progress" : ""
                          }`}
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

          {/* Prev / Next, Pause/Play & Reset Controls */}
          <div className="flex shrink-0 items-center gap-1.5 pl-2 sm:gap-2 sm:pl-3">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={
                paused
                  ? locale === "hi"
                    ? "ऑटो-प्ले चालू करें"
                    : "Resume auto-play"
                  : locale === "hi"
                    ? "ऑटो-प्ले रोकें"
                    : "Pause auto-play"
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-saffron-500 hover:text-saffron-500"
            >
              {paused ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              disabled={activeIndex === 0}
              aria-label={locale === "hi" ? "पिछला वर्ष" : "Previous milestone year"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-saffron-500 hover:text-saffron-500 disabled:opacity-30 disabled:hover:border-white/20 disabled:hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((i) => Math.min(JOURNEY_MILESTONES.length - 1, i + 1))}
              disabled={activeIndex === JOURNEY_MILESTONES.length - 1}
              aria-label={locale === "hi" ? "अगला वर्ष" : "Next milestone year"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-saffron-500 hover:text-saffron-500 disabled:opacity-30 disabled:hover:border-white/20 disabled:hover:text-white"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={resetToStart}
              aria-label={locale === "hi" ? "1995 पर लौटें" : "Return to 1995 milestone"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-saffron-500 bg-saffron-500/20 text-white transition-colors hover:bg-saffron-500 hover:text-navy-950"
            >
              <ChevronUp className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

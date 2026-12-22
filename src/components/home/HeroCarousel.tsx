"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { getCopy } from "@/messages/dictionary";

export function HeroCarousel() {
  const { locale } = usePortal();
  const copy = getCopy(locale);
  const slides = copy.hero.slides;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const current = slides[index];
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <section
      className="relative overflow-hidden bg-navy-900 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label={locale === "hi" ? "मुख्य झलकियाँ" : "Featured highlights"}
    >
      {/* Subtle geometric split inspired by Apna Dal (S) emblem */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] bg-navy-800/80 lg:block"
        style={{ clipPath: "polygon(16% 0, 100% 0, 100% 100%, 0% 100%)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-0 h-1.5 w-full bg-saffron-500/90"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-5 px-4 pt-6 pb-16 sm:px-6 lg:min-h-[540px] lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:gap-y-0 lg:pt-10 lg:pb-16">
        {/* Top-left NDA Leadership Portraits (renders first on mobile & top-left on desktop) */}
        <div className="order-1 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end">
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 lg:mb-5 lg:justify-start">
            {[
              {
                src: "/images/leadership/narendra-modi.webp",
                name: locale === "hi" ? "श्री नरेंद्र मोदी" : "Shri Narendra Modi",
                role: locale === "hi" ? "माननीय प्रधानमंत्री" : "Hon'ble PM",
              },
              {
                src: "/images/leadership/yogi-adityanath.webp",
                name: locale === "hi" ? "श्री योगी आदित्यनाथ" : "Shri Yogi Adityanath",
                role: locale === "hi" ? "माननीय मुख्यमंत्री, उ.प्र." : "Hon'ble CM, UP",
              },
            ].map((leader) => (
              <div
                key={leader.src}
                className="flex items-center gap-2 rounded-full border border-saffron-500/45 bg-navy-950/60 py-1 pl-1 pr-3 backdrop-blur-sm sm:gap-2.5 sm:py-1.5 sm:pl-1.5 sm:pr-3.5"
              >
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-saffron-500 bg-white sm:h-14 sm:w-14">
                  <Image
                    src={leader.src}
                    alt={`${leader.name} — ${leader.role}`}
                    fill
                    sizes="56px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
                <div className="leading-tight">
                  <div className="text-[11px] font-bold text-white sm:text-sm">{leader.name}</div>
                  <div className="text-[10px] font-medium text-[#FFC58A] sm:text-[11px]">{leader.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Left: Editorial Copy */}
        <div className="order-3 lg:order-2 lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start lg:pb-4">
          <div className="mb-4 inline-flex items-center rounded-full border border-saffron-500/50 bg-saffron-500/15 px-3.5 py-1 text-xs font-semibold text-[#FFC58A] sm:text-sm">
            {current.badge}
          </div>

          <h1 className="text-[clamp(1.9rem,4vw,3.1rem)] font-bold leading-[1.22] tracking-tight text-white">
            {current.title}
          </h1>

          <p className="mt-3 text-base font-semibold text-[#FFBE7D] sm:text-lg">
            {current.subtitle}
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            {current.body}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              href={current.primaryHref}
              className="rounded-lg bg-saffron-500 px-6 py-3 text-sm font-bold text-navy-950 shadow-sm hover:bg-[#FF8C26] transition-colors"
            >
              {current.primaryCta}
            </Link>
            <Link
              href={current.secondaryHref}
              className="rounded-lg border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
            >
              {current.secondaryCta}
            </Link>
          </div>

          {/* Carousel Controls */}
          <div className="mt-8 flex items-center gap-3">
            <div className="flex items-center gap-2" role="tablist" aria-label="Slide selector">
              {slides.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === index ? "w-8 bg-saffron-500" : "w-2.5 bg-white/35 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
            <div className="ml-2 flex items-center gap-1.5">
              <button
                type="button"
                onClick={prev}
                aria-label={locale === "hi" ? "पिछली स्लाइड" : "Previous slide"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white hover:bg-white/15"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={locale === "hi" ? "अगली स्लाइड" : "Next slide"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white hover:bg-white/15"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Resume autoplay" : "Pause autoplay"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white hover:bg-white/15"
              >
                {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Visual Stage */}
        <div className="order-2 flex items-end justify-center lg:order-3 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:self-end lg:justify-end">
          {index === 0 ? (
            <div className="relative flex w-full max-w-[640px] flex-col items-center">
              <div className="relative flex w-full items-end justify-center gap-1 sm:gap-2">
                {/* Smt. Anupriya Patel — National President, Apna Dal (S) */}
                <div className="flex w-[49%] shrink-0 flex-col items-center">
                  <div className="relative h-[200px] w-full sm:h-[290px] lg:h-[360px]">
                    <Image
                      src="/images/leadership/anupriya-patel.webp"
                      alt={
                        locale === "hi"
                          ? "श्रीमती अनुप्रिया पटेल — राष्ट्रीय अध्यक्ष, अपना दल (एस)"
                          : "Smt. Anupriya Patel — National President, Apna Dal (S)"
                      }
                      fill
                      sizes="(max-width: 640px) 49vw, (max-width: 1024px) 300px, 310px"
                      className="object-contain object-bottom drop-shadow-[0_12px_24px_rgba(0,0,0,0.38)]"
                      priority
                    />
                  </div>
                  <div className="z-10 mt-1.5 whitespace-nowrap rounded-full border border-saffron-500/60 bg-navy-950/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#FFC58A] shadow-sm sm:px-3.5 sm:py-1 sm:text-xs">
                    {locale === "hi" ? "श्रीमती अनुप्रिया पटेल" : "Smt. Anupriya Patel"}
                  </div>
                </div>

                {/* Smt. Saroj Kureel — MLA, 218 Ghatampur */}
                <div className="flex w-[53%] shrink-0 flex-col items-center -ml-3 sm:-ml-5 lg:-ml-6">
                  <div className="relative h-[228px] w-full sm:h-[325px] lg:h-[405px]">
                    <Image
                      src="/images/candidate/saroj-hero-cutout.webp"
                      alt={
                        locale === "hi"
                          ? "श्रीमती सरोज कुरील — विधायक, 218 घाटमपुर (कानपुर नगर)"
                          : "Smt. Saroj Kureel — MLA, 218 Ghatampur (Kanpur Nagar)"
                      }
                      fill
                      sizes="(max-width: 640px) 53vw, (max-width: 1024px) 330px, 350px"
                      className="object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.42)]"
                      priority
                    />
                  </div>
                  <div className="z-10 mt-1.5 whitespace-nowrap rounded-full border border-white/40 bg-saffron-500 px-2.5 py-0.5 text-[10px] font-bold text-navy-950 shadow-sm sm:px-3.5 sm:py-1 sm:text-xs">
                    {locale === "hi" ? "श्रीमती सरोज कुरील" : "Smt. Saroj Kureel"}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full py-4 lg:py-10">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-saffron-500/60 shadow-2xl">
                <Image
                  src={
                    index === 1
                      ? "/images/gallery/with-cm-yogi.webp"
                      : "/images/gallery/ghatampur-meeting-sep2026.webp"
                  }
                  alt={current.subtitle}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Info } from "lucide-react";
import { usePortal } from "@/components/providers/PortalProviders";
import { usePortalData } from "@/components/providers/PortalDataContext";
import { GALLERY_CATEGORIES, type GalleryCategory } from "@/data/gallery";

export default function GalleryPage() {
  const { locale } = usePortal();
  const { gallery } = usePortalData();
  const [category, setCategory] = useState<GalleryCategory>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered =
    category === "all"
      ? gallery
      : gallery.filter((item) => item.category === category);

  const closeModal = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length)),
    [filtered.length]
  );
  const showNext = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i + 1) % filtered.length)),
    [filtered.length]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, closeModal, showPrev, showNext]);

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div className="bg-white">
      <section className="bg-navy-900 text-white py-12 lg:py-16">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <p className="text-sm font-semibold text-[#FFC58A]">
            {locale === "hi" ? "मीडिया संसाधन" : "Media Resources"}
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            {locale === "hi" ? "फोटो गैलरी" : "Photo Gallery"}
          </h1>
          <p className="mt-2 text-sm text-white/85 sm:text-base">
            {locale === "hi"
              ? "उत्तर प्रदेश विधानसभा, घाटमपुर जनसंवाद, अपना दल (एस) नेतृत्व एवं NDA वरिष्ठ नेताओं के साथ प्रमुख क्षण।"
              : "Curated photographs from UP Vidhan Sabha, Ghatampur outreach, Apna Dal (S) leadership, and NDA meetings."}
          </p>
        </div>
      </section>

      <section className="w-full px-4 py-12 sm:px-8 lg:px-12">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
          {GALLERY_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat.id);
                  setActiveIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-navy-900 text-white"
                    : "border border-border-subtle bg-surface-muted text-navy-900 hover:border-saffron-500"
                }`}
              >
                {cat.label[locale]}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="portal-card group overflow-hidden text-left flex flex-col focus-visible:ring-2 focus-visible:ring-saffron-500"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
                <Image
                  src={item.src}
                  alt={item.title[locale]}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  unoptimized={item.src.startsWith("/api/") || /^https?:\/\//i.test(item.src)}
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-sm font-bold text-navy-900 leading-snug group-hover:text-saffron-700 transition-colors">
                    {item.title[locale]}
                  </h2>
                  <p className="mt-1.5 text-xs text-text-secondary line-clamp-2">
                    {item.caption[locale]}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-text-secondary">
                  <span className="tabular-nums">{item.date || (locale === "hi" ? "आधिकारिक संग्रह" : "Official Archive")}</span>
                  {item.needsCaptionVerification && (
                    <span className="inline-flex items-center gap-1 rounded bg-saffron-50 px-1.5 py-0.5 text-saffron-700">
                      <Info className="h-3 w-3" aria-hidden="true" />
                      {locale === "hi" ? "कैप्शन ड्राफ्ट" : "Draft caption"}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/92 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title[locale]}
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-950/80 text-white hover:bg-saffron-500 hover:text-navy-950"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex h-[55vh] max-h-[540px] w-full items-center justify-center bg-navy-950 sm:h-[62vh]">
              <Image
                src={activeItem.src}
                alt={activeItem.title[locale]}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
                unoptimized={activeItem.src.startsWith("/api/") || /^https?:\/\//i.test(activeItem.src)}
              />
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-saffron-500 hover:text-navy-950"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-saffron-500 hover:text-navy-950"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <h2 className="text-lg font-bold text-navy-900">{activeItem.title[locale]}</h2>
              <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">
                {activeItem.caption[locale]}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

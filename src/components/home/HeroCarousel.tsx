"use client";

import React from "react";
import Image from "next/image";
import { usePortal } from "@/components/providers/PortalProviders";
import { usePortalData } from "@/components/providers/PortalDataContext";

export function HeroCarousel() {
  const { locale } = usePortal();
  const { settings } = usePortalData();
  const bannerUrl = settings.heroBannerUrl || "/images/hero-banner.webp";

  return (
    <section
      className="relative w-full overflow-hidden bg-navy-950"
      aria-label={
        locale === "hi"
          ? "श्रीमती सरोज कुरील — मेरी जनता की सेवा ही मेरा संकल्प"
          : "Smt. Saroj Kureel — Serving 218 Ghatampur (SC)"
      }
    >
      <Image
        src={bannerUrl}
        alt={
          locale === "hi"
            ? "श्रीमती सरोज कुरील जनसभा को संबोधित करते हुए — मेरी जनता की सेवा ही मेरा संकल्प"
            : "Smt. Saroj Kureel addressing a public gathering — Serving the people is my resolve"
        }
        width={1600}
        height={726}
        sizes="100vw"
        unoptimized={bannerUrl.startsWith("/api/") || /^https?:\/\//i.test(bannerUrl)}
        className="block w-full h-auto"
        priority
        fetchPriority="high"
      />
    </section>
  );
}

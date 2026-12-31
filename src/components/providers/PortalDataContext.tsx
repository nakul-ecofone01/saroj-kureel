"use client";

import React, { createContext, useContext } from "react";
import { SITE_CONFIG, type BilingualText, type Locale } from "@/data/site";
import { NEWS_ITEMS } from "@/data/news";
import { GALLERY_ITEMS } from "@/data/gallery";
import { NDA_LEADERS, PARTY_LEADERS } from "@/data/leaders";
import { DEFAULT_FAMILY_BACKGROUND } from "@/data/family";
import type { LiveSiteSettings, PublicPortalData } from "@/lib/portalData";

const FALLBACK_PORTAL_DATA: PublicPortalData = {
  source: "static",
  news: NEWS_ITEMS,
  gallery: GALLERY_ITEMS,
  ndaLeaders: NDA_LEADERS,
  partyLeaders: PARTY_LEADERS,
  districtIssues: [],
  timelineImages: {},
  timelineOverrides: {},
  familyBackground: DEFAULT_FAMILY_BACKGROUND,
  settings: {
    mlaName: SITE_CONFIG.candidateName.en,
    constituency: SITE_CONFIG.constituency.en,
    party: SITE_CONFIG.party.en,
    phoneDisplay: SITE_CONFIG.contact.phoneDisplay,
    phoneHref: SITE_CONFIG.contact.phoneHref,
    whatsappNumber: SITE_CONFIG.contact.whatsappNumber,
    whatsappHref: `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`,
    email: SITE_CONFIG.contact.email,
    officeAddress: SITE_CONFIG.contact.officeAddress.en,
    officeHours: SITE_CONFIG.contact.officeHours.en,
    facebook: SITE_CONFIG.socials.facebook,
    x: SITE_CONFIG.socials.x,
    instagram: SITE_CONFIG.socials.instagram,
    youtube: SITE_CONFIG.socials.youtube,
    announcement: "",
    showAnnouncement: false,
    defaultLanguage: "hi",
    heroBannerUrl: "/images/hero-banner.webp",
    aboutPhotoUrl: "/images/candidate/saroj-vidhan-sabha.webp",
    constituencyPhotoUrl: "/images/gallery/with-cm-yogi.webp",
    homeAboutHeadingEn: "",
    homeAboutHeadingHi: "",
    homeAboutLeadEn: "",
    homeAboutLeadHi: "",
    electorsCount: "3,24,443",
    turnoutPercent: "60.89%",
    votesSecured: "81,727 (41.60%)",
    victoryMargin: "14,474 (~7.37%)",
  },
};

const PortalDataContext = createContext<PublicPortalData>(FALLBACK_PORTAL_DATA);

export function PortalDataProvider({
  initialData,
  children,
}: {
  initialData: PublicPortalData;
  children: React.ReactNode;
}) {
  return (
    <PortalDataContext.Provider value={initialData}>
      {children}
    </PortalDataContext.Provider>
  );
}

export function usePortalData(): PublicPortalData {
  return useContext(PortalDataContext);
}

export function resolveSettingText(
  liveValue: string | undefined,
  base: BilingualText,
  locale: Locale
): string {
  if (!liveValue || liveValue.trim() === base.en.trim()) {
    return base[locale];
  }
  return liveValue;
}

export type { LiveSiteSettings, PublicPortalData };

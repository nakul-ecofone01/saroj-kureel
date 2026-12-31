import { unstable_cache } from "next/cache";
import { db, hasDatabaseConfigured } from "./prisma";
import { PORTAL_CACHE_TAG, PORTAL_REDIS_KEY } from "./portalCache";
import { redisGetJson, redisSetJson } from "./redis";
import { SITE_CONFIG, type BilingualText } from "@/data/site";
import { NEWS_ITEMS, type NewsItem } from "@/data/news";
import { GALLERY_ITEMS, type GalleryCategory, type GalleryItem } from "@/data/gallery";
import { NDA_LEADERS, PARTY_LEADERS, type PartyLeader } from "@/data/leaders";
import {
  DEFAULT_FAMILY_BACKGROUND,
  mergeFamilyBackground,
  type FamilyBackgroundData,
} from "@/data/family";
import { toDateInputValue } from "./adminFormat";

export interface LiveSiteSettings {
  mlaName: string;
  constituency: string;
  party: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappHref: string;
  email: string;
  officeAddress: string;
  officeHours: string;
  facebook: string;
  x: string;
  instagram: string;
  youtube: string;
  announcement: string;
  showAnnouncement: boolean;
  defaultLanguage: "hi" | "en";
  heroBannerUrl: string;
  aboutPhotoUrl: string;
  constituencyPhotoUrl: string;
  homeAboutHeadingEn: string;
  homeAboutHeadingHi: string;
  homeAboutLeadEn: string;
  homeAboutLeadHi: string;
  electorsCount: string;
  turnoutPercent: string;
  votesSecured: string;
  victoryMargin: string;
}

export interface PublicDistrictIssue {
  id: string;
  ticketNo: string;
  village: string;
  category: string;
  subject: string;
  status: "new" | "in_progress" | "resolved";
  resolutionNote: string | null;
  date: string;
}

export interface TimelineOverride {
  image?: string;
  titleEn?: string;
  titleHi?: string;
  locationEn?: string;
  locationHi?: string;
  summaryEn?: string;
  summaryHi?: string;
  highlightsEn?: string;
  highlightsHi?: string;
  personNameEn?: string;
  personNameHi?: string;
  personRoleEn?: string;
  personRoleHi?: string;
  creditEn?: string;
  creditHi?: string;
}

export interface PublicPortalData {
  source: "database" | "static";
  news: NewsItem[];
  gallery: GalleryItem[];
  ndaLeaders: PartyLeader[];
  partyLeaders: PartyLeader[];
  districtIssues: PublicDistrictIssue[];
  timelineImages: Record<string, string>;
  timelineOverrides: Record<string, TimelineOverride>;
  familyBackground: FamilyBackgroundData;
  settings: LiveSiteSettings;
}

const STATIC_DISTRICT_ISSUES: PublicDistrictIssue[] = [
  {
    id: "grv-sample-1",
    ticketNo: "GRV-2026-0004",
    village: "Rewna",
    category: "Pension",
    subject: "Widow pension pending after bank Aadhaar seeding",
    status: "resolved",
    resolutionNote: "District Social Welfare Officer verified PFMS DBT mapping; instalment released.",
    date: "2026-12-18",
  },
  {
    id: "grv-sample-2",
    ticketNo: "GRV-2026-0007",
    village: "Mavaiya",
    category: "Electricity",
    subject: "High-tension sagging wire above cattle shed",
    status: "resolved",
    resolutionNote: "Madhyanchal Vidyut team installed spacer insulator and tightened span.",
    date: "2026-12-14",
  },
  {
    id: "grv-sample-3",
    ticketNo: "GRV-2026-0002",
    village: "Ghatampur Nagar",
    category: "Electricity",
    subject: "25 kVA transformer replacement in Ward 9",
    status: "in_progress",
    resolutionNote: "JE Power Division notified by office letter No. 412; replacement indented.",
    date: "2026-12-23",
  },
  {
    id: "grv-sample-4",
    ticketNo: "GRV-2026-0003",
    village: "Patara",
    category: "Roads",
    subject: "Waterlogging on Patara–Baripal approach link road",
    status: "in_progress",
    resolutionNote: "PWD Junior Engineer inspected spot; culvert desilting crew scheduled.",
    date: "2026-12-21",
  },
  {
    id: "grv-sample-5",
    ticketNo: "GRV-2026-0001",
    village: "Bhitargaon",
    category: "Drinking water",
    subject: "India Mark II hand pump repair near primary school",
    status: "new",
    resolutionNote: null,
    date: "2026-12-24",
  },
];

const NEWS_CATEGORY_HI: Record<string, string> = {
  Development: "विकास कार्य",
  Assembly: "विधानसभा",
  Party: "संगठन",
  "Public services": "जनसेवा",
};

const GALLERY_CATEGORY_HI: Record<string, string> = {
  Programmes: "कार्यक्रम",
  Meetings: "बैठकें",
  Rallies: "जनसभा",
  Cultural: "सांस्कृतिक",
};

function defaultSettings(): LiveSiteSettings {
  return {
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
  };
}

function splitParagraphs(text: string): string[] {
  const parts = text
    .split(/\n{2,}|\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : [text];
}

function toExcerpt(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= 155) return clean;
  return `${clean.slice(0, 152).trim()}...`;
}

function mapGalleryCategory(cat: string, title: string): Exclude<GalleryCategory, "all"> {
  if (/assembly|vidhan sabha|vidhan bhavan|विधानसभा/i.test(title)) return "assembly";
  if (/nda|amit shah|yogi|modi|अमित शाह|योगी/i.test(title)) return "nda";
  if (cat === "Meetings" || /anupriya|ashish|apna dal|party|अपना दल/i.test(title)) return "party";
  return "ghatampur";
}

function phoneToHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : SITE_CONFIG.contact.phoneHref;
}

function whatsappToNumber(urlOrPhone: string): string {
  const digits = urlOrPhone.replace(/\D/g, "");
  return digits.length >= 10 ? digits : SITE_CONFIG.contact.whatsappNumber;
}

export function getStaticPortalData(): PublicPortalData {
  return {
    source: "static",
    news: NEWS_ITEMS,
    gallery: GALLERY_ITEMS,
    ndaLeaders: NDA_LEADERS,
    partyLeaders: PARTY_LEADERS,
    districtIssues: STATIC_DISTRICT_ISSUES,
    timelineImages: {},
    timelineOverrides: {},
    familyBackground: DEFAULT_FAMILY_BACKGROUND,
    settings: defaultSettings(),
  };
}

function mapDbNews(
  rows: Array<{
    id: string;
    slug: string | null;
    title: string;
    titleHi: string | null;
    category: string;
    body: string;
    bodyHi: string | null;
    imageUrl: string | null;
    date: Date;
    isNew: boolean;
  }>
): NewsItem[] {
  return rows.map((row) => {
    const enTitle = row.title;
    const hiTitle = row.titleHi?.trim() || enTitle;
    const enBody = row.body;
    const hiBody = row.bodyHi?.trim() || enBody;
    return {
      slug: row.slug || row.id,
      date: toDateInputValue(row.date),
      isNew: row.isNew,
      category: {
        en: row.category,
        hi: NEWS_CATEGORY_HI[row.category] || row.category,
      },
      title: { en: enTitle, hi: hiTitle },
      excerpt: {
        en: toExcerpt(enBody),
        hi: toExcerpt(hiBody),
      },
      image: row.imageUrl?.trim() || "/images/gallery/ghatampur-meeting-sep2026.webp",
      imageAlt: { en: enTitle, hi: hiTitle },
      content: {
        en: splitParagraphs(enBody),
        hi: splitParagraphs(hiBody),
      },
    };
  });
}

function mapDbGallery(
  rows: Array<{
    id: string;
    title: string;
    titleHi: string | null;
    category: string;
    url: string;
    date: Date;
  }>
): GalleryItem[] {
  return rows.map((row, idx) => {
    const enTitle = row.title;
    const hiTitle = row.titleHi?.trim() || enTitle;
    const catHi = GALLERY_CATEGORY_HI[row.category] || row.category;
    return {
      id: row.id,
      src: row.url,
      title: {
        en: enTitle,
        hi: hiTitle,
      },
      caption: {
        en: `${enTitle} — ${row.category} · 218 Ghatampur (SC)`,
        hi: `${hiTitle} — ${catHi} · 218 घाटमपुर (अ.जा.)`,
      },
      category: mapGalleryCategory(row.category, enTitle),
      date: toDateInputValue(row.date),
      aspect: "landscape",
      featured: idx < 6,
      needsCaptionVerification: false,
    };
  });
}

function mapDbLeaders(
  rows: Array<{
    id: string;
    name: string;
    nameHi: string | null;
    role: string;
    roleHi: string | null;
    bio: string;
    bioHi: string | null;
    photoUrl: string | null;
    kind: string;
  }>
): { nda: PartyLeader[]; party: PartyLeader[] } {
  const staticPool = [...NDA_LEADERS, ...PARTY_LEADERS];

  const toLeader = (row: (typeof rows)[number]): PartyLeader => {
    const staticMatch = staticPool.find(
      (s) => s.name.en.toLowerCase() === row.name.toLowerCase()
    );
    const enBio = row.bio;
    const hiBio = row.bioHi?.trim() || enBio;

    return {
      id: row.id,
      name: {
        en: row.name,
        hi: row.nameHi?.trim() || staticMatch?.name.hi || row.name,
      },
      role: {
        en: row.role,
        hi: row.roleHi?.trim() || staticMatch?.role.hi || row.role,
      },
      secondaryRole: staticMatch?.secondaryRole,
      summary: { en: enBio, hi: hiBio },
      highlights: staticMatch?.highlights ?? {
        en: splitParagraphs(enBio).slice(0, 3),
        hi: splitParagraphs(hiBio).slice(0, 3),
      },
      image: row.photoUrl?.trim() || "/images/brand/apna-dal-logo.webp",
      imageAlt: {
        en: row.name,
        hi: row.nameHi?.trim() || staticMatch?.name.hi || row.name,
      },
      circularFrame: row.name.toLowerCase().includes("saroj") ? false : true,
    };
  };

  return {
    nda: rows.filter((r) => r.kind === "nda").map(toLeader),
    party: rows.filter((r) => r.kind !== "nda").map(toLeader),
  };
}

async function fetchPublicPortalDataUncached(): Promise<PublicPortalData> {
  const fallback = getStaticPortalData();
  if (!hasDatabaseConfigured()) {
    return fallback;
  }

  try {
    const [newsRows, galleryRows, leaderRows, settingRows, grievanceRows] = await Promise.all([
      db.newsItem.findMany({ where: { published: true }, orderBy: { date: "desc" } }),
      db.galleryItem.findMany({ where: { published: true }, orderBy: { date: "desc" } }),
      db.leader.findMany({ orderBy: { sortOrder: "asc" } }),
      db.siteSetting.findMany(),
      db.grievance.findMany({
        where: { status: { in: ["resolved", "in_progress", "new"] } },
        orderBy: { updatedAt: "desc" },
        take: 10,
        select: {
          id: true,
          ticketNo: true,
          village: true,
          category: true,
          subject: true,
          status: true,
          adminNote: true,
          updatedAt: true,
        },
      }),
    ]);

    const settingsMap = Object.fromEntries(settingRows.map((s) => [s.key, s.value]));
    const mappedLeaders = mapDbLeaders(leaderRows);
    const hasCustomLeaders = leaderRows.length > 0;
    const base = fallback.settings;
    const rawWa = settingsMap.whatsapp || base.whatsappHref;

    const districtIssues: PublicDistrictIssue[] = grievanceRows.map((g) => ({
      id: g.id,
      ticketNo: g.ticketNo,
      village: g.village || "218 Ghatampur",
      category: g.category,
      subject: g.subject,
      status:
        g.status === "resolved" || g.status === "in_progress" ? g.status : "new",
      resolutionNote:
        g.status === "resolved" || g.status === "in_progress"
          ? g.adminNote
          : null,
      date: toDateInputValue(g.updatedAt),
    }));

    let timelineImages: Record<string, string> = {};
    if (settingsMap.timelineImages) {
      try {
        const parsed = JSON.parse(settingsMap.timelineImages) as unknown;
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          timelineImages = Object.fromEntries(
            Object.entries(parsed as Record<string, unknown>).filter(
              ([, v]) => typeof v === "string" && v.trim().length > 0
            ) as Array<[string, string]>
          );
        }
      } catch {
        timelineImages = {};
      }
    }

    let timelineOverrides: Record<string, TimelineOverride> = {};
    if (settingsMap.timelineOverrides) {
      try {
        const parsed = JSON.parse(settingsMap.timelineOverrides) as unknown;
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          timelineOverrides = parsed as Record<string, TimelineOverride>;
        }
      } catch {
        timelineOverrides = {};
      }
    }

    return {
      source: "database",
      news: newsRows.length > 0 ? mapDbNews(newsRows) : fallback.news,
      gallery: galleryRows.length > 0 ? mapDbGallery(galleryRows) : fallback.gallery,
      ndaLeaders: hasCustomLeaders ? mappedLeaders.nda : fallback.ndaLeaders,
      partyLeaders: hasCustomLeaders ? mappedLeaders.party : fallback.partyLeaders,
      districtIssues,
      timelineImages,
      timelineOverrides,
      familyBackground: mergeFamilyBackground(settingsMap.familyBackground),
      settings: {
        mlaName: settingsMap.mlaName || base.mlaName,
        constituency: settingsMap.constituency || base.constituency,
        party: settingsMap.party || base.party,
        phoneDisplay: settingsMap.phone || base.phoneDisplay,
        phoneHref: phoneToHref(settingsMap.phone || base.phoneDisplay),
        whatsappNumber: whatsappToNumber(rawWa),
        whatsappHref: rawWa,
        email: settingsMap.email || base.email,
        officeAddress: settingsMap.officeAddress || base.officeAddress,
        officeHours: settingsMap.officeHours || base.officeHours,
        facebook: settingsMap.facebook || base.facebook,
        x: settingsMap.x || base.x,
        instagram: settingsMap.instagram || base.instagram,
        youtube: settingsMap.youtube || base.youtube,
        announcement: settingsMap.announcement || "",
        showAnnouncement: settingsMap.showAnnouncement === "true",
        defaultLanguage: settingsMap.defaultLanguage === "en" ? "en" : "hi",
        heroBannerUrl: settingsMap.heroBannerUrl || base.heroBannerUrl,
        aboutPhotoUrl: settingsMap.aboutPhotoUrl || base.aboutPhotoUrl,
        constituencyPhotoUrl: settingsMap.constituencyPhotoUrl || base.constituencyPhotoUrl,
        homeAboutHeadingEn: settingsMap.homeAboutHeadingEn || "",
        homeAboutHeadingHi: settingsMap.homeAboutHeadingHi || "",
        homeAboutLeadEn: settingsMap.homeAboutLeadEn || "",
        homeAboutLeadHi: settingsMap.homeAboutLeadHi || "",
        electorsCount: settingsMap.electorsCount || base.electorsCount,
        turnoutPercent: settingsMap.turnoutPercent || base.turnoutPercent,
        votesSecured: settingsMap.votesSecured || base.votesSecured,
        victoryMargin: settingsMap.victoryMargin || base.victoryMargin,
      },
    };
  } catch {
    return fallback;
  }
}

const getCachedPortalData = unstable_cache(
  fetchPublicPortalDataUncached,
  ["public-portal-data-v1"],
  { revalidate: 60, tags: [PORTAL_CACHE_TAG] }
);

export async function getPublicPortalData(): Promise<PublicPortalData> {
  const cached = await redisGetJson<PublicPortalData>(PORTAL_REDIS_KEY);
  if (cached) return cached;

  const data = await getCachedPortalData();
  if (data.source === "database") {
    void redisSetJson(PORTAL_REDIS_KEY, data, 120);
  }
  return data;
}

export async function getPublicNewsArticle(slugOrId: string): Promise<NewsItem | null> {
  const staticMatch = NEWS_ITEMS.find((n) => n.slug === slugOrId);
  if (!hasDatabaseConfigured()) {
    return staticMatch ?? null;
  }

  try {
    const row = await db.newsItem.findFirst({
      where: {
        published: true,
        OR: [{ slug: slugOrId }, { id: slugOrId }],
      },
    });
    if (row) {
      return mapDbNews([row])[0];
    }
  } catch {
    // Fall back to static
  }

  return staticMatch ?? null;
}

export type { BilingualText };

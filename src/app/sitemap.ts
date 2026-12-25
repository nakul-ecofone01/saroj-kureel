import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { getPublicPortalData } from "@/lib/portalData";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/about",
    "/constituency",
    "/works",
    "/party-leadership",
    "/gallery",
    "/news",
    "/connect",
    "/contact",
    "/privacy",
    "/disclaimer",
  ];

  const { news } = await getPublicPortalData();
  const now = new Date();
  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_CONFIG.domain}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/news" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/party-leadership" || route === "/connect" ? 0.9 : 0.7,
  }));

  for (const article of news) {
    const parsedDate = new Date(article.date);
    entries.push({
      url: `${SITE_CONFIG.domain}/news/${article.slug}`,
      lastModified: Number.isNaN(parsedDate.getTime()) ? now : parsedDate,
      changeFrequency: "monthly",
      priority: 0.65,
    });
  }

  return entries;
}

import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { NEWS_ITEMS } from "@/data/news";

export default function sitemap(): MetadataRoute.Sitemap {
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

  const now = new Date();
  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_CONFIG.domain}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/news" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/party-leadership" || route === "/connect" ? 0.9 : 0.7,
  }));

  for (const article of NEWS_ITEMS) {
    entries.push({
      url: `${SITE_CONFIG.domain}/news/${article.slug}`,
      lastModified: new Date(article.date),
      changeFrequency: "monthly",
      priority: 0.65,
    });
  }

  return entries;
}

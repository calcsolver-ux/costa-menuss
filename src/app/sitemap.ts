import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { CATEGORIES, ITEMS } from "@/data/menu";
import { GUIDE_ROUTES } from "@/data/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-16");
  const urls = [
    "/",
    ...GUIDE_ROUTES,
    ...CATEGORIES.map((c) => `/menu/${c.slug}/`),
    ...ITEMS.map((i) => `/menu/${i.category}/${i.slug}/`),
  ];
  return urls.map((path) => ({
    url: `${SITE.baseUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/menu/") ? 0.6 : 0.8,
  }));
}

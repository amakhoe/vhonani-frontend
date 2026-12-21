import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { absoluteUrl, pagePath, PAGES } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) =>
    locales.map((lang) => ({
      url: absoluteUrl(pagePath(lang, page)),
      changeFrequency: "monthly" as const,
      priority: page === "/" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l === "pt" ? "pt-MZ" : l, absoluteUrl(pagePath(l, page))])),
      },
    })),
  );
}

import type { MetadataRoute } from "next";
import { locales, localize } from "@/i18n/config";
import { languageUrls, PAGES, SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) =>
    locales.map((lang) => ({
      url: SITE_URL + localize(lang, page),
      alternates: { languages: languageUrls(page) },
    })),
  );
}

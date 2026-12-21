import type { Metadata } from "next";
import { locales, localize, type Locale } from "@/i18n/config";

/** The site's official address: canonical links, the sitemap and share previews all use it. */
export const SITE_URL = "https://vhonanitech.com";
export const SITE_NAME = "Vhonani Tech";

/** Every indexable page, without the language prefix. Add new pages here so they reach the sitemap. */
export const PAGES = ["/", "/services", "/contact"] as const;
export type Page = (typeof PAGES)[number];

/** The same page in each language. "x-default" is the unprefixed address, which picks the visitor's language. */
export const languageUrls = (page: Page) => ({
  ...Object.fromEntries(locales.map((l) => [l, SITE_URL + localize(l, page)])),
  "x-default": SITE_URL + page,
});

const OG_LOCALE: Record<Locale, string> = { pt: "pt_MZ", en: "en_US" };

/** Share preview (app/opengraph-image.png). Listed here because a page's own openGraph replaces the inherited one. */
const SHARE_IMAGE = { url: SITE_URL + "/opengraph-image.png", width: 1200, height: 630, alt: SITE_NAME };

export function pageMetadata(lang: Locale, page: Page, title: string, description: string): Metadata {
  const url = SITE_URL + localize(lang, page);
  return {
    title,
    description,
    // text/markdown: the same page as Markdown, for AI agents (app/api/markdown)
    alternates: { canonical: url, languages: languageUrls(page), types: { "text/markdown": `${url}.md` } },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url,
      locale: OG_LOCALE[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
  };
}

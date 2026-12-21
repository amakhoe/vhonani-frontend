import type { Metadata } from "next";
import { defaultLocale, locales, type Locale } from "@/i18n/config";

/** Public address of the site. Every absolute URL (sitemap, canonical, JSON-LD, llms.txt, MCP) is built from it. */
export const SITE_URL = "https://vhonanitech.com";

/** Every page, without its locale prefix. Add new pages here so the sitemap, llms.txt and Markdown pick them up. */
export const PAGES = ["/", "/services", "/contact"] as const;
export type Page = (typeof PAGES)[number];

export const isPage = (value: string): value is Page => (PAGES as readonly string[]).includes(value);

/** ("en", "/services") → "/en/services", ("pt", "/") → "/pt" */
export const pagePath = (lang: Locale, page: Page) => `/${lang}${page === "/" ? "" : page}`;

/** Markdown copy of a page: ("en", "/") → "/en.md", ("pt", "/services") → "/pt/services.md" */
export const markdownPath = (lang: Locale, page: Page) => `${pagePath(lang, page)}.md`;

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

/** Canonical URL plus the same page in every language, for a page's `metadata.alternates`. */
export function pageAlternates(lang: Locale, page: Page): Metadata["alternates"] {
  return {
    canonical: pagePath(lang, page),
    languages: {
      ...Object.fromEntries(locales.map((l) => [l === "pt" ? "pt-MZ" : l, pagePath(l, page)])),
      "x-default": pagePath(defaultLocale, page),
    },
    types: { "text/markdown": markdownPath(lang, page) },
  };
}

/** The read-only MCP server and its Server Card. */
export const MCP_ENDPOINT = absoluteUrl("/api/mcp");
export const MCP_SERVER_NAME = "com.vhonanitech/site";
export const MCP_SERVER_VERSION = "1.0.0";

import type { Locale } from "@/i18n/config";
import { PAGES, SITE_URL, type Page } from "./seo";

// Site address and page list live in lib/seo.ts; these are the helpers the agent-facing routes build on.
export { PAGES, SITE_URL, type Page };

export const isPage = (value: string): value is Page => (PAGES as readonly string[]).includes(value);

/** ("en", "/services") → "/en/services", ("pt", "/") → "/pt" */
export const pagePath = (lang: Locale, page: Page) => `/${lang}${page === "/" ? "" : page}`;

/** Markdown copy of a page: ("en", "/") → "/en.md", ("pt", "/services") → "/pt/services.md" */
export const markdownPath = (lang: Locale, page: Page) => `${pagePath(lang, page)}.md`;

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

/** The read-only MCP server and its Server Card. */
export const MCP_ENDPOINT = absoluteUrl("/api/mcp");
export const MCP_SERVER_NAME = "com.vhonanitech/site";
export const MCP_SERVER_VERSION = "1.0.0";

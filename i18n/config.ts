// Shared by the proxy, server and client components — keep it free of server-only imports.
export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];

/** Portuguese first: Vhonani Tech is based in Mozambique. */
export const defaultLocale: Locale = "pt";

/** Cookie that remembers the visitor's language choice. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Prefix an internal path with the locale: ("pt", "/contact") → "/pt/contact", ("en", "/") → "/en". */
export const localize = (lang: Locale, href: string) => `/${lang}${href === "/" ? "" : href}`;

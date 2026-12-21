import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, LOCALE_COOKIE, locales, type Locale } from "./i18n/config";
import { isPage } from "./lib/site";

/** Parse an Accept or Accept-Language header into values with their quality, best first. */
function parseQuality(header: string | null) {
  return (header ?? "")
    .split(",")
    .map((part) => {
      const [value, ...params] = part.trim().toLowerCase().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { value, q: q ? Number(q.slice(2)) : 1 };
    })
    .filter((p) => p.value && p.q > 0)
    .sort((a, b) => b.q - a.q);
}

/** Saved choice first, then the browser's Accept-Language, then Portuguese. */
function getLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && hasLocale(saved)) return saved;

  const match = parseQuality(request.headers.get("accept-language"))
    .map((p) => p.value.split("-")[0])
    .find(hasLocale);
  return match ?? defaultLocale;
}

/** True when the client (typically an AI agent) prefers Markdown to HTML. Browsers never ask for it. */
function wantsMarkdown(request: NextRequest) {
  const accepted = parseQuality(request.headers.get("accept"));
  const q = (type: string) => accepted.find((a) => a.value === type)?.q ?? 0;
  return q("text/markdown") > 0 && q("text/markdown") >= q("text/html");
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const prefix = locales.find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));

  // Same URL, Markdown body: serve the page's Markdown copy (app/api/markdown) without a redirect.
  if (wantsMarkdown(request)) {
    const lang = prefix ?? getLocale(request);
    const page = (prefix ? pathname.slice(prefix.length + 1) : pathname).replace(/\/$/, "") || "/";
    if (isPage(page)) {
      const url = request.nextUrl.clone();
      url.pathname = `/api/markdown/${lang}${page === "/" ? "" : page}`;
      return NextResponse.rewrite(url);
    }
  }

  if (prefix) return;

  // e.g. /contact → /pt/contact
  request.nextUrl.pathname = `/${getLocale(request)}${pathname === "/" ? "" : pathname}`;
  const response = NextResponse.redirect(request.nextUrl);
  response.headers.set("Vary", "Accept, Accept-Language, Cookie");
  return response;
}

export const config = {
  // Skip Next internals, API routes and files with an extension (images, favicon, …)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};

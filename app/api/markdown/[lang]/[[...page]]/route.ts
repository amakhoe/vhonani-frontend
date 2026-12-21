import { hasLocale, locales } from "@/i18n/config";
import { pageMarkdown } from "@/lib/content";
import { isPage, PAGES } from "@/lib/site";

// Markdown copy of each page. Reached at /en.md, /pt/services.md, …, or at the page's own URL
// with `Accept: text/markdown` (see proxy.ts and the rewrites in next.config.ts).
export async function generateStaticParams() {
  return locales.flatMap((lang) => PAGES.map((page) => ({ lang, page: page === "/" ? [] : [page.slice(1)] })));
}

export async function GET(_: Request, ctx: RouteContext<"/api/markdown/[lang]/[[...page]]">) {
  const { lang, page: segments = [] } = await ctx.params;
  const page = `/${segments.join("/")}`;
  if (!hasLocale(lang) || !isPage(page)) return new Response("Not found\n", { status: 404 });

  return new Response(pageMarkdown(lang, page), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Language": lang === "pt" ? "pt-MZ" : "en",
      Vary: "Accept",
    },
  });
}

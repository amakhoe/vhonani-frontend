import { dictionaries } from "@/i18n/dictionaries/all";
import { COMPANY_SOCIALS, EMAIL, LEGAL_NAME, PHONE } from "@/lib/company";
import { absoluteUrl, markdownPath, MCP_ENDPOINT, type Page } from "@/lib/site";

// https://llmstxt.org: a short Markdown summary of the site that links its key pages (their Markdown copies).
function build() {
  const { en, pt } = dictionaries;
  const pages = (lang: "en" | "pt", labels: Record<Page, [title: string, note: string]>) =>
    (Object.entries(labels) as [Page, [string, string]][])
      .map(([page, [title, note]]) => `- [${title}](${absoluteUrl(markdownPath(lang, page))}): ${note}`)
      .join("\n");

  return `# ${LEGAL_NAME}

> ${LEGAL_NAME} is a technology company based in Mozambique. It designs and builds custom software, business automation, systems integration, SaaS products and AI agents, and advises companies on artificial intelligence and IT. The site is in Portuguese (default, under /pt) and English (under /en).

- Email: ${EMAIL}
- Phone: ${PHONE}
- Languages: Portuguese, English
- Every page is also available as Markdown: add \`.md\` to its URL, or request it with \`Accept: text/markdown\`.

## Pages (English)

${pages("en", {
  "/": ["Home", en.hero.subtitle],
  "/services": ["Services", en.servicesPage.metaDescription],
  "/contact": ["Contact", en.contactPage.metaDescription],
})}

## Páginas (Português)

${pages("pt", {
  "/": ["Início", pt.hero.subtitle],
  "/services": ["Serviços", pt.servicesPage.metaDescription],
  "/contact": ["Contacto", pt.contactPage.metaDescription],
})}

## For agents

- [MCP server](${MCP_ENDPOINT}): read-only Streamable HTTP endpoint with tools for company information, services, projects, contact details and page content. No authentication.
- [MCP Server Card](${absoluteUrl("/.well-known/mcp/server-card.json")}): connection details for the MCP server.
- [Sitemap](${absoluteUrl("/sitemap.xml")}): every page in both languages.

## Optional

${COMPANY_SOCIALS.map((s) => `- [${s.label}](${s.href}): ${LEGAL_NAME} on ${s.label}`).join("\n")}
`;
}

export function GET() {
  return new Response(build(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries/all";
import { absoluteUrl, pagePath, SITE_URL, type Page } from "./site";

/**
 * JSON-LD for the page itself (WebPage, CollectionPage or ContactPage). The company and the
 * website are described once, in the layout (components/StructuredData.tsx); this node points
 * at them by @id. Rendered by components/JsonLd.tsx.
 */

const PAGE_TYPE: Record<Page, string> = { "/": "WebPage", "/services": "CollectionPage", "/contact": "ContactPage" };

export function structuredData(lang: Locale, page: Page) {
  const d = dictionaries[lang];
  const url = absoluteUrl(pagePath(lang, page));
  const meta: Record<Page, { name: string; description: string }> = {
    "/": { name: d.meta.title, description: d.meta.description },
    "/services": { name: d.servicesPage.metaTitle, description: d.servicesPage.metaDescription },
    "/contact": { name: d.contactPage.metaTitle, description: d.contactPage.metaDescription },
  };

  return {
    "@context": "https://schema.org",
    "@type": PAGE_TYPE[page],
    "@id": `${url}#webpage`,
    url,
    ...meta[page],
    inLanguage: lang,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
  };
}

import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries/all";
import { COMPANY_NAME, COMPANY_SOCIALS, COUNTRY, EMAIL, LEGAL_NAME, PHONE } from "./company";
import { servicesList } from "./content";
import { absoluteUrl, pagePath, SITE_URL, type Page } from "./site";

/**
 * JSON-LD (schema.org) for a page: the company (Organization, with its services, founders and
 * social profiles), the website, and the page itself. Rendered by components/JsonLd.tsx.
 */

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const inLanguage = (lang: Locale) => (lang === "pt" ? "pt-MZ" : "en");

const PAGE_TYPE: Record<Page, string> = { "/": "WebPage", "/services": "CollectionPage", "/contact": "ContactPage" };

export function structuredData(lang: Locale, page: Page) {
  const d = dictionaries[lang];
  const url = absoluteUrl(pagePath(lang, page));
  const telephone = PHONE.replace(/\s/g, "");
  const pageMeta: Record<Page, { name: string; description: string }> = {
    "/": { name: d.meta.title, description: d.meta.description },
    "/services": { name: d.servicesPage.metaTitle, description: d.servicesPage.metaDescription },
    "/contact": { name: d.contactPage.metaTitle, description: d.contactPage.metaDescription },
  };

  const organization = {
    "@type": "Organization",
    "@id": ORG_ID,
    name: COMPANY_NAME,
    legalName: LEGAL_NAME,
    url: SITE_URL,
    description: d.meta.description,
    email: EMAIL,
    telephone,
    address: { "@type": "PostalAddress", addressCountry: COUNTRY },
    areaServed: { "@type": "Country", name: d.contactPage.location },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: EMAIL,
      telephone,
      availableLanguage: ["Portuguese", "English"],
      url: absoluteUrl(pagePath(lang, "/contact")),
    },
    founder: d.founders.people.map((p) => ({ "@type": "Person", name: p.name, jobTitle: p.role })),
    sameAs: COMPANY_SOCIALS.map((s) => s.href),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: d.servicesPage.eyebrow,
      url: absoluteUrl(pagePath(lang, "/services")),
      itemListElement: servicesList(lang).map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.description, url: s.url, provider: { "@id": ORG_ID } },
      })),
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: COMPANY_NAME,
    inLanguage: ["pt-MZ", "en"],
    publisher: { "@id": ORG_ID },
  };

  const webPage = {
    "@type": PAGE_TYPE[page],
    "@id": `${url}#webpage`,
    url,
    ...pageMeta[page],
    inLanguage: inLanguage(lang),
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
  };

  return { "@context": "https://schema.org", "@graph": [organization, website, webPage] };
}

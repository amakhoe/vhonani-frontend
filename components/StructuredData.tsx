import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { COMPANY_SOCIALS, EMAIL, PHONE } from "@/lib/company";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

/** Describes the company, its services and the site to search engines (schema.org). Not visible on the page. */
export default function StructuredData({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const organization = `${SITE_URL}/#organization`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organization,
        name: SITE_NAME,
        legalName: "Vhonani Tech, Lda",
        url: SITE_URL,
        logo: `${SITE_URL}/icon.png`,
        description: dict.meta.description,
        email: EMAIL,
        telephone: PHONE,
        address: { "@type": "PostalAddress", addressCountry: "MZ" },
        sameAs: COMPANY_SOCIALS.map((s) => s.href),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: EMAIL,
          telephone: PHONE,
          availableLanguage: ["pt", "en"],
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: dict.services.eyebrow,
          itemListElement: dict.services.items.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.description },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: lang,
        publisher: { "@id": organization },
      },
    ],
  };

  // "<" is escaped so no text can close the script tag
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

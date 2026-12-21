import type { Locale } from "@/i18n/config";
import type { Page } from "@/lib/site";
import { structuredData } from "@/lib/structured-data";

/** Structured data (JSON-LD) for this page; the company and site are in StructuredData (layout). */
export default function JsonLd({ lang, page }: { lang: Locale; page: Page }) {
  return (
    <script
      type="application/ld+json"
      // `<` escaped so the JSON can never close the script tag early
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(lang, page)).replace(/</g, "\\u003c") }}
    />
  );
}

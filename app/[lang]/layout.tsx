import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "../globals.css";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import GlassCursor from "@/components/GlassCursor";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import StructuredData from "@/components/StructuredData";
import WebMcpTools from "@/components/WebMcpTools";
import { locales } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { agentData } from "@/lib/content";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

// Text and headings (variable: every weight in one file)
const aspekta = localFont({
  src: "../fonts/aspekta.woff2",
  weight: "100 900",
  variable: "--font-aspekta",
  display: "swap",
});

// Labels, numbers and other technical details
const firaMono = localFont({
  src: [
    { path: "../fonts/fira-mono-400.woff2", weight: "400" },
    { path: "../fonts/fira-mono-500.woff2", weight: "500" },
    { path: "../fonts/fira-mono-700.woff2", weight: "700" },
  ],
  variable: "--font-fira-mono",
  display: "swap",
  adjustFontFallback: false,
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Browser bar in the site's sand colour on phones
export const viewport: Viewport = { themeColor: "#f0ebe5", colorScheme: "light" };

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getDictionary();
  // Each page sets its own canonical URL and language versions (pageMetadata in lib/seo.ts)
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: "Vhonani Tech, Lda",
    category: "technology",
    // Stops iPhones from turning numbers in the text into blue phone links
    formatDetection: { telephone: false },
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await getLocale();
  const dict = await getDictionary();

  return (
    <html
      lang={lang === "pt" ? "pt-MZ" : "en"}
      className={`${aspekta.variable} ${firaMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <StructuredData lang={lang} dict={dict} />
        <SmoothScroll />
        <WebMcpTools lang={lang} data={agentData(lang)} />
        <Navbar lang={lang} dict={dict.nav} homeLabel={dict.logo.homeLabel} />
        {children}
        <Cta />
        <Footer />
        <GlassCursor />
      </body>
    </html>
  );
}

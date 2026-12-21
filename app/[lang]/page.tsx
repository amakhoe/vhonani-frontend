import type { Metadata } from "next";
import About from "@/components/About";
import Founders from "@/components/Founders";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import WhyVhonani from "@/components/WhyVhonani";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getDictionary();
  return pageMetadata(await getLocale(), "/", meta.title, meta.description);
}

export default async function Home() {
  const lang = await getLocale();
  const dict = await getDictionary();

  return (
    <main className="flex flex-1 flex-col">
      <JsonLd lang={lang} page="/" />
      <Hero dict={dict.hero} />
      <About dict={dict.about} />
      <Services dict={dict.services} />
       <Process dict={dict.process} />
      <Projects />
    </main>
  );
}

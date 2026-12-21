import About from "@/components/About";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import WhyVhonani from "@/components/WhyVhonani";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";

export default async function Home() {
  const lang = await getLocale();
  const dict = await getDictionary();

  return (
    <main className="flex flex-1 flex-col">
      <Hero dict={dict.hero} />
      <About lang={lang} dict={dict.about} />
      <Services />
      <Projects />
      <WhyVhonani dict={dict.why} />
    </main>
  );
}

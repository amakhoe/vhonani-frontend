import About from "@/components/About";
import Founders from "@/components/Founders";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import WhyVhonani from "@/components/WhyVhonani";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function Home() {
  const dict = await getDictionary();

  return (
    <main className="flex flex-1 flex-col">
      <Hero dict={dict.hero} />
      <About dict={dict.about} />
      <Services dict={dict.services} />
       <Process dict={dict.process} />
      <Projects />
    </main>
  );
}

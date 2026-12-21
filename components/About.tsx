import type { Dictionary } from "@/i18n/dictionaries/en";
import ScrollText from "./ScrollText";
import SectionLabel from "./SectionLabel";

/** Who we are: one large statement that lights up on scroll. */
export default function About({ dict }: { dict: Dictionary["about"] }) {
  return (
    <section id="about" className="parallax w-full overflow-clip bg-[#171715] px-4 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:pt-24 lg:pb-36">
      <SectionLabel text={dict.eyebrow} dot="bg-white" line="bg-white/20" />

      <div className="parallax-drift [--drift:5rem]">
        <ScrollText
          text={dict.text}
          dim={0.45}
          className="mx-auto mt-14 max-w-[84rem] text-center text-balance text-[clamp(1.5rem,2.6vw,2.625rem)] leading-[1.12] font-medium tracking-[-0.015em] sm:mt-20 lg:mt-24"
        />
      </div>
    </section>
  );
}

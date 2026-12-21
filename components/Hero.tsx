import type { Dictionary } from "@/i18n/dictionaries/en";
import CallButton from "./CallButton";
import TextReveal from "./TextReveal";

/** Large headline whose words rise in one after the other, with the statement and button on the right. */
export default function Hero({ dict }: { dict: Dictionary["hero"] }) {
  return (
    <section className="parallax w-full overflow-clip bg-white px-4 pt-36 pb-16 text-ink sm:px-8 sm:pt-44 sm:pb-20 lg:px-12 lg:pt-52">
      <div className="parallax-sink grid items-end gap-x-8 gap-y-10 lg:grid-cols-3">
        <TextReveal
          as="h1"
          onLoad
          text={dict.titleLines}
          delay={100}
          className="text-[clamp(2.5rem,6.25vw,7rem)] leading-[0.93] font-medium tracking-[-0.03em] lg:col-span-2"
        />

        <div className="parallax-sink [--drift:5rem]">
          <div className="animate-[fade-in_1.1s_cubic-bezier(0.16,1,0.3,1)_0.7s_both] motion-reduce:animate-none">
            <p className="mb-8 max-w-[29rem] text-base leading-[1.4] lg:text-lg">{dict.subtitle}</p>
            <CallButton label={dict.cta} href="#contact" />
          </div>
        </div>
      </div>
    </section>
  );
}

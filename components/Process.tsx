import type { Dictionary } from "@/i18n/dictionaries/en";
import Reveal from "./Reveal";
import ScrollText from "./ScrollText";
import SectionLabel from "./SectionLabel";
import TextReveal from "./TextReveal";

// Each column arrives from a little further down than the one before
const RISE = ["[--drift:2rem]", "[--drift:6rem]", "[--drift:10rem]"];

/** How we work: large heading, a statement that lights up on scroll, and three numbered steps. */
export default function Process({ dict }: { dict: Dictionary["process"] }) {
  return (
    <section id="process" className="parallax w-full overflow-clip bg-ink px-4 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <SectionLabel text={dict.eyebrow} line="bg-white/15" />

      <TextReveal
        as="h2"
        text={dict.title}
        className="mt-10 text-[clamp(2.25rem,5vw,4.75rem)] leading-[1.05] font-medium tracking-[-0.03em] sm:mt-14"
      />

      <div className="parallax-drift">
        <ScrollText
          text={dict.text}
          dim={0.45}
          className="mt-8 max-w-[54rem] text-[clamp(1.375rem,2.6vw,2.5rem)] leading-[1.15] font-medium tracking-[-0.02em] sm:mt-12"
        />
      </div>

      <ol className="parallax mt-16 grid gap-x-8 gap-y-12 sm:mt-24 md:grid-cols-3">
        {dict.steps.map((step, i) => (
          <li key={step.title} className={`parallax-rise border-t border-white/15 pt-8 md:pt-14 ${RISE[i]}`}>
            <Reveal delay={i * 110}>
              <span aria-hidden="true" className="block text-[clamp(3rem,5vw,4.75rem)] leading-none font-medium tracking-[-0.04em]">
                0{i + 1}.
              </span>
              <h3 className="mt-6 text-xl font-medium tracking-[-0.01em] md:mt-8 md:text-2xl">{step.title}</h3>
              <p className="mt-4 max-w-md text-[15px] leading-[1.45] text-white/60 md:mt-6 lg:text-lg lg:leading-[1.4]">{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

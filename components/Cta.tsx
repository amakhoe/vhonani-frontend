import { getDictionary } from "@/i18n/get-dictionary";
import CallButton from "./CallButton";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";

/** Closing call to action. Every "contact" link on the site scrolls here. */
export default async function Cta() {
  const { cta: t } = await getDictionary();

  return (
    <section id="contact" className="parallax w-full overflow-clip bg-ink px-4 py-24 text-white sm:px-8 sm:py-32 lg:px-12 lg:py-44">
      <div className="parallax-under">
        <TextReveal
          as="h2"
          text={t.title}
          className="max-w-[56rem] text-[clamp(2.25rem,5vw,4.75rem)] leading-[1.05] font-medium tracking-[-0.03em] text-balance"
        />
        <Reveal delay={250}>
          <div className="mt-12 flex flex-col items-start gap-8 sm:mt-20 xl:flex-row xl:items-center xl:gap-16">
            <CallButton label={t.button} tone="large" />
            <ul className="flex flex-col gap-x-4 gap-y-2 font-mono text-[13px] tracking-[0.08em] text-white/60 uppercase sm:flex-row sm:flex-wrap">
              {t.notes.map((note) => (
                <li key={note} className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="size-1 rounded-full bg-accent" />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

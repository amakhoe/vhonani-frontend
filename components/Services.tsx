import Link from "next/link";
import { localize } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import LightRibbons from "./LightRibbons";
import Reveal from "./Reveal";

export default async function Services() {
  const lang = await getLocale();
  const { services: t } = await getDictionary();

  return (
    <section id="services" className="w-full bg-white p-2 sm:p-4">
      <div className="relative isolate overflow-hidden rounded-2xl bg-ink px-4 py-16 sm:px-8 sm:py-20 lg:px-12">
        <LightRibbons className="-z-10" />

        {/* Heading */}
        <Reveal className="text-center">
          <p className="text-[13px] text-white/60">{t.eyebrow}</p>
          <h2 className="mt-3 text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight font-medium tracking-[-0.03em] text-balance text-white/55">
            {t.title.split("*").map((part, i) =>
              i % 2 ? (
                <span key={i} className="text-white">
                  {part}
                </span>
              ) : (
                part
              ),
            )}
          </h2>
        </Reveal>

        {/* Cards: pointing at (or tabbing to) one lights it up and dims the others */}
        <ul className="group/list mx-auto mt-12 grid max-w-384 gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {t.items.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={(i % 3) * 110} className="h-full">
                <Link
                  href={localize(lang, "/services")}
                  className="group/card relative flex h-full min-h-64 flex-col rounded-md bg-ink/55 p-6 outline-none transition-colors duration-300 hover:bg-[#1b2530]/95 focus-visible:bg-[#1b2530]/95 sm:p-8 lg:min-h-75"
                >
                  {/* Dashed outline (SVG, so the dashes can be longer than CSS allows) */}
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 size-full overflow-visible text-white/20 transition-colors duration-300 group-hover/card:text-white/60 group-focus-visible/card:text-white/60"
                  >
                    <rect width="100%" height="100%" rx="6" fill="none" stroke="currentColor" strokeDasharray="8 6" />
                  </svg>

                  <div className="flex flex-1 flex-col text-white opacity-80 transition-opacity duration-300 group-has-[a:focus-visible]/list:opacity-40 group-has-[a:hover]/list:opacity-40 group-hover/card:opacity-100! group-focus-visible/card:opacity-100!">
                    <p className="text-[12px] font-medium">
                      {t.itemLabel} {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-6 text-[22px] leading-[1.15] font-medium tracking-[-0.025em] text-balance">{s.title}</h3>
                    <p className="mt-6 max-w-sm text-[14px] leading-normal text-white/85">{s.description}</p>
                    <ul className="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-10 text-[12px] font-medium">
                      {s.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

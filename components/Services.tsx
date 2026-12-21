import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { localize } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import Reveal from "./Reveal";

const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

// Line icons keyed by the service id used in the dictionary (servicesPage.items).
const ICONS: Record<string, ReactNode> = {
  web: (
    <svg {...iconProps}>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M3 8h18M9.5 12.5 8 14l1.5 1.5M14.5 12.5 16 14l-1.5 1.5" />
      <path d="M8 21h8" />
    </svg>
  ),
  mobile: (
    <svg {...iconProps}>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </svg>
  ),
  cloud: (
    <svg {...iconProps}>
      <path d="M7 18.5h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.1 4.75 4.75 0 0 0 7 18.5Z" />
      <path d="M12 11v5M9.8 13.2 12 11l2.2 2.2" />
    </svg>
  ),
  consulting: (
    <svg {...iconProps}>
      <path d="M4 19.5V14M9.33 19.5V10M14.67 19.5V12.5M20 19.5V6" />
      <path d="m4 9.5 5.33-4 5.34 3L20 3.5" />
    </svg>
  ),
};

export default async function Services() {
  const lang = await getLocale();
  const { services: t, servicesPage } = await getDictionary();

  return (
    <section
      id="services"
      className="relative isolate w-full overflow-hidden bg-ink px-4 py-20 sm:px-8 sm:py-24 lg:px-12"
    >
      {/* Background: abstract blue/grey shapes (Unsplash, photo mvV6RcAFNZo — free licence) */}
      <Image
        src="/services/services-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      {/* Ink overlay so the white heading and cards stay readable */}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-ink/85 via-ink/45 to-ink/70"
      />

      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-white/70 backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              {t.eyebrow}
            </span>
            <h2 className="mt-5 text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-medium tracking-[-0.02em] text-white">
              {t.title}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/65 sm:text-base">{t.subtitle}</p>
          </div>
          <Link
            href={localize(lang, "/services")}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:self-auto"
          >
            {t.all}
            <span aria-hidden="true">→</span>
          </Link>
        </Reveal>

        {/* Cards */}
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {servicesPage.items.map((s, i) => (
            <li key={s.id}>
              <Reveal delay={i * 110} className="h-full">
                <Link
                  href={localize(lang, `/services#${s.id}`)}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/60 bg-white/95 p-7 backdrop-blur-md transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_24px_50px_-20px_rgba(10,132,255,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:hover:translate-y-0"
                >
                  {/* Soft blue glow that appears on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="relative flex items-start justify-between">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-accent-soft text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                      {ICONS[s.id]}
                    </span>
                    <span className="font-mono text-[12px] text-zinc-400">{String(i + 1).padStart(2, "0")}</span>
                  </div>

                  <h3 className="relative mt-8 text-[19px] font-medium tracking-[-0.01em] text-ink">{s.title}</h3>
                  <p className="relative mt-3 text-[15px] leading-relaxed text-zinc-500">{s.description}</p>

                  <ul className="relative mt-6 space-y-2 border-t border-zinc-100 pt-5">
                    {s.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[14px] text-zinc-600">
                        <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <span className="relative mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-medium text-ink transition-colors group-hover:text-accent">
                    {t.more}
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

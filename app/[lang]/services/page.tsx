import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedBackground from "@/components/AnimatedBackground";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import TextReveal from "@/components/TextReveal";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { servicesPage: t } = await getDictionary();
  return pageMetadata(await getLocale(), "/services", t.metaTitle, t.metaDescription);
}

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 shrink-0 text-accent">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

// Process cards: each arrives from a little further down than the one before
const RISE = ["[--drift:2rem]", "[--drift:4rem]", "[--drift:6rem]", "[--drift:8rem]"];

// Staggered entrance (written out in full so Tailwind can detect the classes)
const FADE_IN = {
  0: "motion-safe:animate-[hero-in_900ms_cubic-bezier(.2,.7,.2,1)_both]",
  120: "motion-safe:animate-[hero-in_900ms_cubic-bezier(.2,.7,.2,1)_120ms_both]",
  240: "motion-safe:animate-[hero-in_900ms_cubic-bezier(.2,.7,.2,1)_240ms_both]",
  360: "motion-safe:animate-[hero-in_900ms_cubic-bezier(.2,.7,.2,1)_360ms_both]",
  480: "motion-safe:animate-[hero-in_900ms_cubic-bezier(.2,.7,.2,1)_480ms_both]",
};
const fadeIn = (delay: keyof typeof FADE_IN) => FADE_IN[delay];

export default async function ServicesPage() {
  const lang = await getLocale();
  const { servicesPage: t } = await getDictionary();
  const contact = "#contact"; // the call to action above the footer

  return (
    <main className="flex flex-1 flex-col">
      <JsonLd lang={lang} page="/services" />
      {/* ---------- Hero with animated background ---------- */}
      <section className="parallax relative isolate flex min-h-[82svh] w-full items-center overflow-clip px-4 pb-20 pt-32 sm:px-8 lg:px-12">
        <AnimatedBackground />

        <div className="parallax-sink mx-auto flex max-w-4xl flex-col items-center text-center">
          <span className={`inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[12px] font-medium text-white/80 backdrop-blur-md ${fadeIn(0)}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(10,132,255,0.9)]" />
            {t.eyebrow}
          </span>
          <h1 className={`mt-6 text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.05] font-medium tracking-[-0.035em] text-balance text-white ${fadeIn(120)}`}>
            {t.title}
          </h1>
          <p className={`mt-6 max-w-2xl text-[15px] leading-relaxed text-white/70 sm:text-[17px] ${fadeIn(240)}`}>
            {t.subtitle}
          </p>
          <div className={`mt-10 flex flex-wrap items-center justify-center gap-3 ${fadeIn(360)}`}>
            <Link
              href={contact}
              className="group inline-flex items-center gap-2 rounded-full bg-accent-hover px-6 py-3 text-[13px] font-semibold text-white shadow-lg shadow-accent-hover/30 transition hover:shadow-xl hover:shadow-accent-hover/40"
            >
              {t.primaryCta}
              <ArrowRight />
            </Link>
            <a
              href="#list"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-[13px] font-semibold text-white backdrop-blur-md transition hover:bg-white/10"
            >
              {t.secondaryCta}
            </a>
          </div>

          {/* Quick jump to each service */}
          <ul className={`mt-12 flex flex-wrap justify-center gap-2 ${fadeIn(480)}`}>
            {t.items.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="block rounded-full border border-white/10 px-4 py-1.5 text-[12px] text-white/60 transition hover:border-accent/60 hover:text-white"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section id="list" className="w-full scroll-mt-16 bg-white px-4 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-20 lg:gap-28">
          {t.items.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <div className="parallax relative aspect-4/3 overflow-clip rounded-3xl bg-zinc-100">
                  <div className="parallax-image absolute inset-0">
                    <Image
                      src={`/services/${s.id}.jpg`}
                      alt={s.alt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <span className="font-mono text-[13px] font-medium tracking-wider text-accent-hover">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <TextReveal as="h2" text={s.title} className="mt-3 text-[clamp(1.6rem,2.6vw,2.25rem)] leading-tight font-medium tracking-[-0.02em] text-ink" />
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-zinc-600">{s.description}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-[14px] text-zinc-700">
                      <Check />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={contact}
                  className="group mt-8 inline-flex items-center gap-2 rounded-full border border-zinc-200 px-5 py-2.5 text-[13px] font-semibold text-ink transition hover:border-accent hover:text-accent-hover"
                >
                  {t.itemCta}
                  <ArrowRight />
                </Link>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section
        className="parallax w-full overflow-clip bg-ink px-4 py-20 sm:px-8 sm:py-24 lg:px-12"
        style={{
          backgroundImage: "radial-gradient(rgba(240,235,229,0.07) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      >
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="font-mono text-[12px] font-medium uppercase tracking-wider text-accent">{t.processEyebrow}</span>
          <TextReveal as="h2" text={t.processTitle} className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-medium tracking-[-0.02em] text-white" />
        </Reveal>

        <ol className="mx-auto mt-14 grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step, i) => (
            <li key={step.title} className={`parallax-rise ${RISE[i]}`}>
              <Reveal delay={i * 110} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/3 p-7 transition-colors hover:border-accent/40">
                  <span
                    aria-hidden="true"
                    className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/0 blur-2xl transition-colors duration-500 group-hover:bg-accent/25"
                  />
                  <span className="font-mono text-[40px] leading-none font-medium text-white/15">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 text-[20px] font-medium text-white">{step.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-white/60">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}

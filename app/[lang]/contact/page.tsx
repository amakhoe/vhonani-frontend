import type { Metadata } from "next";
import type { ReactNode } from "react";
import CallButton from "@/components/CallButton";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import TextReveal from "@/components/TextReveal";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { COMPANY_SOCIALS, EMAIL, PHONE } from "@/lib/company";
import { pageAlternates } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { contactPage: t } = await getDictionary();
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: pageAlternates(await getLocale(), "/contact"),
  };
}

const LINK = "transition-colors hover:text-accent-hover";

export default async function ContactPage() {
  const lang = await getLocale();
  const { contactPage: t } = await getDictionary();

  const details: { label: string; value: ReactNode }[] = [
    { label: t.emailLabel, value: <a href={`mailto:${EMAIL}`} className={LINK}>{EMAIL}</a> },
    { label: t.phoneLabel, value: <a href={`tel:${PHONE.replace(/\s/g, "")}`} className={LINK}>{PHONE}</a> },
    { label: t.locationLabel, value: t.location },
    {
      label: t.socialLabel,
      value: (
        <span className="flex flex-wrap gap-x-5">
          {COMPANY_SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={LINK}>
              {s.label}
            </a>
          ))}
        </span>
      ),
    },
  ];

  return (
    <main className="flex flex-1 flex-col">
      <JsonLd lang={lang} page="/contact" />
      <section className="w-full bg-white px-4 pt-10 pb-20 text-ink sm:px-8 sm:pb-28 lg:px-12 lg:pt-16">
        <SectionLabel text={t.eyebrow} />

        <div className="mt-10 grid gap-x-8 gap-y-6 sm:mt-14 lg:grid-cols-3">
          <TextReveal
            as="h1"
            onLoad
            text={t.title}
            className="text-[clamp(2.25rem,5vw,4.75rem)] leading-[1.02] font-medium tracking-[-0.03em] lg:col-span-2"
          />
          <Reveal delay={200}>
            <p className="max-w-md text-base leading-[1.4] lg:text-lg">{t.subtitle}</p>
          </Reveal>
        </div>

        <Reveal delay={300}>
          <address className="mt-14 not-italic sm:mt-20">
            <dl className="grid border-t border-zinc-200 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
              {details.map((d) => (
                <div key={d.label} className="border-b border-zinc-200 py-6">
                  <dt className="font-mono text-[13px] tracking-[0.08em] text-zinc-500 uppercase">{d.label}</dt>
                  <dd className="mt-3 text-lg font-medium tracking-[-0.01em] break-words sm:text-xl">{d.value}</dd>
                </div>
              ))}
            </dl>
          </address>
          <div className="mt-12">
            <CallButton label={t.button} />
          </div>
        </Reveal>
      </section>
    </main>
  );
}

import Link from "next/link";
import { localize } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { COMPANY_SOCIALS, EMAIL, PHONE } from "@/lib/company";
import CallButton from "./CallButton";
import LanguageSwitch from "./LanguageSwitch";
import Wordmark from "./Wordmark";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default async function Footer() {
  const lang = await getLocale();
  const { footer: t } = await getDictionary();
  // "/#projects" → "/pt#projects"
  const to = (href: string) => (href.startsWith("/#") ? localize(lang, "/") + href.slice(1) : localize(lang, href));

  return (
    <footer className="w-full bg-white px-4 pb-10 text-ink sm:px-8 lg:px-12 lg:pb-14">
      <Wordmark />

      <div className="mt-10 grid gap-x-8 gap-y-10 lg:mt-16 lg:grid-cols-4">
        <nav aria-label={t.navLabel} className="lg:col-span-3">
          <ul className="grid grid-cols-2 gap-x-4 sm:grid-cols-3 sm:gap-x-8">
            {t.links.map((l) => (
              <li key={l.href}>
                <Link
                  href={to(l.href)}
                  className="block border-b border-zinc-200 py-5 text-lg font-medium tracking-[-0.01em] transition-colors hover:border-accent hover:text-accent-hover sm:text-2xl"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="flex flex-col items-start gap-2 not-italic lg:pt-3">
          <CallButton label={t.cta} />
          <a href={`mailto:${EMAIL}`} className="mt-5 text-lg font-medium tracking-[-0.01em] transition-colors hover:text-accent-hover xl:text-2xl">
            {EMAIL}
          </a>
          <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="text-base text-zinc-600 transition-colors hover:text-accent-hover">
            {PHONE}
          </a>
        </address>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 lg:mt-16">
        <p className="text-base text-zinc-700">{t.based}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {COMPANY_SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base text-zinc-700 transition-colors hover:text-accent-hover"
            >
              {s.label}
            </a>
          ))}
          <LanguageSwitch lang={lang} label={t.english} />
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 font-mono text-[12px] tracking-[0.08em] uppercase sm:text-[13px] lg:mt-14">
        <p>
          © Vhonani Tech, Lda <CopyrightYear />. {t.rights}.
        </p>
        <ul className="flex divide-x divide-ink">
          {t.legalLinks.map((l) => (
            <li key={l.href} className="px-4 leading-none first:pl-0 last:pr-0">
              <Link href={to(l.href)} className="transition-colors hover:text-accent-hover">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

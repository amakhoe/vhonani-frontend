import { ArrowUpRight } from "lucide-react";
import { Inter } from "next/font/google";
import Link from "next/link";
import type { CSSProperties } from "react";
import { localize } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { FooterStage, FooterVideo } from "./FooterMotion";
import { SOCIAL_GLYPHS, WORDMARK } from "./footerPaths";

/*
 * Desktop is a 1326 × 1186 composition. Inside the footer, --spacing is set to --u (1 reference
 * unit), so `desk:left-72` means "72 units". The `desk:` variant is defined in globals.css.
 * Below it, the same content flows as a normal one-screen column with Tailwind's usual spacing.
 */

// Inter with its optical-size axis: opsz 32 is the "Inter Display" cut
const interDisplay = Inter({ variable: "--font-inter-display", subsets: ["latin"], axes: ["opsz"], display: "swap" });

const MEDIA = "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P";
const PLATE = `${MEDIA}/4a917d4c-123f-4b68-8125-b201961b7791.jpg`;
const VIDEO = `${MEDIA}/a8f60da5-538f-403a-a812-6be0f098e319.mp4`;

const EMAIL = "info@vhonanitech.com";

// TODO: replace with the company's real profile addresses
const SOCIALS = [
  { label: "X", href: "https://x.com", d: SOCIAL_GLYPHS.x },
  { label: "Instagram", href: "https://instagram.com", d: SOCIAL_GLYPHS.instagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/vhonani-tech/home/?viewAsMember=true", d: SOCIAL_GLYPHS.linkedin },
  { label: "Dribbble", href: "https://dribbble.com", d: SOCIAL_GLYPHS.dribbble },
  { label: "Behance", href: "https://www.facebook.com/p/Vhonani-Tech-61577583570423/", d: SOCIAL_GLYPHS.behance },
];

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const LINK =
  "font-light text-[#AFCAF3] transition-colors hover:text-[#2EF0FD] focus-visible:text-[#2EF0FD] text-[15px] desk:text-[max(13px,calc(21.6*var(--u)))]";
const HEADING = "font-medium text-white text-lg desk:text-[max(16px,calc(28*var(--u)))] desk:leading-[calc(39*var(--u))]";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

/** The name as one vector path: horizontal on small screens, reading bottom to top on desktop. */
function Wordmark({ vertical = false }: { vertical?: boolean }) {
  const { width, ascent, descent, d } = WORDMARK;
  const id = vertical ? "foot-word-v" : "foot-word-h";
  const height = ascent + descent;
  return (
    <svg
      aria-hidden="true"
      viewBox={vertical ? `${-ascent} ${-width} ${height} ${width}` : `0 ${-ascent} ${width} ${height}`}
      className="foot-rise block size-full"
      style={delay(0)}
    >
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={width} y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#1DB6FC" />
          <stop offset="0.5" stopColor="#44F4FD" />
          <stop offset="1" stopColor="#19DAFD" />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#${id})`} transform={vertical ? "rotate(-90)" : undefined} />
    </svg>
  );
}

export default async function Footer() {
  const lang = await getLocale();
  const { footer: t } = await getDictionary();
  // "/#projects" → "/pt#projects"
  const to = (href: string) => (href.startsWith("/#") ? localize(lang, "/") + href.slice(1) : localize(lang, href));

  const columns = [
    { title: t.important, links: t.importantLinks, className: "desk:left-859", d: 0.45 },
    { title: t.legal, links: t.legalLinks, className: "desk:left-1078", d: 0.55 },
  ];

  return (
    <FooterStage
      className={`${interDisplay.variable} @container relative w-full scroll-mt-[-64px] bg-[#00071A] [font-family:var(--font-inter-display),sans-serif] text-white [font-variation-settings:'opsz'_32]`}
    >
      <div className="relative flex min-h-svh flex-col overflow-hidden [--u:max(0.5px,min(100cqw/1326,clamp(1px,100cqw/2200,1.16px),100svh/1186))] desk:block desk:min-h-[max(100svh,calc(1186*var(--u)))] desk:[--spacing:var(--u)]">
        {/* Sky: continues the top row of the glow image on screens taller than the composition */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 hidden h-[calc(100%-1186*var(--u)+1px)] bg-[linear-gradient(to_right,#2A70F9,#0C40D2,#126FF3,#57E3FC,#64E4FC)] desk:block"
        />

        {/* Glow: still image with the video loop on top */}
        <div
          aria-hidden="true"
          className="relative min-h-28 flex-1 mask-[linear-gradient(to_bottom,#000_82%,transparent)] desk:absolute desk:inset-x-0 desk:bottom-628 desk:h-558"
        >
          <div
            className="absolute inset-0 bg-cover bg-bottom desk:bg-size-[100%_100%]"
            style={{ backgroundImage: `url(${PLATE})` }}
          />
          <FooterVideo src={VIDEO} className="absolute inset-0 size-full object-cover object-bottom desk:object-fill" />
        </div>

        {/* Full-bleed lines: the arc and the dashed rule */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1326 1186"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1186 w-full desk:block"
        >
          <defs>
            <linearGradient id="foot-arc" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1326" y2="0">
              <stop offset="0" stopColor="#2A6DFC" />
              <stop offset="1" stopColor="#3FD0FF" />
            </linearGradient>
          </defs>
          <path
            d="M0,143 Q663,503.5 1326,334"
            fill="none"
            stroke="url(#foot-arc)"
            vectorEffect="non-scaling-stroke"
            style={{ strokeWidth: "calc(1.6 * var(--u))" }}
          />
          <path d="M0,964 H1326" stroke="#2A74E8" strokeOpacity="0.4" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />
        </svg>

        {/* Content frame */}
        <div className="relative flex flex-col gap-6 px-6 pb-6 sm:px-10 desk:absolute desk:bottom-0 desk:left-1/2 desk:block desk:h-1186 desk:w-1326 desk:-translate-x-1/2 desk:p-0">
          {/* Glass ring and the two hairlines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1326 1186"
            className="pointer-events-none absolute inset-0 hidden size-full overflow-visible desk:block"
          >
            <defs>
              <radialGradient id="foot-glass">
                <stop offset="0" stopColor="#00071A" stopOpacity="0.72" />
                <stop offset="0.7" stopColor="#02143F" stopOpacity="0.55" />
                <stop offset="1" stopColor="#0B4BD0" stopOpacity="0.4" />
              </radialGradient>
              <linearGradient id="foot-rim" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#1A55F0" />
                <stop offset="0.55" stopColor="#2FA8FF" />
                <stop offset="1" stopColor="#8AF0FF" />
              </linearGradient>
              <linearGradient id="foot-hair" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#2A74E8" stopOpacity="0" />
                <stop offset="0.35" stopColor="#2A74E8" stopOpacity="0.4" />
                <stop offset="1" stopColor="#2A74E8" stopOpacity="0.4" />
              </linearGradient>
              <filter id="foot-blur" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" />
              </filter>
            </defs>
            <rect x="472.5" y="440" width="1" height="524" fill="url(#foot-hair)" />
            <rect x="761.5" y="440" width="1" height="524" fill="url(#foot-hair)" />
            <circle cx="780.7" cy="351.5" r="78" fill="none" stroke="url(#foot-rim)" strokeWidth="6" filter="url(#foot-blur)" />
            <circle cx="780.7" cy="351.5" r="78" fill="url(#foot-glass)" stroke="url(#foot-rim)" strokeWidth="2.4" />
          </svg>

          {/* Wordmark */}
          <div className="-mt-[12cqw] overflow-hidden border-b border-[#2A74E8]/40 desk:hidden">
            <Wordmark />
          </div>
          <div className="absolute top-454 left-[calc(577.6*var(--u))] hidden h-[calc(447.7*var(--u))] w-[calc(91.3*var(--u))] overflow-hidden desk:block">
            <Wordmark vertical />
          </div>

          {/* Main block */}
          <div className="grid gap-7 sm:grid-cols-[1.2fr_1fr] sm:gap-10 desk:contents">
            <div className="flex flex-col gap-5 desk:contents">
              <h2 className="[font-family:inherit] text-2xl leading-[1.3] font-medium desk:absolute desk:top-569.5 desk:left-72 desk:text-[max(16px,calc(29*var(--u)))] desk:leading-[max(21px,calc(39*var(--u)))]">
                {t.headline.map((line, i) => (
                  <span key={line} className="block overflow-hidden whitespace-nowrap">
                    <span className="foot-rise block" style={delay(0.25 + i * 0.08)}>
                      {line}{" "}
                    </span>
                  </span>
                ))}
              </h2>

              <div className="foot-up desk:absolute desk:top-703 desk:left-73" style={delay(0.65)}>
                <a
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.cta)}`}
                  className="group/cta inline-flex items-center gap-4 text-xl text-[#2EF0FD] outline-none desk:gap-18 desk:text-[max(17px,calc(30*var(--u)))]"
                >
                  <span className="flex size-13 items-center justify-center rounded-full border-[1.5px] border-current transition-colors duration-300 group-hover/cta:bg-[#2EF0FD]/15 group-focus-visible/cta:bg-[#2EF0FD]/15 desk:size-76">
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="size-6 transition-transform duration-300 group-hover/cta:rotate-45 group-focus-visible/cta:rotate-45 desk:size-36"
                    />
                  </span>
                  <span className="relative whitespace-nowrap after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-right after:bg-current after:transition-transform after:duration-300 group-hover/cta:after:scale-x-0 group-focus-visible/cta:after:scale-x-0">
                    {t.cta}
                  </span>
                </a>
              </div>

              <address
                className="foot-up flex flex-wrap gap-x-6 gap-y-1 not-italic desk:absolute desk:top-822 desk:left-73 desk:flex-col desk:gap-y-14"
                style={delay(0.75)}
              >
                <a href={`mailto:${EMAIL}`} className={LINK}>
                  {EMAIL}
                </a>
                <a href="tel:+258841832900" className={LINK}>
                  +258 841832900
                </a>
              </address>
            </div>

            <div className="grid grid-cols-2 gap-6 desk:contents">
              {columns.map((c) => (
                <nav
                  key={c.title}
                  aria-label={c.title}
                  className={`foot-up desk:absolute desk:top-569.5 ${c.className}`}
                  style={delay(c.d)}
                >
                  <h3 className={`[font-family:inherit] ${HEADING}`}>{c.title}</h3>
                  <ul className="mt-2 desk:mt-13">
                    {c.links.map((l) => (
                      <li key={l.label} className="flex h-8 items-center whitespace-nowrap desk:h-58.75">
                        {l.href.startsWith("mailto:") ? (
                          <a href={l.href} className={LINK}>
                            {l.label}
                          </a>
                        ) : (
                          <Link href={to(l.href)} className={LINK}>
                            {l.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </div>

          {/* Social row */}
          <div className="foot-fade flex flex-wrap items-center justify-between gap-4 desk:contents" style={delay(0.9)}>
            <p className={`desk:foot-fade desk:absolute desk:top-1005.5 desk:left-72 ${HEADING}`} style={delay(0.9)}>
              {t.follow}
            </p>
            <ul className="desk:foot-fade flex gap-3 desk:absolute desk:top-1076.5 desk:left-72 desk:gap-16" style={delay(0.95)}>
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex size-10 items-center justify-center rounded-full border border-[#2A74E8]/60 bg-[#0A2A6B]/45 text-[#2EF0FD] transition-transform duration-300 hover:-translate-y-[3px] desk:size-45 desk:hover:-translate-y-3"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4 desk:size-18">
                      <path d={s.d} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <p
            className="foot-fade text-[13px] font-light text-[#B3CCEF] desk:absolute desk:top-1099 desk:right-72 desk:-translate-y-1/2 desk:text-[max(12px,calc(15*var(--u)))]"
            style={delay(1)}
          >
            Copyright © <CopyrightYear /> Vhonani Tech, Lda - {t.rights}
          </p>
        </div>
      </div>
    </FooterStage>
  );
}

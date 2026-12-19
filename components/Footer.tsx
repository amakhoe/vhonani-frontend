import Link from "next/link";
import NewsletterForm from "./NewsletterForm";
import Reveal from "./Reveal";
import Logo from "./Logo";

const companyLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Our Work", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
];

const serviceLinks = [
  { label: "Web Development", href: "/services/web" },
  { label: "Mobile Apps", href: "/services/mobile" },
  { label: "Cloud Solutions", href: "/services/cloud" },
  { label: "IT Consulting", href: "/services/consulting" },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Security", href: "/security" },
  { label: "Cookies", href: "/cookies" },
];

const iconProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const socials = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg {...iconProps}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg {...iconProps}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg {...iconProps}>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com",
    icon: (
      <svg {...iconProps}>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
];

function ChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-base font-semibold text-zinc-900">{title}</h3>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-[13px] text-zinc-600 transition-colors hover:text-orange-600">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer className="w-full bg-zinc-50 px-4 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="w-full">
        {/* CTA banner */}
        <Reveal>
          <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-orange-500 via-orange-600 to-amber-400 bg-size-[200%_200%] px-6 py-16 text-center motion-safe:animate-gradient sm:px-12 sm:py-24">
            {/* Animated decorative gradient blobs */}
            <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-yellow-300/60 blur-3xl motion-safe:animate-blob" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-amber-300/70 blur-3xl motion-safe:animate-blob-slow" />
            <div aria-hidden="true" className="pointer-events-none absolute left-1/3 top-0 h-full w-1/2 -skew-x-12 bg-red-500/30 blur-3xl motion-safe:animate-blob [animation-delay:3s]" />

            <div className="relative mx-auto max-w-2xl">
              <Reveal delay={150}>
                <h2 className="text-2xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                  Let&apos;s build the technology your business deserves
                </h2>
              </Reveal>
              <Reveal delay={300}>
                <p className="mx-auto mt-4 max-w-lg text-[13px] leading-relaxed text-white/85 sm:text-sm">
                  From custom websites and mobile apps to cloud infrastructure and IT support,
                  Vhonani Tech turns your ideas into reliable digital solutions.
                </p>
              </Reveal>
              <Reveal delay={450}>
                <Link
                  href="/contact"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[13px] font-semibold text-zinc-900 shadow-lg shadow-orange-900/20 transition hover:scale-[1.04] hover:shadow-xl"
                >
                  Start Your Project
                  <span className="motion-safe:animate-nudge">
                    <ChevronRight />
                  </span>
                </Link>
              </Reveal>
            </div>
          </section>
        </Reveal>

        {/* Main footer content */}
        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-zinc-600">
              A technology partner helping startups and growing businesses design, build and
              scale modern digital products — fast and reliably.
            </p>
            <ul className="mt-5 space-y-2 text-[13px]">
              <li>
                <a href="mailto:info@vhonanitech.com" className="inline-flex items-center gap-2 text-zinc-700 transition-colors hover:text-orange-600">
                  <svg {...iconProps} className="text-orange-500">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 6L2 7" />
                  </svg>
                  info@vhonanitech.com
                </a>
              </li>
              <li>
                <a href="tel:+258841832900" className="inline-flex items-center gap-2 text-zinc-700 transition-colors hover:text-orange-600">
                  <svg {...iconProps} className="text-orange-500">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  +258 84 183 2900
                </a>
              </li>
            </ul>
            <ul className="mt-6 flex items-center gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-600 transition hover:bg-orange-100 hover:text-orange-600"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <FooterColumn title="Company" links={companyLinks} />
            <FooterColumn title="Services" links={serviceLinks} />
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="text-base font-semibold text-zinc-900">Newsletter</h3>
            <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-zinc-600">
              Get tech tips, product updates and insights on growing your business with
              smarter technology.
            </p>
            <NewsletterForm />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-2xl bg-white px-6 py-4 text-[13px] text-zinc-500 shadow-sm sm:flex-row">
          <p>&copy; <CopyrightYear /> Vhonani Tech. All rights reserved.</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="transition-colors hover:text-orange-600">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

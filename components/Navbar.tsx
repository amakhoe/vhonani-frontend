"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LOCALE_COOKIE, locales, localize, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import Logo from "./Logo";

function ChevronDown({ className = "" }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

/** Same page in the other language: /pt/contact → /en/contact */
const switchPath = (pathname: string, to: Locale) => pathname.replace(/^\/(pt|en)(?=\/|$)/, `/${to}`);

/** Remember the choice so the proxy sends the visitor back to it next time. */
const saveLocale = (to: Locale) => {
  document.cookie = `${LOCALE_COOKIE}=${to}; path=/; max-age=31536000; samesite=lax`;
};

function LanguageSwitch({
  lang,
  pathname,
  label,
  overHero,
  className = "",
}: {
  lang: Locale;
  pathname: string;
  label: string;
  overHero: boolean;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`flex items-center rounded-lg p-0.5 text-[11px] font-semibold uppercase ${
        overHero ? "bg-white/10 backdrop-blur-md" : "bg-zinc-100"
      } ${className}`}
    >
      {locales.map((l) => {
        const active = l === lang;
        return (
          <Link
            key={l}
            href={switchPath(pathname, l)}
            hrefLang={l}
            lang={l}
            aria-current={active ? "true" : undefined}
            onClick={() => saveLocale(l)}
            className={`rounded-md px-2 py-1 transition-colors ${
              active
                ? overHero
                  ? "bg-white text-zinc-900"
                  : "bg-white text-zinc-900 shadow-sm"
                : overHero
                  ? "text-white/75 hover:text-white"
                  : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            {l}
          </Link>
        );
      })}
    </div>
  );
}

type NavbarProps = {
  lang: Locale;
  dict: Dictionary["nav"];
  homeLabel: string;
};

export default function Navbar({ lang, dict, homeLabel }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  const contactHref = localize(lang, "/contact");

  // Close menus after navigating to a new page
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setSolutionsOpen(false);
  }

  // Solid background + shadow once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes menus; "S" opens the contact page (unless the user is typing)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSolutionsOpen(false);
        return;
      }
      const el = e.target as HTMLElement | null;
      const typing = !!el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));
      if (e.key.toLowerCase() === "s" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        router.push(contactHref);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router, contactHref]);

  const solid = scrolled || menuOpen;
  // Pages with a full-bleed dark hero: the bar sits transparently on top of it
  const page = pathname.replace(/^\/(pt|en)/, "").replace(/\/$/, "");
  const darkHero = page === "" || page === "/services";
  const overHero = darkHero && !solid;
  const linkColor = overHero ? "text-white/90 hover:text-white" : "text-zinc-700 hover:text-orange-600";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          solid ? "border-b border-zinc-200/70 bg-white/85 shadow-sm backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <nav className="flex h-16 w-full items-center justify-between px-4 sm:px-8 lg:px-12" aria-label={dict.mainLabel}>
          <Logo href={localize(lang, "/")} label={homeLabel} light={overHero} />

          {/* Desktop links */}
          <div className="hidden items-center gap-8 md:flex">
            <div
              className="relative"
              onMouseEnter={() => setSolutionsOpen(true)}
              onMouseLeave={() => setSolutionsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={solutionsOpen}
                aria-controls="solutions-menu"
                onClick={() => setSolutionsOpen((o) => !o)}
                className={`flex items-center gap-1 text-[13px] font-medium transition-colors ${linkColor}`}
              >
                {dict.solutions}
                <ChevronDown className={`transition-transform duration-200 ${solutionsOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Dropdown (pt-4 bridges the hover gap) */}
              <div
                id="solutions-menu"
                className={`absolute left-1/2 top-full w-80 -translate-x-1/2 pt-4 transition-all duration-200 ${
                  solutionsOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
                }`}
              >
                <ul className="rounded-2xl border border-zinc-100 bg-white p-2 shadow-xl shadow-zinc-900/10">
                  {dict.solutionItems.map((s) => (
                    <li key={s.href}>
                      <Link href={localize(lang, s.href)} className="block rounded-xl px-4 py-3 transition-colors hover:bg-orange-50">
                        <span className="block text-[13px] font-semibold text-zinc-900">{s.label}</span>
                        <span className="block text-[11px] text-zinc-500">{s.description}</span>
                      </Link>
                    </li>
                  ))}
                  <li className="mt-1 border-t border-zinc-100 pt-1">
                    <Link
                      href={localize(lang, "/services")}
                      className="flex items-center justify-between rounded-xl px-4 py-3 text-[13px] font-semibold text-orange-600 transition-colors hover:bg-orange-50"
                    >
                      {dict.allServices}
                      <ChevronRight />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <Link href={contactHref} className={`text-[13px] font-medium transition-colors ${linkColor}`}>
              {dict.contacts}
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSwitch lang={lang} pathname={pathname} label={dict.language} overHero={overHero} />

            <Link
              href={contactHref}
              aria-keyshortcuts="S"
              className={`hidden items-center gap-2.5 rounded-xl py-1.5 pl-4 pr-1.5 text-[13px] font-semibold transition sm:inline-flex ${
                overHero
                  ? "border border-white/10 bg-black/55 text-white backdrop-blur-md hover:bg-black/70"
                  : "bg-linear-to-r from-orange-500 to-orange-600 text-white shadow-md shadow-orange-500/25 hover:shadow-lg hover:shadow-orange-500/30"
              }`}
            >
              {dict.talk}
              <kbd className="flex h-6 w-6 items-center justify-center rounded-md bg-white/15 font-sans text-[11px] font-semibold">
                S
              </kbd>
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              aria-label={menuOpen ? dict.closeMenu : dict.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((o) => !o)}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition md:hidden ${
                overHero ? "text-white hover:bg-white/10" : "text-zinc-800 hover:bg-zinc-100"
              }`}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {menuOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`overflow-hidden transition-[max-height] duration-300 ease-out md:hidden ${
            menuOpen ? "max-h-128" : "max-h-0"
          }`}
        >
          <div className="space-y-1 px-4 pb-6 sm:px-8">
            <p className="px-3 pt-2 font-heading text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              {dict.solutions}
            </p>
            {dict.solutionItems.map((s) => (
              <Link
                key={s.href}
                href={localize(lang, s.href)}
                className="block rounded-xl px-3 py-2.5 text-[13px] font-medium text-zinc-800 hover:bg-orange-50"
              >
                {s.label}
              </Link>
            ))}
            <Link
              href={localize(lang, "/services")}
              className="block rounded-xl px-3 py-2.5 text-[13px] font-semibold text-orange-600 hover:bg-orange-50"
            >
              {dict.allServices}
            </Link>
            <Link href={contactHref} className="block rounded-xl px-3 py-2.5 text-[13px] font-medium text-zinc-800 hover:bg-orange-50">
              {dict.contacts}
            </Link>
            <Link
              href={contactHref}
              className="mt-3 flex items-center justify-center gap-1.5 rounded-full bg-linear-to-r from-orange-500 to-orange-600 px-5 py-3 text-[13px] font-semibold text-white"
            >
              {dict.talk}
              <ChevronRight />
            </Link>
          </div>
        </div>
      </header>

      {/* Spacer so page content isn't hidden behind the fixed navbar (the home hero sits underneath it) */}
      {!darkHero && <div aria-hidden="true" className="h-16 shrink-0" />}
    </>
  );
}

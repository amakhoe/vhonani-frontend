"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LOCALE_COOKIE, locales, localize, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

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
      className={`flex items-center rounded-lg p-0.5 font-mono text-[11px] font-medium uppercase ${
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
                  ? "bg-white text-ink"
                  : "bg-white text-ink shadow-sm"
                : overHero
                  ? "text-white/75 hover:text-white"
                  : "text-zinc-500 hover:text-ink"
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
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  const home = localize(lang, "/");
  const links = [
    { label: dict.home, href: home },
    { label: dict.projects, href: `${home}#projects` },
    { label: dict.studio, href: `${home}#about` },
    { label: dict.reachUs, href: "#contact" },
  ];

  // Close the menu after navigating to a new page
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileMenuOpen(false);
  }

  // Solid background + shadow once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the full-screen menu is open: lock page scroll, and close on Escape or when growing to desktop
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const close = () => setMobileMenuOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const desktop = window.matchMedia("(min-width: 48rem)");
    const root = document.documentElement;
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [mobileMenuOpen]);

  // Pages with a full-bleed dark hero: the bar sits transparently on top of it
  const page = pathname.replace(/^\/(pt|en)/, "").replace(/\/$/, "");
  const darkHero = page === "" || page === "/services";
  const solid = scrolled && !mobileMenuOpen;
  const light = mobileMenuOpen || (darkHero && !solid);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 font-geist transition-colors duration-300 ${
          solid ? "bg-white/85 shadow-sm backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <nav
          className={`relative z-30 flex items-center justify-between px-6 transition-[padding] duration-300 md:px-12 lg:px-16 ${
            solid ? "py-3" : "py-5"
          }`}
          aria-label={dict.mainLabel}
        >
          <div className="flex items-center gap-10">
            <Link
              href={home}
              aria-label={homeLabel}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-lg font-semibold tracking-tight transition-colors sm:text-xl ${light ? "text-white" : "text-ink"}`}
            >
              Vhonani Tech
            </Link>
            <div className="hidden items-center gap-8 md:flex">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`text-sm transition-colors ${light ? "text-white/80 hover:text-white" : "text-ink/70 hover:text-ink"}`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSwitch lang={lang} pathname={pathname} label={dict.language} overHero={light} />

            <Link
              href="#contact"
              className={`hidden rounded-lg px-5 py-2 text-sm font-medium transition hover:scale-105 md:inline-block ${
                light ? "bg-white text-black" : "bg-ink text-white"
              }`}
            >
              {dict.talk}
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? dict.closeMenu : dict.openMenu}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className={`relative z-50 -mr-2 flex h-10 w-10 items-center justify-center transition active:scale-90 md:hidden ${
                light ? "text-white" : "text-ink"
              }`}
            >
              <Menu
                size={24}
                aria-hidden="true"
                className={`absolute transition-all duration-300 ${
                  mobileMenuOpen ? "scale-50 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100"
                }`}
              />
              <X
                size={24}
                aria-hidden="true"
                className={`absolute transition-all duration-300 ${
                  mobileMenuOpen ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-90 opacity-0"
                }`}
              />
            </button>
          </div>
        </nav>

        {/* Full-screen mobile menu */}
        <div
          id="mobile-menu"
          inert={!mobileMenuOpen}
          className={`absolute inset-x-0 top-0 z-20 overflow-hidden bg-black/98 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
            mobileMenuOpen ? "h-screen opacity-100" : "pointer-events-none h-0 opacity-0"
          }`}
        >
          <div
            className={`flex h-full flex-col justify-center px-8 transition-all delay-100 duration-500 ${
              mobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="flex flex-col items-start gap-6">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-3xl font-medium text-white/90 transition-colors hover:text-white"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-6 rounded-full bg-white px-8 py-3.5 text-base font-medium text-black transition-transform hover:scale-105"
              >
                {dict.talk}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer so page content isn't hidden behind the fixed navbar (dark heroes sit underneath it) */}
      {!darkHero && <div aria-hidden="true" className="h-20 shrink-0" />}
    </>
  );
}

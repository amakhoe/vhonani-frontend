"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { localize, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import CallButton from "./CallButton";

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
    { label: dict.about, href: `${home}#about` },
    { label: dict.projects, href: `${home}#projects` },
    { label: dict.process, href: `${home}#process` },
    { label: dict.services, href: `${home}#services` },
    { label: dict.founders, href: `${home}#founders` },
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
    const desktop = window.matchMedia("(min-width: 64rem)");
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

  // The bar sits transparently on top of these pages' heroes; the services one is dark
  const page = pathname.replace(/^\/(pt|en)/, "").replace(/\/$/, "");
  const darkHero = page === "/services";
  const overlay = darkHero || page === "";
  const solid = scrolled && !mobileMenuOpen;
  const light = mobileMenuOpen || (darkHero && !solid);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          solid ? "bg-white/85 shadow-sm backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <nav
          className={`relative z-30 flex items-center justify-between px-4 transition-[padding] duration-300 sm:px-8 lg:px-12 ${
            solid ? "py-2.5" : "py-4"
          }`}
          aria-label={dict.mainLabel}
        >
          <Link
            href={home}
            aria-label={homeLabel}
            onClick={() => setMobileMenuOpen(false)}
            className={`text-[1.75rem] leading-none font-bold tracking-[-0.03em] transition-colors sm:text-[2rem] ${light ? "text-white" : "text-ink"}`}
          >
            VHONANI
          </Link>

          <div className="flex items-center gap-6 xl:gap-10">
            <div className="hidden items-center gap-6 lg:flex xl:gap-12">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`text-base font-medium underline-offset-8 transition-colors hover:underline ${light ? "text-white" : "text-ink"}`}
                >
                  {l.label}
                </Link>
              ))}
            </div>

            <div className="hidden lg:block">
              <CallButton label={dict.talk} href="#contact" tone={light ? "outlineLight" : "outline"} />
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? dict.closeMenu : dict.openMenu}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className={`relative z-50 -mr-2 flex h-10 w-10 items-center justify-center transition active:scale-90 lg:hidden ${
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
          className={`absolute inset-x-0 top-0 z-20 overflow-hidden bg-black/98 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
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
              <div className="mt-6">
                <CallButton label={dict.talk} href="#contact" tone="outlineLight" onClick={() => setMobileMenuOpen(false)} />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer so page content isn't hidden behind the fixed navbar (heroes sit underneath it) */}
      {!overlay && <div aria-hidden="true" className="h-20 shrink-0" />}
    </>
  );
}

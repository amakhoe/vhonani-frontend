"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";

const solutions = [
  { label: "Web Development", href: "/services/web", description: "Fast, modern websites & web apps" },
  { label: "Mobile Apps", href: "/services/mobile", description: "iOS & Android apps people love" },
  { label: "Cloud Solutions", href: "/services/cloud", description: "Scalable, secure infrastructure" },
  { label: "IT Consulting", href: "/services/consulting", description: "Strategy & support for your tech" },
];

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

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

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
        router.push("/contact");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  const solid = scrolled || menuOpen;
  // On the home page the bar sits transparently over the full-screen hero
  const isHome = pathname === "/";
  const overHero = isHome && !solid;
  const linkColor = overHero ? "text-white/90 hover:text-white" : "text-zinc-700 hover:text-orange-600";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          solid ? "border-b border-zinc-200/70 bg-white/85 shadow-sm backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <nav className="flex h-20 w-full items-center justify-between px-4 sm:px-8 lg:px-12" aria-label="Main">
          <Logo light={overHero} />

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
                Solutions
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
                  {solutions.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="block rounded-xl px-4 py-3 transition-colors hover:bg-orange-50">
                        <span className="block text-[13px] font-semibold text-zinc-900">{s.label}</span>
                        <span className="block text-[11px] text-zinc-500">{s.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Link href="/contact" className={`text-[13px] font-medium transition-colors ${linkColor}`}>
              Contacts
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              aria-keyshortcuts="S"
              className={`hidden items-center gap-2.5 rounded-xl py-2 pl-4 pr-2 text-[13px] font-semibold transition sm:inline-flex ${
                overHero
                  ? "border border-white/10 bg-black/55 text-white backdrop-blur-md hover:bg-black/70"
                  : "bg-linear-to-r from-orange-500 to-orange-600 text-white shadow-md shadow-orange-500/25 hover:shadow-lg hover:shadow-orange-500/30"
              }`}
            >
              Talk to Vhonani
              <kbd className="flex h-6 w-6 items-center justify-center rounded-md bg-white/15 font-sans text-[11px] font-semibold">
                S
              </kbd>
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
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
            menuOpen ? "max-h-[32rem]" : "max-h-0"
          }`}
        >
          <div className="space-y-1 px-4 pb-6 sm:px-8">
            <p className="px-3 pt-2 font-heading text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Solutions
            </p>
            {solutions.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="block rounded-xl px-3 py-2.5 text-[13px] font-medium text-zinc-800 hover:bg-orange-50"
              >
                {s.label}
              </Link>
            ))}
            <Link href="/contact" className="block rounded-xl px-3 py-2.5 text-[13px] font-medium text-zinc-800 hover:bg-orange-50">
              Contacts
            </Link>
            <Link
              href="/contact"
              className="mt-3 flex items-center justify-center gap-1.5 rounded-full bg-linear-to-r from-orange-500 to-orange-600 px-5 py-3 text-[13px] font-semibold text-white"
            >
              Talk to Vhonani
              <ChevronRight />
            </Link>
          </div>
        </div>
      </header>

      {/* Spacer so page content isn't hidden behind the fixed navbar (the home hero sits underneath it) */}
      {!isHome && <div aria-hidden="true" className="h-20 shrink-0" />}
    </>
  );
}

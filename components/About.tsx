"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { localize, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import Reveal from "./Reveal";

export default function About({ lang, dict }: { lang: Locale; dict: Dictionary["about"] }) {
  const textRef = useRef<HTMLParagraphElement>(null);

  // Words wrapped in *asterisks* are highlighted in the brand orange.
  const plain = dict.text.replace(/\*/g, "");
  const words = dict.text.split(" ").map((w) => ({
    text: w.replace(/\*/g, ""),
    accent: w.startsWith("*"),
  }));

  // Scroll progress (0 → 1) of the paragraph through the viewport, written to a CSS variable.
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      // starts when the text enters (90% down the screen), finishes when it reaches 30%
      const p = Math.min(Math.max((vh * 0.9 - top) / (vh * 0.6), 0), 1);
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="about" className="w-full bg-white px-4 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        

        <div className="mt-8">
          <p
            ref={textRef}
            aria-label={plain}
            className="font-heading text-[clamp(1.25rem,2.1vw,2rem)] leading-[1.35] font-medium tracking-[-0.015em] text-balance"
            style={{ "--p": 0, "--n": words.length } as CSSProperties}
          >
            {words.map((w, i) => (
              <span
                key={i}
                aria-hidden="true"
                className={`transition-opacity duration-150 ${w.accent ? "text-orange-500" : "text-zinc-900"}`}
                style={{ opacity: `clamp(0.14, calc(var(--p) * (var(--n) + 4) - ${i}), 1)` }}
              >
                {w.text}{" "}
              </span>
            ))}
          </p>

          <Reveal delay={150}>
            <Link
              href={localize(lang, "/about")}
              className="group mt-10 inline-flex items-center gap-2 rounded-full border border-zinc-200 px-5 py-2.5 text-[13px] font-semibold text-zinc-900 transition hover:border-orange-500 hover:text-orange-600"
            >
              {dict.more}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

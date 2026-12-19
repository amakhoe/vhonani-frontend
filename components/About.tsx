"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import Reveal from "./Reveal";

// Words wrapped in *asterisks* are highlighted in the brand orange.
const TEXT =
  "Vhonani Tech is a technology company that helps businesses grow through *smart* *software,* *reliable* *cloud* *infrastructure* and *practical* *automation.* We combine local market knowledge with technical expertise to turn complex challenges into simple, scalable solutions — so our clients can focus on what they do best.";

const WORDS = TEXT.split(" ").map((w) => ({
  text: w.replace(/\*/g, ""),
  accent: w.startsWith("*"),
}));

export default function About() {
  const textRef = useRef<HTMLParagraphElement>(null);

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
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-3">
          <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
            <span className="h-2 w-2 rounded-full bg-orange-500" aria-hidden="true" />
            About us
          </p>
        </Reveal>

        <div className="lg:col-span-9">
          <p
            ref={textRef}
            aria-label={TEXT.replace(/\*/g, "")}
            className="font-heading text-[clamp(1.5rem,2.9vw,2.75rem)] leading-[1.2] font-medium tracking-[-0.02em]"
            style={{ "--p": 0, "--n": WORDS.length } as CSSProperties}
          >
            {WORDS.map((w, i) => (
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
              href="/about"
              className="group mt-12 inline-flex items-center gap-2 rounded-full border border-zinc-200 px-5 py-2.5 text-[13px] font-semibold text-zinc-900 transition hover:border-orange-500 hover:text-orange-600"
            >
              More about Vhonani Tech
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

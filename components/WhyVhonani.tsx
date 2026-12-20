"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import Reveal from "./Reveal";
import {
  IntegrationDiagram,
  LocalDiagram,
  ResultsDiagram,
  SecurityDiagram,
  SupportDiagram,
  TechDiagram,
} from "./WhyDiagrams";

type Card = Dictionary["why"]["cards"][number];

// One diagram per card, in dictionary order.
const DIAGRAMS: ((c: Card) => ReactNode)[] = [
  (c) => <TechDiagram labels={c.labels} />,
  (c) => <SupportDiagram labels={c.labels} />,
  (c) => <ResultsDiagram labels={c.labels} />,
  (c) => <IntegrationDiagram labels={c.labels} />,
  (c) => <SecurityDiagram label={c.title} />,
  (c) => <LocalDiagram label={c.title} />,
];

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {dir === "left" ? <path d="M19 12H5m6-6-6 6 6 6" /> : <path d="M5 12h14m-6-6 6 6-6 6" />}
    </svg>
  );
}

export default function WhyVhonani({ dict }: { dict: Dictionary["why"] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  // Enable/disable the arrows depending on the scroll position
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const update = () =>
      setEdges({
        start: el.scrollLeft <= 2,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  };

  const arrowClass =
    "flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition hover:border-zinc-400 hover:text-zinc-900 disabled:pointer-events-none disabled:opacity-40";

  return (
    <section id="why" className="w-full bg-white px-4 py-20 sm:px-8 sm:py-24 lg:px-12">
      <div className="flex items-end justify-between gap-6">
        <Reveal>
          <h2 className="text-[clamp(1.5rem,2.5vw,2.25rem)] leading-[1.2] font-medium tracking-[-0.02em] text-zinc-700">
            {dict.title[0]}
            <br />
            {dict.title[1]}
          </h2>
        </Reveal>

        {/* Hidden when every card already fits on screen */}
        <div className={`shrink-0 gap-2 ${edges.start && edges.end ? "hidden" : "flex"}`}>
          <button type="button" onClick={() => scroll(-1)} disabled={edges.start} aria-label={dict.prev} className={arrowClass}>
            <Arrow dir="left" />
          </button>
          <button type="button" onClick={() => scroll(1)} disabled={edges.end} aria-label={dict.next} className={arrowClass}>
            <Arrow dir="right" />
          </button>
        </div>
      </div>

      <ul
        ref={trackRef}
        className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] sm:mt-16 [&::-webkit-scrollbar]:hidden"
      >
        {dict.cards.map((card, i) => (
          <li
            key={card.title}
            className="shrink-0 basis-[88%] snap-start md:basis-[calc((100%-1rem)/2)] xl:basis-[calc((100%-2rem)/3)] 2xl:basis-[calc((100%-3rem)/4)]"
          >
            <Reveal delay={i * 90} className="h-full">
              <article className="flex h-full min-h-100 flex-col rounded-xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-300">
                <p className="text-[13px] leading-snug text-zinc-600">{card.text}</p>
                <div className="flex flex-1 items-center justify-center py-6">{DIAGRAMS[i]?.(card)}</div>
                <h3 className="text-[22px] leading-tight font-medium tracking-[-0.01em] text-zinc-700">{card.title}</h3>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

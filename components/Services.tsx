"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import TextReveal from "./TextReveal";

// Pictures in /public/offer, in the same order as `services.items` in the dictionaries
const IMAGES = ["automation", "software", "integration", "saas", "ai-consulting", "ai-agents"].map((n) => `/offer/${n}.jpg`);

/**
 * List of services. Pointing at, focusing or tapping one shows its picture and text:
 * beside the list on large screens, under the service itself on small ones.
 */
export default function Services({ dict }: { dict: Dictionary["services"] }) {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="w-full bg-zinc-100 px-4 py-16 text-ink sm:px-8 sm:py-20 lg:px-12 lg:pb-28">
      <SectionLabel as="h2" text={dict.eyebrow} dot="bg-ink" line="bg-ink" />

      <div className="mt-4 grid gap-x-9 lg:mt-12 lg:grid-cols-2">
        <ul className="divide-y divide-ink/60">
          {dict.items.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.title}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`service-${i}`}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                    onFocus={(e) => e.currentTarget.matches(":focus-visible") && setActive(i)}
                    onClick={() => setActive(i)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left text-[clamp(1.5rem,2.6vw,2.625rem)] leading-[1.1] font-medium tracking-[-0.015em] transition-colors duration-300 outline-none focus-visible:underline focus-visible:decoration-1 focus-visible:underline-offset-8 lg:py-8 ${
                      i === 0 ? "lg:pt-0" : ""
                    } ${on ? "text-ink" : "text-zinc-500"}`}
                  >
                    <TextReveal as="span" text={s.title} delay={i * 70} />
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1}
                      className={`size-8 shrink-0 transition duration-300 lg:size-10 ${
                        on ? "translate-x-0 rotate-90 opacity-100 lg:rotate-0" : "-translate-x-3 opacity-0"
                      }`}
                    />
                  </button>
                </h3>

                {/* Small screens: opens under the service */}
                <div
                  id={`service-${i}`}
                  className={`grid transition-[grid-template-rows,visibility] duration-500 ease-out motion-reduce:transition-none lg:hidden ${
                    on ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                  }`}
                >
                  {/* clip, not hidden: a scroll container here would freeze the parallax */}
                  <div className="min-h-0 overflow-clip">
                    <div className="parallax relative aspect-4/3 overflow-clip">
                      <div className="parallax-image absolute inset-0">
                        <Image src={IMAGES[i]} alt="" fill sizes="(min-width: 1024px) 1px, 100vw" className="object-cover" />
                      </div>
                    </div>
                    <p className="pt-5 pb-8 text-base leading-[1.4]">{s.description}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Large screens: all six are stacked and cross-fade, so the height never jumps */}
        <Reveal className="hidden lg:grid" delay={150}>
          {dict.items.map((s, i) => (
            <div
              key={s.title}
              className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-500 motion-reduce:transition-none ${
                i === active ? "visible opacity-100" : "invisible opacity-0"
              }`}
            >
              <div className="parallax relative aspect-4/3 overflow-clip">
                <div className="parallax-image absolute inset-0">
                  <Image src={IMAGES[i]} alt="" fill sizes="(min-width: 1024px) 50vw, 1px" className={`object-cover transition-transform duration-1400 ease-(--ease-reveal) motion-reduce:transition-none ${i === active ? "scale-100" : "scale-110"}`} />
                </div>
              </div>
              <p className="mt-6 max-w-[42rem] text-lg leading-[1.4]">{s.description}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

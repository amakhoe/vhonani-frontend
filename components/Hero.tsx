"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";

type Slide = {
  label: string;
  alt: string;
  image: string;
  /** Optional drone/stock clip, e.g. "/videos/maputo.mp4". When set it plays instead of the photo. */
  video?: string;
  /** Ken Burns drift: start and end offsets (x, y) — the "drone" movement */
  from: [string, string];
  to: [string, string];
};

const unsplash = (id: string) => `https://images.unsplash.com/${id}?w=2400&q=80&fm=jpg&fit=crop`;

const SLIDES: Slide[] = [
  {
    label: "Smart cities",
    alt: "Aerial view of a coastal city at sunset",
    image: unsplash("photo-1477959858617-67f85cf4f1df"),
    from: ["0%", "0%"],
    to: ["-3%", "-2%"],
  },
  {
    label: "Business growth",
    alt: "City skyline at golden hour seen from above",
    image: unsplash("photo-1480714378408-67cf0d13bc1b"),
    from: ["-2%", "1%"],
    to: ["2%", "-1.5%"],
  },
  {
    label: "Connected networks",
    alt: "City lights across the planet seen from space",
    image: unsplash("photo-1451187580459-43490279c0fa"),
    from: ["2%", "-1%"],
    to: ["-2%", "1.5%"],
  },
  {
    label: "Enterprise systems",
    alt: "Glass office towers rising into the sky",
    image: unsplash("photo-1486406146926-c627a92ad1ab"),
    from: ["0%", "2%"],
    to: ["1%", "-2%"],
  },
];

const DURATION = 7000; // ms each slide is on screen
const FADE = 1400; // ms crossfade

// Fine film grain, so the stills read like footage
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

type Show = {
  index: number;
  prev: number | null;
  /** per-slide counter: bumps when a slide becomes active, so its drift restarts but the outgoing one keeps moving */
  starts: number[];
  /** restarts the progress bar */
  tick: number;
};

const show = (s: Show, next: number): Show => {
  if (next === s.index) return s;
  const starts = [...s.starts];
  starts[next] += 1;
  return { index: next, prev: s.index, starts, tick: s.tick + 1 };
};

export default function Hero() {
  const [state, setState] = useState<Show>({ index: 0, prev: null, starts: SLIDES.map(() => 0), tick: 0 });
  const [paused, setPaused] = useState(false);
  const { index, prev, starts, tick } = state;

  // Auto-advance
  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => setState((s) => show(s, (s.index + 1) % SLIDES.length)), DURATION);
    return () => window.clearTimeout(id);
  }, [index, tick, paused]);

  // Pause while the tab is hidden; restart the current progress bar on return
  useEffect(() => {
    const onVis = () => {
      setPaused(document.hidden);
      if (!document.hidden) setState((s) => ({ ...s, tick: s.tick + 1 }));
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  return (
    <section
      className="relative isolate flex h-svh min-h-140 w-full items-end overflow-hidden bg-zinc-900"
      aria-roledescription="carousel"
      aria-label="Vhonani Tech highlights"
    >
      {/* ---------- Slides ---------- */}
      {SLIDES.map((slide, i) => {
        const active = i === index;
        const moving = active || i === prev;
        const kb = {
          "--kb-x0": slide.from[0],
          "--kb-y0": slide.from[1],
          "--kb-x1": slide.to[0],
          "--kb-y1": slide.to[1],
          animation: moving ? `kenburns ${DURATION + FADE}ms linear forwards` : "none",
        } as CSSProperties;

        return (
          <div
            key={i}
            aria-hidden={!active}
            className="absolute inset-0 -z-20 transition-opacity ease-in-out"
            style={{ opacity: active ? 1 : 0, transitionDuration: `${FADE}ms` }}
          >
            <div key={starts[i]} data-kenburns className="absolute inset-0 will-change-transform" style={kb}>
              {slide.video ? (
                <video
                  className="h-full w-full object-cover"
                  src={slide.video}
                  poster={slide.image}
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              ) : (
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  sizes="100vw"
                  preload={i === 0}
                  loading={i === 0 ? "eager" : "lazy"}
                  className="object-cover"
                />
              )}
            </div>
          </div>
        );
      })}

      {/* ---------- Video look: grain, vignette, legibility gradients ---------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-[-10%] opacity-[0.09] mix-blend-overlay motion-safe:animate-[grain_0.9s_steps(4)_infinite]"
          style={{ backgroundImage: GRAIN }}
        />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-black/45 via-transparent to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.35))]" />

      {/* ---------- Copy ---------- */}
      <div className="w-full px-4 pb-24 sm:px-8 sm:pb-28 lg:px-12 lg:pb-32">
        <div className="max-w-[75rem]">
          <h1 className="text-[clamp(2rem,4.2vw,4.25rem)] text-balance leading-[1.02] font-medium tracking-[-0.035em] text-white motion-safe:animate-[hero-in_900ms_cubic-bezier(.2,.7,.2,1)_both]">
            We power businesses with technology and automation
          </h1>
          <p className="mt-6 max-w-xl text-base leading-snug text-white sm:text-xl motion-safe:animate-[hero-in_900ms_cubic-bezier(.2,.7,.2,1)_200ms_both]">
            Vhonani Tech combines local market knowledge with technical expertise to help businesses in every sector
            keep moving forward.
          </p>
        </div>
      </div>

      {/* ---------- Slide indicators ---------- */}
      <div className="absolute inset-x-0 bottom-0 px-4 pb-7 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3 sm:justify-end">
          <span className="mr-1 font-heading text-[11px] font-medium tabular-nums text-white/70">
            {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
          </span>
          <ul className="flex flex-1 gap-2 sm:flex-none">
            {SLIDES.map((slide, i) => (
              <li key={slide.label} className="flex-1 sm:w-36 sm:flex-none">
                <button
                  type="button"
                  onClick={() => setState((s) => show(s, i))}
                  aria-label={`Show slide ${i + 1}: ${slide.label}`}
                  aria-current={i === index}
                  className="group block w-full py-2 text-left"
                >
                  <span
                    className={`mb-2 hidden truncate text-[11px] font-medium transition-colors sm:block ${
                      i === index ? "text-white" : "text-white/55 group-hover:text-white/80"
                    }`}
                  >
                    {slide.label}
                  </span>
                  <span className="block h-0.5 overflow-hidden rounded-full bg-white/25">
                    <span
                      key={i === index ? tick : "idle"}
                      className="block h-full origin-left rounded-full bg-white"
                      style={{
                        transform: i === index ? undefined : "scaleX(0)",
                        animation:
                          i === index ? `slide-progress ${DURATION}ms linear forwards` : "none",
                        animationPlayState: paused ? "paused" : "running",
                      }}
                    />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

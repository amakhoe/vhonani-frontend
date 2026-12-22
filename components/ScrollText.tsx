"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/** Paragraph whose words light up one by one as it scrolls through the viewport. */
export default function ScrollText({ text, className = "", dim = 0.14 }: { text: string; className?: string; dim?: number }) {
  const textRef = useRef<HTMLParagraphElement>(null);

  const words = text.split(" ");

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
    <p ref={textRef} className={className} style={{ "--p": 0, "--n": words.length } as CSSProperties}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="transition-opacity duration-150"
          style={{ opacity: `clamp(${dim}, calc(var(--p) * (var(--n) + 4) - ${i}), 1)` }}
        >
          {w}{" "}
        </span>
      ))}
    </p>
  );
}

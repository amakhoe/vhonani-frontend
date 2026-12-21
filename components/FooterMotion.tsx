"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Footer root: starts the CSS entrance sequence (see .foot-* in globals.css) once it scrolls into view. */
export function FooterStage({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        io.disconnect();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <footer id="contact" ref={ref} data-in={inView ? "" : undefined} className={className}>
      {children}
    </footer>
  );
}

/** Looping aurora over the still image. Loads and plays only near the viewport, never with reduced motion. */
export function FooterVideo({ src, className = "" }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {}); // autoplay blocked: the still image stays
        else video.pause();
      },
      { rootMargin: "300px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      onLoadedData={() => setReady(true)}
      className={`transition-opacity duration-900 motion-reduce:hidden ${ready ? "opacity-100" : "opacity-0"} ${className}`}
    />
  );
}

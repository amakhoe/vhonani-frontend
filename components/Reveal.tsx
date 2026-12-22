"use client";

import type { ReactNode } from "react";
import { useInView } from "./useInView";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Delay in ms before the element animates in */
  delay?: number;
};

/** Fades and slides its children up when they scroll into view. */
export default function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} data-in={inView || undefined} style={{ transitionDelay: `${delay}ms` }} className={`reveal-up ${className}`}>
      {children}
    </div>
  );
}

"use client";

import type { ReactNode } from "react";
import { useInView } from "./useInView";

/** Uncovers an image from the top while it settles from slightly zoomed in. */
export default function ImageReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} data-in={inView || undefined} className={`image-reveal ${className}`}>
      <div>{children}</div>
    </div>
  );
}

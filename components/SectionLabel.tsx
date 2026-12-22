"use client";

import TextReveal from "./TextReveal";
import { useInView } from "./useInView";

type SectionLabelProps = {
  text: string;
  as?: "h2" | "p";
  dot?: string;
  line?: string;
};

/** Small label with a dot, above a thin line that draws itself across the page. */
export default function SectionLabel({ text, as = "p", dot = "bg-accent", line = "bg-zinc-200" }: SectionLabelProps) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} data-in={inView || undefined} className="relative flex items-center gap-2.5 pb-6">
      <span aria-hidden="true" className={`size-3 rounded-full ${dot}`} />
      <TextReveal as={as} text={text} className="font-mono text-[13px] tracking-[0.1em] uppercase" />
      <span aria-hidden="true" className={`line-draw absolute inset-x-0 bottom-0 h-px ${line}`} />
    </div>
  );
}

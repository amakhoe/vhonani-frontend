"use client";

import { WORDMARK } from "./footerPaths";
import { useInView } from "./useInView";

/** Full-width name, cut at the top so the letters hang from the dark section above. They slide down from it. */
export default function Wordmark() {
  const [ref, inView] = useInView<HTMLDivElement>(0.1);
  const { width, capHeight, descent, d } = WORDMARK;
  const top = capHeight * 0.9;
  return (
    <div ref={ref} data-in={inView || undefined} aria-hidden="true" className="parallax -mt-px overflow-clip">
      <svg viewBox={`0 ${-top} ${width} ${top + descent}`} className="wordmark-drop parallax-under block [--drift:7rem] w-full text-ink">
        <path d={d} fill="currentColor" />
      </svg>
    </div>
  );
}

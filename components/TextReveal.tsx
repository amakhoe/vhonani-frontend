"use client";

import { Fragment, type CSSProperties } from "react";
import { useInView } from "./useInView";

type TextRevealProps = {
  /** A sentence, or one string per line */
  text: string | string[];
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  /** Delay in ms before the first word */
  delay?: number;
  /** For text at the top of the page: starts on its own, without waiting for JavaScript */
  onLoad?: boolean;
};

/** Text whose words rise one after the other from behind an invisible edge. */
export default function TextReveal({ text, as: Tag = "p", className = "", delay = 0, onLoad = false }: TextRevealProps) {
  const [ref, inView] = useInView<HTMLHeadingElement>();
  const lines = (Array.isArray(text) ? text : [text]).map((line) => line.split(" "));
  const start = (i: number) => lines.slice(0, i).reduce((n, words) => n + words.length, 0);

  return (
    <Tag
      ref={ref}
      data-in={inView || undefined}
      className={`${onLoad ? "words-load" : "words"} ${className}`}
      style={{ "--delay": `${delay}ms` } as CSSProperties}
    >
      {lines.map((words, i) => (
        <span key={i} className={lines.length > 1 ? "block" : undefined}>
          {words.map((word, j) => (
            <Fragment key={j}>
              <span className="word">
                <span style={{ "--i": start(i) + j } as CSSProperties}>{word}</span>
              </span>{" "}
            </Fragment>
          ))}
        </span>
      ))}
    </Tag>
  );
}

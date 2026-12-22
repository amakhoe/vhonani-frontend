import { ArrowRight } from "lucide-react";
import { EMAIL } from "@/lib/company";

const TONES = {
  /** Dark button, for light backgrounds */
  solid: { button: "gap-4 bg-ink p-1.5 pl-3 text-base text-white", box: "size-8 bg-white text-ink", icon: "size-5" },
  /** Thin outline, for light backgrounds */
  outline: { button: "gap-4 border border-ink p-[5px] pl-[11px] text-base text-ink", box: "size-8 bg-ink text-white", icon: "size-5" },
  /** Thin outline, for dark backgrounds */
  outlineLight: { button: "gap-4 border border-white p-[5px] pl-[11px] text-base text-white", box: "size-8 bg-white text-ink", icon: "size-5" },
  /** Large light button, for dark backgrounds */
  large: {
    button: "gap-6 bg-white p-2.5 pl-5 text-xl text-ink sm:gap-8 sm:pl-6 sm:text-[2rem]",
    box: "size-12 bg-ink text-white sm:size-16",
    icon: "size-6 sm:size-9",
  },
};

type CallButtonProps = {
  label: string;
  tone?: keyof typeof TONES;
  /** Defaults to opening an email */
  href?: string;
  onClick?: () => void;
};

/** "Book a call" button with its arrow in a contrasting square. */
export default function CallButton({ label, tone = "solid", href, onClick }: CallButtonProps) {
  const t = TONES[tone];
  return (
    <a
      href={href ?? `mailto:${EMAIL}?subject=${encodeURIComponent(label)}`}
      onClick={onClick}
      className={`group/call inline-flex items-center justify-between rounded-[3px] font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${t.button}`}
    >
      {label}
      <span
        className={`flex items-center justify-center rounded-[2px] transition-colors duration-300 group-hover/call:bg-accent-hover group-hover/call:text-white ${t.box}`}
      >
        <ArrowRight aria-hidden="true" className={`transition-transform duration-300 group-hover/call:translate-x-0.5 ${t.icon}`} />
      </span>
    </a>
  );
}

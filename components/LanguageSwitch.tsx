"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLayoutEffect, useOptimistic, useRef, useTransition } from "react";
import { LOCALE_COOKIE, type Locale } from "@/i18n/config";

/** Same page in the other language: /pt/services → /en/services */
const switchPath = (pathname: string, to: Locale) => pathname.replace(/^\/(pt|en)(?=\/|$)/, `/${to}`);

/** Remember the choice so the proxy sends the visitor back to it next time. */
const saveLocale = (to: Locale) => {
  document.cookie = `${LOCALE_COOKIE}=${to}; path=/; max-age=31536000; samesite=lax`;
};

/** Where the toggle was on screen when clicked. Module-level: each language renders its own toggle. */
let clickedAt: number | null = null;

/** PT ⟷ EN toggle: off is Portuguese, on is English. Stays at the same scroll position. */
export default function LanguageSwitch({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [, startTransition] = useTransition();
  // Move the knob straight away, while the other language loads
  const [shown, setShown] = useOptimistic(lang);
  const english = shown === "en";

  // Texts differ in length between languages: scroll so the toggle stays under the pointer
  const ref = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    if (clickedAt === null || !ref.current) return;
    window.scrollBy({ top: ref.current.getBoundingClientRect().top - clickedAt, behavior: "instant" });
    clickedAt = null;
  }, [lang]);

  const toggle = () => {
    clickedAt = ref.current?.getBoundingClientRect().top ?? null;
    const to: Locale = english ? "pt" : "en";
    saveLocale(to);
    startTransition(() => {
      setShown(to);
      router.push(switchPath(pathname, to), { scroll: false });
    });
  };

  const side = (active: boolean) => `transition-colors duration-300 ${active ? "text-ink" : "text-zinc-500"}`;

  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={english}
      aria-label={label}
      onClick={toggle}
      className="group/lang flex cursor-pointer items-center gap-[10px] rounded-full py-[8px] font-mono text-[13px] font-medium outline-none"
    >
      <span aria-hidden="true" className={side(!english)}>
        PT
      </span>
      <span
        aria-hidden="true"
        className="relative h-[28px] w-[52px] rounded-full bg-ink transition-colors duration-300 group-hover/lang:bg-accent group-focus-visible/lang:ring-2 group-focus-visible/lang:ring-accent group-focus-visible/lang:ring-offset-2"
      >
        <span
          className={`absolute top-[4px] left-[4px] size-[20px] rounded-full bg-white transition-transform duration-300 ease-out motion-reduce:transition-none ${
            english ? "translate-x-[24px]" : ""
          }`}
        />
      </span>
      <span aria-hidden="true" className={side(english)}>
        EN
      </span>
    </button>
  );
}

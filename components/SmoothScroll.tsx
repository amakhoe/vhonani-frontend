"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/** Height of the fixed navbar (h-16), so anchor targets aren't hidden under it. */
const NAV_OFFSET = -64;

function hashTarget() {
  const { hash } = window.location;
  if (hash.length < 2) return null;
  return document.getElementById(decodeURIComponent(hash.slice(1)));
}

/**
 * Site-wide inertial smooth scrolling (wheel, trackpad, keyboard and #anchor
 * links). Honours prefers-reduced-motion; touch devices keep native scrolling.
 */
export default function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const firstRender = useRef(true);
  const lastPage = useRef("");

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      smoothWheel: true,
      smoothKeyboard: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      anchors: { offset: NAV_OFFSET },
    });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // After navigating to a new page: jump to its #anchor (below the navbar)
  // or reset to the top so Lenis' internal position stays in sync.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    // Same page in the other language: stay where the visitor is
    const page = pathname.replace(/^\/(pt|en)(?=\/|$)/, "");
    const samePage = page === lastPage.current;
    lastPage.current = page;
    const target = hashTarget();
    if (firstRender.current) {
      firstRender.current = false;
      if (target) lenis.scrollTo(target, { offset: NAV_OFFSET, immediate: true });
      return;
    }
    if (samePage) return;
    if (target) lenis.scrollTo(target, { offset: NAV_OFFSET });
    else lenis.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}

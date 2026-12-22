"use client";

import { useEffect, useRef } from "react";

/** Lens diameter in px. */
const SIZE = 96;
/** How far, in px, the rim bends what is behind it. */
const BEND = 16;
/** How fast the lens catches up with the pointer (higher is tighter). */
const FOLLOW = 14;

const TARGETS = "a, button, [role='button']";

/** Picture telling the SVG filter where each pixel of the lens looks: red = sideways, green = up and down. */
function lensMap() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(SIZE, SIZE);
  const half = SIZE / 2;
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const dx = (x + 0.5 - half) / half;
      const dy = (y + 0.5 - half) / half;
      const r = Math.min(Math.hypot(dx, dy), 1);
      // Slight magnification everywhere, strong bend near the rim. Always inwards: nothing outside the lens can be read.
      const rim = Math.max(0, (r - 0.45) / 0.55) ** 2;
      const pull = r ? (0.25 * r + 0.75 * rim) / r : 0.25;
      const i = (y * SIZE + x) * 4;
      img.data[i] = 127.5 - dx * pull * 127.5;
      img.data[i + 1] = 127.5 - dy * pull * 127.5;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

/**
 * Drop of liquid glass that trails the mouse, stretches with speed and shrinks over links and buttons so their text stays readable.
 * Decorative: the normal pointer stays. Only for a mouse, and never with reduced motion.
 */
export default function GlassCursor() {
  const lensRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<SVGFEImageElement>(null);

  useEffect(() => {
    const lens = lensRef.current;
    const map = mapRef.current;
    if (!lens || !map) return;

    const allowed = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    // Only Chromium can bend the page behind an element; other browsers get clear glass without the bend.
    if ("userAgentData" in navigator) {
      map.setAttribute("href", lensMap());
      lens.dataset.bend = "";
    }

    const pointer = { x: 0, y: 0 };
    const at = { x: 0, y: 0, scale: 0.4 };
    let shown = false;
    let over = false;
    let pressed = false;
    let raf = 0;
    let last = 0;

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const ease = 1 - Math.exp(-FOLLOW * dt);
      const goal = !shown ? 0.4 : over ? (pressed ? 0.3 : 0.42) : pressed ? 0.8 : 1;
      const dx = pointer.x - at.x;
      const dy = pointer.y - at.y;
      at.x += dx * ease;
      at.y += dy * ease;
      at.scale += (goal - at.scale) * ease;

      // Stretch along the direction of travel, thinner across it
      const gap = Math.hypot(dx, dy);
      const stretch = Math.min(gap / 400, 0.35);
      const cos = gap ? dx / gap : 1;
      const sin = gap ? dy / gap : 0;
      const long = at.scale * (1 + stretch);
      const wide = at.scale * (1 - stretch * 0.6);
      const a = long * cos * cos + wide * sin * sin;
      const b = (long - wide) * cos * sin;
      const d = long * sin * sin + wide * cos * cos;
      lens.style.transform = `matrix(${a},${b},${b},${d},${at.x - SIZE / 2},${at.y - SIZE / 2})`;

      const moving = gap > 0.1 || Math.abs(goal - at.scale) > 0.002;
      raf = moving ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const hide = () => {
      shown = false;
      pressed = false;
      delete lens.dataset.on;
      wake();
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !allowed.matches) {
        if (shown) hide();
        return;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!shown) {
        // Appear at the pointer instead of flying in from where it was last seen
        shown = true;
        at.x = pointer.x;
        at.y = pointer.y;
        lens.dataset.on = "";
      }
      wake();
    };
    const hover = (e: PointerEvent) => {
      over = e.target instanceof Element && !!e.target.closest(TARGETS);
      wake();
    };
    const press = (e: PointerEvent) => {
      pressed = e.type === "pointerdown";
      wake();
    };

    const listeners = new AbortController();
    const options = { passive: true, signal: listeners.signal };
    window.addEventListener("pointermove", move, options);
    window.addEventListener("pointerover", hover, options);
    window.addEventListener("pointerdown", press, options);
    window.addEventListener("pointerup", press, options);
    window.addEventListener("pointercancel", press, options);
    window.addEventListener("blur", hide, options);
    document.documentElement.addEventListener("pointerleave", hide, options);
    allowed.addEventListener("change", hide, options);
    return () => {
      listeners.abort();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <filter
          id="glass-lens"
          x="0"
          y="0"
          width={SIZE}
          height={SIZE}
          filterUnits="userSpaceOnUse"
          primitiveUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feImage ref={mapRef} x="0" y="0" width={SIZE} height={SIZE} preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale={BEND * 2} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div ref={lensRef} aria-hidden="true" className="glass-cursor" style={{ width: SIZE, height: SIZE }} />
    </>
  );
}

import type { CSSProperties } from "react";

// Deterministic pseudo-random numbers, so server and client render the same particles.
const rand = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  left: `${(rand(i + 1) * 100).toFixed(2)}%`,
  bottom: `${(rand(i + 50) * 30 - 10).toFixed(2)}%`,
  size: 2 + Math.round(rand(i + 100) * 3),
  duration: 9 + rand(i + 150) * 10,
  delay: -rand(i + 200) * 18,
  opacity: 0.3 + rand(i + 250) * 0.5,
}));

/**
 * Dark, tech-style animated backdrop: drifting orange aurora, a perspective grid
 * scrolling toward the viewer, a light beam and rising particles.
 * Pure CSS — animations stop for visitors who prefer reduced motion.
 */
export default function AnimatedBackground() {
  return (
    <div data-animated-bg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#0d0d0d]">
      {/* Aurora blobs */}
      <div className="absolute left-[-10%] top-[-30%] h-[80%] w-[60%] rounded-full bg-orange-600/35 blur-[120px] animate-[aurora_18s_ease-in-out_infinite]" />
      <div className="absolute right-[-10%] top-[10%] h-[70%] w-[50%] rounded-full bg-amber-500/25 blur-[120px] animate-[aurora_24s_ease-in-out_infinite_reverse]" />
      <div className="absolute bottom-[-30%] left-[30%] h-[60%] w-[45%] rounded-full bg-red-600/20 blur-[120px] animate-[aurora_30s_ease-in-out_infinite]" />

      {/* Light beam sweeping across */}
      <div className="absolute inset-y-0 left-1/4 w-1/2 bg-linear-to-r from-transparent via-white/6 to-transparent animate-[beam_12s_ease-in-out_infinite]" />

      {/* Perspective grid floor */}
      <div className="absolute inset-x-0 bottom-0 h-[60%] perspective-[600px]">
        <div
          className="absolute inset-x-[-50%] bottom-0 h-[200%] origin-bottom rotate-x-62 animate-[grid-move_2.5s_linear_infinite]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(251,146,60,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "linear-gradient(to top, black 10%, transparent 75%)",
          }}
        />
      </div>

      {/* Rising particles */}
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-orange-300 shadow-[0_0_8px_rgba(253,186,116,0.8)]"
          style={
            {
              left: p.left,
              bottom: p.bottom,
              width: p.size,
              height: p.size,
              "--o": p.opacity,
              animation: `float-up ${p.duration.toFixed(1)}s linear ${p.delay.toFixed(1)}s infinite`,
            } as CSSProperties
          }
        />
      ))}

      {/* Vignette + fade into the page below */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.6))]" />
      <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-b from-transparent to-[#0d0d0d]" />
    </div>
  );
}

/**
 * Flowing ribbons of light in the brand blue, used behind the services cards.
 * Decorative SVG: it stretches to fill its (positioned) parent.
 */

// Bright ribbon edges, drawn twice: once blurred (glow) and once as a fine line.
const EDGES = [
  { d: "M0,0 C70,80 85,170 80,270 C76,390 110,460 185,530 C280,610 325,690 333,765", stroke: "url(#lr-edge-left)" },
  { d: "M0,120 C55,170 80,220 80,270", stroke: "url(#lr-edge-left)" },
  { d: "M0,430 C90,470 150,505 240,540 C420,615 520,690 700,765", stroke: "url(#lr-edge-sweep)" },
  { d: "M900,0 C980,50 1080,60 1200,145", stroke: "url(#lr-edge-right)" },
  { d: "M785,0 C840,90 900,150 1000,180 C1100,210 1160,250 1200,290", stroke: "url(#lr-edge-soft)" },
  { d: "M1200,305 C1050,350 990,420 940,500 C905,560 890,650 880,765", stroke: "url(#lr-edge-soft)" },
  { d: "M333,765 C400,680 560,600 740,603 C900,610 1000,700 1160,765", stroke: "url(#lr-edge-soft)" },
];

export default function LightRibbons({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 765"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 size-full ${className}`}
    >
      <defs>
        <radialGradient id="lr-bright-left" gradientUnits="userSpaceOnUse" cx="10" cy="360" r="230">
          <stop offset="0" stopColor="#b9dcff" />
          <stop offset="0.3" stopColor="#0a84ff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#0a84ff" stopOpacity="0.08" />
        </radialGradient>
        <linearGradient id="lr-sail-left" gradientUnits="userSpaceOnUse" x1="0" y1="500" x2="330" y2="640">
          <stop offset="0" stopColor="#0a84ff" stopOpacity="0.5" />
          <stop offset="0.6" stopColor="#0a84ff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#0a84ff" stopOpacity="0.32" />
        </linearGradient>
        <linearGradient id="lr-veil-left" gradientUnits="userSpaceOnUse" x1="90" y1="300" x2="350" y2="700">
          <stop offset="0" stopColor="#0a84ff" stopOpacity="0.4" />
          <stop offset="1" stopColor="#0a84ff" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id="lr-bright-right" gradientUnits="userSpaceOnUse" x1="1120" y1="110" x2="1090" y2="-20">
          <stop offset="0" stopColor="#c8e3ff" />
          <stop offset="0.25" stopColor="#0a84ff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#0a84ff" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="lr-veil-right" gradientUnits="userSpaceOnUse" x1="860" y1="0" x2="1180" y2="270">
          <stop offset="0" stopColor="#0a84ff" stopOpacity="0.4" />
          <stop offset="0.5" stopColor="#0a84ff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#0a84ff" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="lr-fall-right" gradientUnits="userSpaceOnUse" x1="960" y1="430" x2="1200" y2="600">
          <stop offset="0" stopColor="#0a84ff" stopOpacity="0.3" />
          <stop offset="1" stopColor="#0a84ff" stopOpacity="0.03" />
        </linearGradient>
        <linearGradient id="lr-wave" gradientUnits="userSpaceOnUse" x1="0" y1="600" x2="0" y2="765">
          <stop offset="0" stopColor="#0a84ff" stopOpacity="0.32" />
          <stop offset="1" stopColor="#0a84ff" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="lr-edge-left" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="765">
          <stop offset="0" stopColor="#7cc0ff" stopOpacity="0.5" />
          <stop offset="0.45" stopColor="#e6f3ff" />
          <stop offset="1" stopColor="#5cb0ff" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="lr-edge-sweep" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="700" y2="0">
          <stop offset="0" stopColor="#e6f3ff" />
          <stop offset="0.35" stopColor="#7cc0ff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#0a84ff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lr-edge-right" gradientUnits="userSpaceOnUse" x1="900" y1="0" x2="1200" y2="0">
          <stop offset="0" stopColor="#7cc0ff" stopOpacity="0.4" />
          <stop offset="0.7" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id="lr-edge-soft" gradientUnits="userSpaceOnUse" x1="333" y1="0" x2="1200" y2="0">
          <stop offset="0" stopColor="#5cb0ff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#5cb0ff" stopOpacity="0.6" />
        </linearGradient>
        <filter id="lr-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* Ribbon surfaces */}
      <path fill="url(#lr-sail-left)" d="M0,0 C70,80 85,170 80,270 C76,390 110,460 185,530 C280,610 325,690 333,765 L0,765 Z" />
      <path fill="url(#lr-veil-left)" d="M82,235 C130,310 230,350 290,450 C340,540 350,650 360,765 L333,765 C325,690 280,610 185,530 C110,460 76,390 82,235 Z" />
      <path fill="url(#lr-bright-left)" d="M0,120 C55,170 80,220 80,270 C76,390 110,460 185,530 C120,490 60,450 0,430 Z" />
      <path fill="url(#lr-veil-right)" d="M785,0 C840,90 900,150 1000,180 C1100,210 1160,250 1200,290 L1200,145 C1080,60 980,50 900,0 Z" />
      <path fill="url(#lr-bright-right)" d="M900,0 C980,50 1080,60 1200,145 L1200,0 Z" />
      <path fill="url(#lr-fall-right)" d="M1200,305 C1050,350 990,420 940,500 C905,560 890,650 880,765 L1200,765 Z" />
      <path fill="url(#lr-wave)" d="M333,765 C400,680 560,600 740,603 C900,610 1000,700 1160,765 Z" />

      {/* Edges */}
      <g fill="none" filter="url(#lr-glow)" strokeWidth="7" opacity="0.7">
        {EDGES.map((e) => (
          <path key={e.d} d={e.d} stroke={e.stroke} />
        ))}
      </g>
      <g fill="none" strokeWidth="1.25">
        {EDGES.map((e) => (
          <path key={e.d} d={e.d} stroke={e.stroke} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  );
}

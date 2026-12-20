// Line-art diagrams for the "Why Vhonani" cards. Pure SVG, no client code.
// All share a 240×190 viewBox; text labels are passed in so they can be translated.
import type { ReactNode } from "react";

const INK = "#52524b"; // dark strokes / fills
const LINE = "#c9c9c4"; // light strokes
const LABEL = "#9a9a94";

const labelProps = {
  fill: LABEL,
  fontSize: 7.5,
  fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace",
  textAnchor: "middle" as const,
};

function Svg({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 240 190" role="img" aria-label={label} className="h-auto w-full max-w-72">
      {children}
    </svg>
  );
}

/** Data → Models → Decisions → Actions: a network with one highlighted path. */
export function TechDiagram({ labels }: { labels: string[] }) {
  const xs = [30, 92, 154, 216];
  const cols = [
    [42, 88, 136],
    [28, 78, 130],
    [56, 118],
    [42, 90, 140],
  ];
  const links: [number, number, number, number][] = [
    // [col, row, nextRow] — gray connections between neighbouring columns
    [0, 0, 0], [0, 0, 2], [0, 1, 0], [0, 1, 1], [0, 2, 2],
    [1, 0, 1], [1, 1, 0], [1, 1, 1], [1, 2, 0], [1, 2, 1],
    [2, 0, 1], [2, 0, 2], [2, 1, 0], [2, 1, 1], [2, 1, 2],
  ].map(([c, r, n]) => [xs[c], cols[c][r], xs[c + 1], cols[c + 1][n]]);
  const path: [number, number][] = [
    [xs[0], cols[0][2]],
    [xs[1], cols[1][1]],
    [xs[2], cols[2][0]],
    [xs[3], cols[3][0]],
  ];
  const onPath = (x: number, y: number) => path.some(([px, py]) => px === x && py === y);

  return (
    <Svg label={labels.join(" → ")}>
      {xs.map((x) => (
        <line key={x} x1={x} y1={14} x2={x} y2={156} stroke={LINE} strokeDasharray="2 3" strokeWidth={0.6} />
      ))}
      {links.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={LINE} strokeWidth={0.9} />
      ))}
      <polyline points={path.map((p) => p.join(",")).join(" ")} fill="none" stroke={INK} strokeWidth={1.4} />
      {cols.map((ys, c) =>
        ys.map((y) => {
          const dark = onPath(xs[c], y);
          return (
            <circle key={`${c}-${y}`} cx={xs[c]} cy={y} r={dark ? 3 : 2.6} fill={dark ? INK : "#fff"} stroke={dark ? INK : "#a1a19b"} strokeWidth={0.9} />
          );
        }),
      )}
      {xs.map((x, i) => (
        <text key={x} x={x} y={176} {...labelProps}>
          {labels[i]}
        </text>
      ))}
    </Svg>
  );
}

/** Team ∩ Business ∩ Proximity — a Venn diagram. */
export function SupportDiagram({ labels }: { labels: string[] }) {
  const r = 46;
  const a = { x: 96, y: 72 };
  const b = { x: 150, y: 72 };
  const c = { x: 123, y: 118 };
  const center = { x: 123, y: 90 };
  const dots = [
    { x: 76, y: 82 },
    { x: 170, y: 82 },
    { x: 123, y: 140 },
  ];
  return (
    <Svg label={labels.join(", ")}>
      <defs>
        <clipPath id="why-venn-b">
          <circle cx={b.x} cy={b.y} r={r} />
        </clipPath>
      </defs>
      {/* Team ∩ Business */}
      <circle cx={a.x} cy={a.y} r={r} fill="#ecebe7" clipPath="url(#why-venn-b)" />
      {[a, b, c].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={r} fill="none" stroke={INK} strokeWidth={1} />
      ))}
      {dots.map((d, i) => (
        <g key={i}>
          <line x1={d.x} y1={d.y} x2={center.x} y2={center.y} stroke={INK} strokeWidth={0.8} />
          <circle cx={d.x} cy={d.y} r={2.4} fill={INK} />
        </g>
      ))}
      <circle cx={center.x} cy={center.y} r={2.8} fill={INK} />
      <text x={70} y={69} {...labelProps} fill={INK}>{labels[0]}</text>
      <text x={176} y={69} {...labelProps} fill={INK}>{labels[1]}</text>
      <text x={123} y={153} {...labelProps} fill={INK}>{labels[2]}</text>
    </Svg>
  );
}

/** Value over time: an accelerating curve vs. a slow staircase. */
export function ResultsDiagram({ labels }: { labels: string[] }) {
  const left = 24;
  const right = 222;
  const top = 26;
  const bottom = 156;
  const grid = [];
  for (let x = left; x <= right; x += 16.5) grid.push(<line key={`x${x}`} x1={x} y1={top} x2={x} y2={bottom} stroke="#efefec" strokeWidth={0.6} />);
  for (let y = top; y <= bottom; y += 16.25) grid.push(<line key={`y${y}`} x1={left} y1={y} x2={right} y2={y} stroke="#efefec" strokeWidth={0.6} />);

  return (
    <Svg label={`${labels[0]} / ${labels[1]}`}>
      {grid}
      <text x={left} y={16} {...labelProps} textAnchor="start">{labels[0]}</text>
      <text x={right} y={176} {...labelProps} textAnchor="end">{labels[1]}</text>
      {/* Slow, step-by-step growth */}
      <polyline
        points={`${left},${bottom} 88,${bottom} 88,151 120,151 120,140 150,140 150,126 176,126 176,106 198,106 198,92 222,92`}
        fill="none"
        stroke="#b4b4ae"
        strokeWidth={0.9}
      />
      <circle cx={222} cy={92} r={2.2} fill="#a1a19b" />
      {/* Compounding value */}
      <path d={`M${left},${bottom} C 120,${bottom} 190,120 ${right},${top + 4}`} fill="none" stroke={INK} strokeWidth={1.4} />
      <circle cx={right} cy={top + 4} r={2.8} fill={INK} />
    </Svg>
  );
}

/** Connect → Learn → Evolve: overlapping cycles with a path through them. */
export function IntegrationDiagram({ labels }: { labels: string[] }) {
  const xs = [56, 98, 140, 182];
  const pts: [number, number][] = [
    [32, 58],
    [72, 92],
    [112, 96],
    [152, 96],
    [204, 60],
  ];
  return (
    <Svg label={labels.join(" → ")}>
      {xs.map((x) => (
        <circle key={x} cx={x} cy={90} r={44} fill="none" stroke={INK} strokeWidth={0.9} />
      ))}
      <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="#8a8a84" strokeWidth={0.8} />
      {/* arrow head at the end */}
      <path d="M204,60 l-7,0.5 M204,60 l-2.5,6.5" stroke="#8a8a84" strokeWidth={0.9} fill="none" strokeLinecap="round" />
      {pts.slice(0, 4).map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={2.6} fill={INK} />
      ))}
      {labels.map((l, i) => (
        <text key={l} x={72 + i * 48} y={158} {...labelProps}>
          {l}
        </text>
      ))}
    </Svg>
  );
}

/** Layers of protection: an isometric stack with a protected core. */
export function SecurityDiagram({ label }: { label: string }) {
  const plate = (cy: number) => `30,${cy} 120,${cy - 42} 210,${cy} 120,${cy + 42}`;
  const edge = (cy: number, t = 4) => `30,${cy} 30,${cy + t} 120,${cy + 42 + t} 210,${cy + t} 210,${cy}`;
  return (
    <Svg label={label}>
      {/* bottom plate */}
      <polygon points={plate(122)} fill="#fff" stroke="#b4b4ae" strokeWidth={0.8} />
      <polyline points={edge(122)} fill="none" stroke="#b4b4ae" strokeWidth={0.8} />
      {/* protected core */}
      <polygon points={plate(100)} fill={INK} />
      <polyline points={edge(100, 5)} fill={INK} stroke={INK} strokeWidth={1} />
      {/* top plate */}
      <polygon points={plate(78)} fill="#fff" stroke="#a1a19b" strokeWidth={0.8} />
      <polyline points={edge(78)} fill="#fff" stroke="#a1a19b" strokeWidth={0.8} />
      {/* incoming request, checked at the top layer */}
      <line x1={120} y1={6} x2={120} y2={64} stroke="#8a8a84" strokeWidth={0.9} />
      <path d="M116,59 L120,65 L124,59" fill="none" stroke="#8a8a84" strokeWidth={0.9} />
    </Svg>
  );
}

/** Local knowledge: a dense web of connections around one centre. */
export function LocalDiagram({ label }: { label: string }) {
  const c = { x: 121, y: 94 };
  const P: [number, number][] = [
    [78, 16],
    [150, 28],
    [218, 64],
    [206, 132],
    [146, 168],
    [70, 158],
    [22, 124],
    [18, 46],
  ];
  return (
    <Svg label={label}>
      <circle cx={c.x} cy={c.y} r={58} fill="none" stroke={LINE} strokeDasharray="2 3" strokeWidth={0.7} />
      <polygon points={P.map((p) => p.join(",")).join(" ")} fill="none" stroke="#a1a19b" strokeWidth={0.8} />
      {P.map(([x, y], i) => {
        const [x3, y3] = P[(i + 3) % P.length];
        return <line key={i} x1={x} y1={y} x2={x3} y2={y3} stroke={LINE} strokeWidth={0.7} />;
      })}
      {[P[0], P[3], P[1], P[5], P[7]].map(([x, y], i) => (
        <line key={i} x1={c.x} y1={c.y} x2={x} y2={y} stroke="#6f6f69" strokeWidth={0.8} />
      ))}
      <circle cx={c.x} cy={c.y} r={34} fill="none" stroke={INK} strokeWidth={1} />
      <circle cx={c.x} cy={c.y} r={6} fill="none" stroke={INK} strokeWidth={0.8} />
      <circle cx={c.x} cy={c.y} r={3} fill={INK} />
      {P.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2.4} fill="#fff" stroke="#8a8a84" strokeWidth={0.8} />
      ))}
    </Svg>
  );
}

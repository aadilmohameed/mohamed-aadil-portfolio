"use client";

const nodes = [
  { x: 90, y: 140 }, { x: 260, y: 90 }, { x: 430, y: 180 }, { x: 620, y: 110 },
  { x: 800, y: 190 }, { x: 970, y: 130 }, { x: 1100, y: 220 }, { x: 200, y: 320 },
  { x: 400, y: 400 }, { x: 610, y: 340 }, { x: 790, y: 420 }, { x: 980, y: 360 },
  { x: 350, y: 560 }, { x: 560, y: 600 }, { x: 750, y: 560 }, { x: 130, y: 480 }
];

const links: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6],
  [1, 7], [2, 9], [3, 9], [4, 10], [5, 11], [7, 8],
  [8, 9], [9, 10], [10, 11], [7, 15], [8, 12], [9, 13],
  [10, 14], [12, 13], [13, 14]
];

export default function NetworkBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Base grid + subtle dot layer to suggest a global/enterprise map */}
      <div className="absolute inset-0 grid-overlay [mask-image:radial-gradient(ellipse_65%_65%_at_50%_0%,black_10%,transparent_78%)]" />
      <div className="absolute inset-0 dot-grid opacity-[0.35] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_20%,black_0%,transparent_70%)]" />

      {/* Glow field */}
      <div className="absolute left-1/2 top-[-12%] h-[620px] w-[980px] -translate-x-1/2 rounded-full bg-hero-glow blur-3xl" />
      <div className="absolute right-[6%] top-[30%] h-[280px] w-[280px] rounded-full bg-accent/10 blur-[100px]" />
      <div className="absolute left-[4%] top-[55%] h-[260px] w-[260px] rounded-full bg-accent/[0.08] blur-[100px]" />

      {/* Security node network */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.32]"
        viewBox="0 0 1200 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="#2563EB" strokeWidth="1">
          {links.map(([a, b], i) => (
            <line
              key={`${a}-${b}`}
              x1={nodes[a].x}
              y1={nodes[a].y}
              x2={nodes[b].x}
              y2={nodes[b].y}
              strokeDasharray="6 10"
              className="animate-dash-flow"
              style={{ animationDelay: `${(i % 6) * 0.8}s`, animationDuration: `${18 + (i % 5) * 3}s` }}
            />
          ))}
        </g>
        <g fill="#60A5FA">
          {nodes.map((n, i) => (
            <circle
              key={i}
              cx={n.x}
              cy={n.y}
              r={i % 3 === 0 ? 3.5 : 2.5}
              className="animate-node-pulse"
              style={{ animationDelay: `${(i % 8) * 0.35}s` }}
            />
          ))}
        </g>
      </svg>

      {/* Vertical scan line for a subtle "live telemetry" feel */}
      <div className="absolute inset-x-0 top-0 h-full overflow-hidden opacity-[0.06]">
        <div className="animate-scan-line h-40 w-full bg-gradient-to-b from-transparent via-accent-light to-transparent" />
      </div>
    </div>
  );
}

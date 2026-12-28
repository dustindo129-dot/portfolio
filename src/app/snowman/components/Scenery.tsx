import { motion } from "framer-motion";

/**
 * The outdoor winter wonderland backdrop: bright sky, a soft sun, rounded
 * distant hills, layered pines, string lights and a sparkling snow floor.
 * `lit` brightens the Christmas lights for the final celebration.
 */
export default function Scenery({ lit }: { lit: boolean }) {
  const bulbs = [
    "#ffd93b",
    "#e63946",
    "#4cc9f0",
    "#90e36b",
    "#ff7bac",
    "#ffb347",
  ];

  return (
    <svg
      aria-hidden
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMax slice"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="sc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7ec6ef" />
          <stop offset="0.55" stopColor="#a9ddf5" />
          <stop offset="1" stopColor="#d6eeff" />
        </linearGradient>
        <radialGradient id="sc-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffdf0" stopOpacity="0.95" />
          <stop offset="0.4" stopColor="#fff2b8" stopOpacity="0.6" />
          <stop offset="1" stopColor="#fff2b8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sc-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dcefff" />
        </linearGradient>
        <linearGradient id="sc-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eaf7ff" />
          <stop offset="1" stopColor="#c6e6fb" />
        </linearGradient>
        <linearGradient id="sc-pine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f8f5b" />
          <stop offset="1" stopColor="#1c6b43" />
        </linearGradient>
        <linearGradient id="sc-pine-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fb9d6" />
          <stop offset="1" stopColor="#6f9ec2" />
        </linearGradient>
      </defs>

      {/* sky + sun */}
      <rect width="1600" height="1000" fill="url(#sc-sky)" />
      <circle cx="1320" cy="190" r="320" fill="url(#sc-sun)" />
      <circle cx="1320" cy="190" r="66" fill="#fffef4" opacity="0.9" />

      {/* far rolling hills */}
      <path d="M0 560 Q 300 470 620 540 T 1180 520 T 1600 560 V1000 H0 Z" fill="#dff2ff" opacity="0.8" />
      <path d="M0 640 Q 360 560 760 630 T 1600 620 V1000 H0 Z" fill="url(#sc-hill)" />

      {/* distant pine silhouettes */}
      <g fill="url(#sc-pine-far)" opacity="0.85">
        <FarPine x={150} y={610} s={0.8} />
        <FarPine x={430} y={636} s={0.55} />
        <FarPine x={980} y={624} s={0.7} />
        <FarPine x={1180} y={606} s={0.95} />
        <FarPine x={1420} y={636} s={0.6} />
      </g>

      {/* snow floor */}
      <path d="M0 700 Q 400 650 820 700 T 1600 706 V1000 H0 Z" fill="url(#sc-ground)" />
      <ellipse cx="800" cy="930" rx="760" ry="150" fill="#ffffff" opacity="0.7" />

      {/* foreground decorated pines */}
      <DecoPine x={210} y={760} s={1.25} lit={lit} bulbs={bulbs} seed={1} />
      <DecoPine x={1400} y={770} s={1.35} lit={lit} bulbs={bulbs} seed={4} />

      {/* string of lights across the top */}
      <StringLights lit={lit} bulbs={bulbs} />

      {/* sparkles on the snow */}
      <g fill="#ffffff">
        {SPARKLES.map((p, i) => (
          <motion.circle
            key={i}
            cx={p[0]}
            cy={p[1]}
            r={p[2]}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 2 + (i % 4), repeat: Infinity, delay: (i % 7) * 0.3 }}
          />
        ))}
      </g>
    </svg>
  );
}

function FarPine({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 0 L-55 0 L-30 -55 L-45 -55 L-22 -108 L-34 -108 L0 -170 L34 -108 L22 -108 L45 -55 L30 -55 L55 0 Z"
    />
  );
}

function DecoPine({
  x,
  y,
  s,
  lit,
  bulbs,
  seed,
}: {
  x: number;
  y: number;
  s: number;
  lit: boolean;
  bulbs: string[];
  seed: number;
}) {
  // bulbs nestled in the branches
  const spots = [
    [-40, -70],
    [38, -90],
    [-18, -120],
    [30, -150],
    [-34, -175],
    [12, -200],
    [-10, -235],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* trunk */}
      <rect x="-12" y="-26" width="24" height="40" rx="6" fill="#6b4a2b" />
      {/* tiers */}
      <g fill="url(#sc-pine)">
        <path d="M0 0 L-90 0 L0 -120 Z" />
        <path d="M0 -70 L-78 -70 L0 -180 Z" />
        <path d="M0 -140 L-62 -140 L0 -240 Z" />
        <path d="M0 0 L90 0 L0 -120 Z" />
        <path d="M0 -70 L78 -70 L0 -180 Z" />
        <path d="M0 -140 L62 -140 L0 -240 Z" />
      </g>
      {/* snow caps */}
      <g fill="#ffffff" opacity="0.92">
        <path d="M0 -120 L-44 -58 Q -10 -74 0 -120 Z" />
        <path d="M0 -180 L-40 -120 Q -8 -136 0 -180 Z" />
        <path d="M0 -240 L-34 -186 Q -6 -200 0 -240 Z" />
        <path d="M0 -118 L40 -70 Q 14 -92 0 -118 Z" />
      </g>
      {/* colourful bulbs */}
      {spots.map((p, i) => {
        const c = bulbs[(i + seed) % bulbs.length];
        return (
          <g key={i}>
            {lit && <circle cx={p[0]} cy={p[1]} r="12" fill={c} opacity="0.5" />}
            <circle cx={p[0]} cy={p[1]} r="5.5" fill={c} opacity={lit ? 1 : 0.9} />
            {lit && <circle cx={p[0] - 1.5} cy={p[1] - 1.5} r="1.8" fill="#fff" />}
          </g>
        );
      })}
      {/* star */}
      <Star x={0} y={-258} r={14} lit={lit} />
    </g>
  );
}

function Star({ x, y, r, lit }: { x: number; y: number; r: number; lit: boolean }) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rad = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.44;
    pts.push(`${x + Math.cos(rad) * rr},${y + Math.sin(rad) * rr}`);
  }
  return (
    <g>
      {lit && <circle cx={x} cy={y} r={r * 1.8} fill="#ffe27a" opacity="0.6" />}
      <polygon points={pts.join(" ")} fill="#ffd93b" stroke="#f0b400" strokeWidth="1.5" />
    </g>
  );
}

function StringLights({ lit, bulbs }: { lit: boolean; bulbs: string[] }) {
  const count = 14;
  const path = (i: number) => {
    const x = 60 + (i / (count - 1)) * 1480;
    const t = i / (count - 1);
    const y = 60 + Math.sin(t * Math.PI) * 70 + 40 * Math.sin(t * 6);
    return [x, Math.min(y, 150)];
  };
  return (
    <g>
      <path
        d={`M40 70 Q 400 220 800 150 T 1560 80`}
        fill="none"
        stroke="#5b6b7a"
        strokeWidth="3"
        opacity="0.6"
      />
      {Array.from({ length: count }, (_, i) => {
        const [x, y] = path(i);
        const c = bulbs[i % bulbs.length];
        return (
          <g key={i}>
            <line x1={x} y1={y - 8} x2={x} y2={y} stroke="#5b6b7a" strokeWidth="2" />
            {lit && <circle cx={x} cy={y + 6} r="14" fill={c} opacity="0.45" />}
            <motion.circle
              cx={x}
              cy={y + 6}
              r="7"
              fill={c}
              animate={lit ? { opacity: [0.7, 1, 0.7] } : { opacity: 0.85 }}
              transition={{ duration: 1.6, repeat: Infinity, delay: (i % 5) * 0.25 }}
            />
          </g>
        );
      })}
    </g>
  );
}

const SPARKLES: [number, number, number][] = [
  [180, 820, 2.5],
  [360, 880, 2],
  [540, 840, 3],
  [720, 900, 2.2],
  [900, 860, 2.6],
  [1080, 910, 2],
  [1260, 850, 3],
  [1440, 890, 2.3],
  [280, 760, 1.8],
  [640, 800, 2],
  [1000, 790, 2.4],
  [1340, 800, 1.9],
];

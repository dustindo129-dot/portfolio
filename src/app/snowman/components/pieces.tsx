import { motion, type MotionValue } from "framer-motion";

/**
 * Shared SVG gradients/filters, referenced document-wide by url(#id).
 * Rendered once near the top of the stage.
 */
export function SnowDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
      <defs>
        <radialGradient id="sm-ball" cx="0.38" cy="0.3" r="0.78">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.62" stopColor="#f1f8ff" />
          <stop offset="1" stopColor="#cbe3f6" />
        </radialGradient>
        <linearGradient id="sm-carrot" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffa652" />
          <stop offset="1" stopColor="#ef6a16" />
        </linearGradient>
        <linearGradient id="sm-hat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f434a" />
          <stop offset="1" stopColor="#1f2227" />
        </linearGradient>
        <radialGradient id="sm-coal" cx="0.35" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#575c64" />
          <stop offset="1" stopColor="#23262b" />
        </radialGradient>
        <linearGradient id="sm-twig" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a5c32" />
          <stop offset="1" stopColor="#6a4424" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** A fluffy snowball. Fills its wrapper. */
export function Ball() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ display: "block", overflow: "visible" }}>
      <circle cx="50" cy="50" r="48" fill="url(#sm-ball)" stroke="#dceffb" strokeWidth="1" />
      <circle cx="50" cy="50" r="47" fill="none" stroke="#bfe0f5" strokeWidth="0.6" opacity="0.5" />
      <circle cx="33" cy="34" r="3.4" fill="#ffffff" opacity="0.85" />
      <circle cx="60" cy="24" r="1.8" fill="#ffffff" opacity="0.7" />
      <circle cx="70" cy="60" r="2.2" fill="#e6f3ff" opacity="0.7" />
    </svg>
  );
}

/** Eyes (with following pupils), rosy cheeks, coal smile. Fills the head wrapper. */
export function Face({
  pupilX,
  pupilY,
  blink,
  happy,
}: {
  pupilX: MotionValue<number>;
  pupilY: MotionValue<number>;
  blink: boolean;
  happy: boolean;
}) {
  return (
    <svg viewBox="0 0 136 136" width="100%" height="100%" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {/* cheeks */}
      <circle cx="44" cy="78" r="10" fill="#ff9db0" opacity="0.55" />
      <circle cx="92" cy="78" r="10" fill="#ff9db0" opacity="0.55" />
      {/* eyes */}
      <g>
        <motion.g animate={{ scaleY: blink ? 0.1 : 1 }} transition={{ duration: 0.12 }} style={{ originY: "60px" }}>
          <circle cx="52" cy="60" r="8.5" fill="#26292f" />
          <motion.circle cx="52" cy="60" r="3" fill="#fff" style={{ x: pupilX, y: pupilY }} />
        </motion.g>
        <motion.g animate={{ scaleY: blink ? 0.1 : 1 }} transition={{ duration: 0.12 }} style={{ originY: "60px" }}>
          <circle cx="84" cy="60" r="8.5" fill="#26292f" />
          <motion.circle cx="84" cy="60" r="3" fill="#fff" style={{ x: pupilX, y: pupilY }} />
        </motion.g>
      </g>
      {/* coal smile */}
      {happy ? (
        <path d="M46 92 Q68 118 90 92" fill="none" stroke="#26292f" strokeWidth="5" strokeLinecap="round" />
      ) : (
        [0, 1, 2, 3, 4].map((i) => {
          const a = Math.PI * (0.18 + i * 0.16);
          const cx = 68 + Math.cos(a) * 26;
          const cy = 86 + Math.sin(a) * 18;
          return <circle key={i} cx={cx} cy={cy} r="3.1" fill="#26292f" />;
        })
      )}
    </svg>
  );
}

export function Hat() {
  return (
    <svg viewBox="0 0 170 140" width="100%" height="100%" style={{ display: "block", overflow: "visible" }}>
      <ellipse cx="85" cy="120" rx="80" ry="17" fill="url(#sm-hat)" />
      <rect x="28" y="98" width="114" height="22" rx="10" fill="url(#sm-hat)" />
      <rect x="40" y="20" width="90" height="86" rx="10" fill="url(#sm-hat)" />
      <rect x="40" y="80" width="90" height="20" fill="#e63946" />
      <rect x="40" y="80" width="90" height="6" fill="#ff6472" opacity="0.7" />
      <rect x="48" y="26" width="10" height="74" rx="5" fill="#ffffff" opacity="0.12" />
      <ellipse cx="85" cy="20" rx="45" ry="10" fill="#4a4e55" />
    </svg>
  );
}

export function Scarf() {
  return (
    <svg viewBox="0 0 230 190" width="100%" height="100%" style={{ display: "block", overflow: "visible" }}>
      {/* neck wrap */}
      <path d="M18 44 Q115 104 212 44 L212 86 Q115 140 18 86 Z" fill="#e63946" />
      {/* knit stripes on wrap */}
      <path d="M18 56 Q115 116 212 56" fill="none" stroke="#fff4ee" strokeWidth="6" opacity="0.8" />
      <path d="M18 72 Q115 128 212 72" fill="none" stroke="#b81f2d" strokeWidth="5" opacity="0.7" />
      {/* hanging tail */}
      <path d="M150 92 L196 176 L150 186 L120 108 Z" fill="#e63946" />
      <path d="M150 112 L188 140" stroke="#fff4ee" strokeWidth="6" opacity="0.8" />
      <path d="M142 140 L176 166" stroke="#fff4ee" strokeWidth="6" opacity="0.8" />
      {/* fringe */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={150 + i * 12} y={178} width="6" height="14" rx="3" fill="#c21d2b" transform={`rotate(${8 + i * 3} ${153 + i * 12} 178)`} />
      ))}
    </svg>
  );
}

export function Nose() {
  return (
    <svg viewBox="0 0 130 56" width="100%" height="100%" style={{ display: "block", overflow: "visible" }}>
      <path d="M4 28 L120 9 Q130 28 120 47 Z" fill="url(#sm-carrot)" />
      <path d="M40 20 L44 36" stroke="#d9590f" strokeWidth="2.2" opacity="0.6" strokeLinecap="round" />
      <path d="M66 16 L70 40" stroke="#d9590f" strokeWidth="2.2" opacity="0.6" strokeLinecap="round" />
      <path d="M92 13 L95 43" stroke="#d9590f" strokeWidth="2.2" opacity="0.6" strokeLinecap="round" />
      <path d="M8 24 L110 12" stroke="#ffd0a0" strokeWidth="2" opacity="0.6" strokeLinecap="round" />
    </svg>
  );
}

export function Coal() {
  return (
    <svg viewBox="0 0 44 44" width="100%" height="100%" style={{ display: "block", overflow: "visible" }}>
      <circle cx="22" cy="22" r="18" fill="url(#sm-coal)" />
      <circle cx="16" cy="15" r="4.5" fill="#ffffff" opacity="0.22" />
    </svg>
  );
}

/** A twig arm. `flip` mirrors it for the other side. */
export function Arm({ flip }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 170 96"
      width="100%"
      height="100%"
      style={{ display: "block", overflow: "visible", transform: flip ? "scaleX(-1)" : undefined }}
    >
      <path d="M6 66 Q78 46 156 16" fill="none" stroke="url(#sm-twig)" strokeWidth="9" strokeLinecap="round" />
      <path d="M104 34 L128 10" fill="none" stroke="url(#sm-twig)" strokeWidth="7" strokeLinecap="round" />
      <path d="M120 27 L158 40" fill="none" stroke="url(#sm-twig)" strokeWidth="7" strokeLinecap="round" />
      <path d="M58 54 L70 34" fill="none" stroke="url(#sm-twig)" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

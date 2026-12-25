import { useMemo } from "react";

/** A gently swagged string of warm fairy lights across the top of the scene. */
export default function FairyLights() {
  const bulbs = useMemo(() => {
    const n = 26;
    return Array.from({ length: n }, (_, i) => {
      const t = i / (n - 1);
      const x = t * 100;
      // two gentle swags
      const y = 6 + Math.sin(t * Math.PI * 2) * 4 + Math.sin(t * Math.PI) * 3;
      const hue = i % 3 === 0 ? "#ffd98a" : i % 3 === 1 ? "#ffe9b8" : "#ffcf6e";
      return { x, y, hue, delay: (i % 5) * 0.4 + Math.random() * 0.6 };
    });
  }, []);

  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 5,
        overflow: "hidden",
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ position: "absolute", inset: 0 }}
      >
        <path
          d={`M 0 5 ${bulbs.map((b) => `L ${b.x} ${b.y}`).join(" ")} L 100 5`}
          fill="none"
          stroke="rgba(60,40,20,0.5)"
          strokeWidth="0.25"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {bulbs.map((b, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: 8,
            height: 8,
            marginLeft: -4,
            marginTop: -4,
            borderRadius: "50%",
            background: b.hue,
            boxShadow: `0 0 8px 2px ${b.hue}, 0 0 18px 6px ${b.hue}66`,
            animation: `twinkle 3s ease-in-out ${b.delay}s infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.55; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
}

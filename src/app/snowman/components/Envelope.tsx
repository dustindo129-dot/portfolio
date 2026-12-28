import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  type PanInfo,
  type MotionValue,
} from "framer-motion";
import { audio } from "../audio";

type Step = "buried" | "closed" | "lifted" | "unsealed";

/**
 * Scene 4 — the buried envelope. The recipient brushes snow away along their
 * actual pointer path, then picks up the envelope, breaks the snowflake seal
 * and pulls out the card (which fires onOpen → the greeting reveal).
 */
export default function Envelope({
  onFirstInteract,
  onOpen,
}: {
  onFirstInteract: () => void;
  onOpen: () => void;
}) {
  const [step, setStep] = useState<Step>("buried");
  const hintFor: Record<Step, string> = {
    buried: "Brush the snow away",
    closed: "Pick up the envelope",
    lifted: "Break the snowflake seal",
    unsealed: "Pull the card out",
  };

  const lift = useMotionValue(0);
  const cardPull = useMotionValue(0);

  const pickUp = () => {
    setStep("lifted");
    audio.crunch();
    animate(lift, 1, { type: "spring", stiffness: 120, damping: 16 });
  };
  const breakSeal = () => {
    if (step !== "lifted") return;
    setStep("unsealed");
    audio.pop();
    audio.chime();
  };
  const pullCard = () => {
    if (step !== "unsealed") return;
    audio.fanfare();
    animate(cardPull, 1, { duration: 0.5 });
    window.setTimeout(onOpen, 480);
  };

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        bottom: "10%",
        transform: "translateX(-50%)",
        width: "min(82vw, 340px)",
        zIndex: 24,
      }}
    >
      {/* magical glow */}
      <motion.div
        aria-hidden
        animate={{ opacity: step === "buried" ? [0.25, 0.5, 0.25] : [0.4, 0.75, 0.4] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        style={{
          position: "absolute",
          inset: "-30% -18%",
          background:
            "radial-gradient(ellipse at center, rgba(120,190,255,0.7), rgba(255,220,130,0.35) 45%, transparent 70%)",
          filter: "blur(6px)",
          pointerEvents: "none",
        }}
      />

      <motion.div style={{ position: "relative", y: useLiftY(lift) }}>
        <EnvelopeArt
          step={step}
          cardPull={cardPull}
          onBreakSeal={breakSeal}
          onPullCard={pullCard}
          onFirstInteract={onFirstInteract}
        />

        {/* draggable handle to pick it up once uncovered */}
        {step === "closed" && (
          <motion.button
            aria-label="Pick up the envelope"
            className="grabbable"
            drag
            dragSnapToOrigin
            dragElastic={0.4}
            onPointerDown={onFirstInteract}
            onDrag={(_e: unknown, info: PanInfo) => {
              if (info.offset.y < -40 || Math.hypot(info.offset.x, info.offset.y) > 60) pickUp();
            }}
            onClick={pickUp}
            whileHover={{ scale: 1.03 }}
            style={{
              position: "absolute",
              inset: 0,
              background: "transparent",
              border: "none",
              cursor: "grab",
            }}
          />
        )}
      </motion.div>

      {/* brushing canvas sits on top while buried */}
      {step === "buried" && (
        <SnowBrush
          onFirstInteract={onFirstInteract}
          onUncovered={() => {
            setStep("closed");
            audio.chime();
          }}
        />
      )}

      {/* hint */}
      <motion.p
        key={step}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 0.95, y: 0 }}
        className="round"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: -46,
          textAlign: "center",
          margin: 0,
          fontWeight: 600,
          color: "#1f4e79",
          fontSize: "clamp(13px,3.4vw,16px)",
          textShadow: "0 1px 6px rgba(255,255,255,0.7)",
          pointerEvents: "none",
        }}
      >
        {hintFor[step]}
      </motion.p>
    </div>
  );
}

function useLiftY(lift: MotionValue<number>) {
  return useTransform(lift, [0, 1], [0, -40]);
}

function EnvelopeArt({
  step,
  cardPull,
  onBreakSeal,
  onPullCard,
  onFirstInteract,
}: {
  step: Step;
  cardPull: MotionValue<number>;
  onBreakSeal: () => void;
  onPullCard: () => void;
  onFirstInteract: () => void;
}) {
  const flapOpen = step === "unsealed";
  const cardY = useTransform(cardPull, [0, 1], [0, -120]);
  const cardScale = useTransform(cardPull, [0, 1], [1, 1.06]);

  return (
    <div style={{ position: "relative", width: "100%", aspectRatio: "320 / 224" }}>
      {/* the card peeking out, pulled upward */}
      <motion.div
        style={{
          position: "absolute",
          left: "10%",
          top: "4%",
          width: "80%",
          height: "90%",
          borderRadius: 10,
          background: "linear-gradient(180deg,#ffffff,#eaf6ff)",
          boxShadow: "0 10px 24px rgba(40,90,140,0.3)",
          y: cardY,
          scale: cardScale,
          zIndex: flapOpen ? 1 : 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {flapOpen && (
          <motion.button
            aria-label="Pull the card out"
            onClick={onPullCard}
            onPointerDown={onFirstInteract}
            drag="y"
            dragConstraints={{ top: -140, bottom: 0 }}
            dragSnapToOrigin
            onDragEnd={(_e: unknown, info: PanInfo) => {
              if (info.offset.y < -50) onPullCard();
            }}
            className="grabbable"
            whileHover={{ scale: 1.04 }}
            style={{
              width: "70%",
              padding: "10px 14px",
              borderRadius: 999,
              border: "none",
              background: "#367bc3",
              color: "#fff",
              fontWeight: 700,
              fontFamily: "Fredoka, sans-serif",
              letterSpacing: "0.04em",
              cursor: "grab",
            }}
          >
            Open
          </motion.button>
        )}
      </motion.div>

      {/* envelope back + body */}
      <svg viewBox="0 0 320 224" width="100%" height="100%" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <defs>
          <linearGradient id="env-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bfe6fb" />
            <stop offset="1" stopColor="#8ccbf0" />
          </linearGradient>
          <linearGradient id="env-flap" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a9dcf7" />
            <stop offset="1" stopColor="#7bbfe8" />
          </linearGradient>
        </defs>
        {/* body */}
        <rect x="8" y="40" width="304" height="176" rx="14" fill="url(#env-body)" stroke="#6fb3dd" strokeWidth="2" />
        {/* front pocket (hides card bottom) */}
        <path d="M8 216 L160 120 L312 216 Z" fill="#9fd4f2" stroke="#6fb3dd" strokeWidth="2" />
        <path d="M8 56 L160 150 L312 56" fill="none" stroke="#6fb3dd" strokeWidth="2" opacity="0.5" />
      </svg>

      {/* top flap (opens when unsealed) */}
      <motion.div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: "66%",
          transformOrigin: "top center",
          transformStyle: "preserve-3d",
          zIndex: flapOpen ? 0 : 3,
        }}
        animate={{ rotateX: flapOpen ? -162 : 0 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 320 150" width="100%" height="100%" style={{ display: "block" }}>
          <path d="M8 44 L160 150 L312 44 Q312 30 298 30 L22 30 Q8 30 8 44 Z" fill="url(#env-flap)" stroke="#6fb3dd" strokeWidth="2" />
        </svg>
      </motion.div>

      {/* snowflake wax seal */}
      {(step === "closed" || step === "lifted") && (
        <motion.button
          aria-label="Break the snowflake seal"
          onClick={onBreakSeal}
          onPointerDown={onFirstInteract}
          disabled={step !== "lifted"}
          drag={step === "lifted"}
          dragSnapToOrigin
          dragElastic={0.6}
          onDragEnd={(_e: unknown, info: PanInfo) => {
            if (Math.hypot(info.offset.x, info.offset.y) > 36) onBreakSeal();
          }}
          className={step === "lifted" ? "grabbable" : undefined}
          whileHover={step === "lifted" ? { scale: 1.08 } : undefined}
          animate={step === "lifted" ? { scale: [1, 1.06, 1] } : {}}
          transition={{ duration: 1.4, repeat: Infinity }}
          style={{
            position: "absolute",
            left: "50%",
            top: "46%",
            width: "20%",
            aspectRatio: "1",
            marginLeft: "-10%",
            marginTop: "-10%",
            borderRadius: "50%",
            border: "none",
            padding: 0,
            background: "radial-gradient(circle at 36% 32%, #5fa8e0, #2e6fb0)",
            boxShadow: "0 4px 10px rgba(30,70,120,0.4), inset 0 0 8px rgba(255,255,255,0.3)",
            zIndex: 4,
            cursor: step === "lifted" ? "grab" : "default",
          }}
        >
          <Snowflake />
        </motion.button>
      )}
    </div>
  );
}

function Snowflake() {
  return (
    <svg viewBox="0 0 48 48" width="100%" height="100%" style={{ display: "block" }}>
      <g stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" fill="none">
        {[0, 60, 120].map((d) => (
          <g key={d} transform={`rotate(${d} 24 24)`}>
            <line x1="24" y1="8" x2="24" y2="40" />
            <line x1="24" y1="13" x2="19" y2="18" />
            <line x1="24" y1="13" x2="29" y2="18" />
            <line x1="24" y1="35" x2="19" y2="30" />
            <line x1="24" y1="35" x2="29" y2="30" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* ----------------------- snow-brushing canvas ----------------------- */
function SnowBrush({
  onUncovered,
  onFirstInteract,
}: {
  onUncovered: () => void;
  onFirstInteract: () => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const done = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const moves = useRef(0);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // draw a soft snow mound over the envelope
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(1, "#e3f2ff");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.45);
    ctx.quadraticCurveTo(w * 0.25, h * 0.08, w * 0.5, h * 0.14);
    ctx.quadraticCurveTo(w * 0.75, h * 0.2, w, h * 0.38);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
    // flecks
    ctx.fillStyle = "rgba(190,220,245,0.7)";
    for (let i = 0; i < 40; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * w, h * 0.2 + Math.random() * h * 0.7, Math.random() * 2 + 1, 0, Math.PI * 2);
      ctx.fill();
    }

    const totalPixels = w * h;
    const sampleCleared = () => {
      const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let clear = 0;
      const stepN = 80; // sample stride for speed
      let count = 0;
      for (let i = 3; i < img.length; i += 4 * stepN) {
        count++;
        if (img[i] < 40) clear++;
      }
      return clear / count;
    };

    const erase = (x: number, y: number) => {
      ctx.globalCompositeOperation = "destination-out";
      const r = Math.max(22, w * 0.09);
      if (last.current) {
        ctx.lineWidth = r * 2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(last.current.x, last.current.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";
      last.current = { x, y };
      moves.current++;
      if (moves.current % 4 === 0 && !done.current) {
        if (sampleCleared() > 0.5) {
          done.current = true;
          canvas.style.transition = "opacity 0.5s";
          canvas.style.opacity = "0";
          window.setTimeout(onUncovered, 420);
        }
      }
    };

    const pos = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      return { x: e.clientX - b.left, y: e.clientY - b.top };
    };
    let down = false;
    const onDown = (e: PointerEvent) => {
      down = true;
      onFirstInteract();
      last.current = null;
      const p = pos(e);
      erase(p.x, p.y);
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const p = pos(e);
      erase(p.x, p.y);
    };
    const onUp = () => {
      down = false;
      last.current = null;
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      void totalPixels;
    };
  }, [onUncovered, onFirstInteract]);

  return (
    <canvas
      ref={ref}
      aria-label="Brush the snow away to uncover the envelope"
      style={{
        position: "absolute",
        left: "-6%",
        top: "-6%",
        width: "112%",
        height: "128%",
        touchAction: "none",
        cursor: "grab",
        zIndex: 6,
      }}
    />
  );
}

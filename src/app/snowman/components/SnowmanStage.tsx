import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  animate,
  type PanInfo,
} from "framer-motion";
import { audio } from "../audio";
import { SnowDefs, Ball, Face, Hat, Scarf, Nose, Coal, Arm } from "./pieces";

/* logical stage box is 400 x 560; everything positioned as % of it */
type Box = { left: number; top: number; w: number };
const POS: Record<string, Box> = {
  bottom: { left: 19, top: 54, w: 62 },
  middle: { left: 27.5, top: 33, w: 45 },
  head: { left: 33, top: 15, w: 34 },
  hat: { left: 29, top: -3, w: 42 },
  scarf: { left: 24, top: 29, w: 52 },
  nose: { left: 47, top: 25.5, w: 22 },
  b1: { left: 45.5, top: 40, w: 9 },
  b2: { left: 45.5, top: 46.5, w: 9 },
  b3: { left: 45.5, top: 53, w: 9 },
  armL: { left: 2, top: 37, w: 34 },
  armR: { left: 64, top: 37, w: 34 },
};
const REST: Record<string, { dx: number; dy: number; rot: number }> = {
  hat: { dx: -130, dy: 300, rot: -24 },
  scarf: { dx: 150, dy: 215, rot: 18 },
  nose: { dx: 120, dy: 250, rot: 34 },
  b1: { dx: -70, dy: 205, rot: 15 },
  b2: { dx: -150, dy: 165, rot: -20 },
  b3: { dx: 175, dy: 140, rot: 28 },
  armL: { dx: -165, dy: 185, rot: -34 },
  armR: { dx: 185, dy: 160, rot: 40 },
};
const ACC = ["hat", "scarf", "nose", "armL", "armR", "b1", "b2", "b3"];

const LABEL: Record<string, string> = {
  hat: "Drag the snowman's hat off",
  scarf: "Pull the snowman's scarf away",
  nose: "Pull off the carrot nose",
  armL: "Pull off the left twig arm",
  armR: "Pull off the right twig arm",
  b1: "Remove a coal button",
  b2: "Remove a coal button",
  b3: "Remove a coal button",
};

export default function SnowmanStage({
  active,
  onFirstInteract,
  onAccessoriesDone,
  onDismantled,
}: {
  active: boolean;
  onFirstInteract: () => void;
  onAccessoriesDone: () => void;
  onDismantled: () => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [removed, setRemoved] = useState<Record<string, boolean>>({});
  const [headGone, setHeadGone] = useState(false);
  const [midGone, setMidGone] = useState(false);
  const [bottomGone, setBottomGone] = useState(false);
  const [touched, setTouched] = useState(false);
  const [bursts, setBursts] = useState<{ id: number; x: number; y: number }[]>([]);
  const firedAcc = useRef(false);

  const allAccRemoved = ACC.every((id) => removed[id]);
  const ballsEnabled = active && allAccRemoved;

  useEffect(() => {
    if (allAccRemoved && !firedAcc.current) {
      firedAcc.current = true;
      onAccessoriesDone();
    }
  }, [allAccRemoved, onAccessoriesDone]);

  const firstInteract = () => {
    if (!touched) {
      setTouched(true);
      onFirstInteract();
    }
  };

  const burstAt = (box: Box) => {
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((box.left + box.w / 2) / 100) * r.width;
    const y = ((box.top + box.w / 2) / 100) * (r.width * (560 / 400));
    const id = Math.random();
    setBursts((b) => [...b, { id, x, y }]);
    window.setTimeout(() => setBursts((b) => b.filter((p) => p.id !== id)), 760);
  };

  /* -------- pupils follow the pointer, with gentle blinking -------- */
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = stageRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width * 0.5;
      const cy = r.top + r.height * 0.26;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const a = Math.atan2(dy, dx);
      const d = Math.min(4, Math.hypot(dx, dy) / 70);
      px.set(Math.cos(a) * d);
      py.set(Math.sin(a) * d);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [px, py]);
  useEffect(() => {
    let t: number;
    const loop = () => {
      t = window.setTimeout(() => {
        setBlink(true);
        window.setTimeout(() => setBlink(false), 130);
        loop();
      }, 2400 + Math.random() * 3200);
    };
    loop();
    return () => clearTimeout(t);
  }, []);

  const removeAcc = (id: string) => {
    if (removed[id]) return;
    setRemoved((r) => ({ ...r, [id]: true }));
    burstAt(POS[id]);
    if (id === "nose" || id.startsWith("b")) audio.pop();
    else if (id === "scarf") audio.fabric();
    else if (id.startsWith("arm")) audio.snap();
    else audio.crunch();
  };

  const removeBall = (which: "head" | "mid") => {
    if (which === "head") setHeadGone(true);
    else setMidGone(true);
    audio.roll();
    burstAt(which === "head" ? POS.head : POS.middle);
  };

  const crumbleBottom = () => {
    if (bottomGone || !(headGone && midGone)) return;
    setBottomGone(true);
    audio.crunch();
    audio.chime();
    burstAt(POS.bottom);
    window.setTimeout(onDismantled, 650);
  };

  const idle = active && !touched;

  return (
    <div
      ref={stageRef}
      style={{
        position: "absolute",
        left: "50%",
        bottom: "4%",
        transform: "translateX(-50%)",
        width: "min(88vw, 420px)",
        aspectRatio: "400 / 560",
        zIndex: 20,
      }}
    >
      <SnowDefs />

      {/* ground contact shadow */}
      <div
        style={{
          position: "absolute",
          left: "10%",
          bottom: "2%",
          width: "80%",
          height: "9%",
          background: "radial-gradient(ellipse, rgba(120,160,190,0.4), transparent 70%)",
        }}
      />

      {/* invite hint before first touch */}
      {idle && (
        <motion.span
          aria-hidden
          initial={{ opacity: 0.5, scale: 0.8 }}
          animate={{ opacity: 0, scale: 1.7 }}
          transition={{ duration: 1.8, repeat: Infinity }}
          style={{
            position: "absolute",
            left: "50%",
            top: "22%",
            width: 90,
            height: 90,
            marginLeft: -45,
            marginTop: -45,
            borderRadius: "50%",
            border: "3px solid rgba(255,255,255,0.9)",
            pointerEvents: "none",
          }}
        />
      )}

      <motion.div
        style={{ position: "absolute", inset: 0 }}
        animate={idle ? { y: [0, -7, 0] } : { y: 0 }}
        transition={idle ? { duration: 3.4, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
      >
        {/* ---- snowballs ---- */}
        <DragPart
          box={POS.bottom}
          z={2}
          enabled={ballsEnabled && headGone && midGone && !bottomGone}
          grab={ballsEnabled && headGone && midGone}
          label="Brush away the last snowball"
          onFirst={firstInteract}
          crumble={bottomGone}
          onRemove={crumbleBottom}
          removeOnDrag
        >
          <Ball />
        </DragPart>

        {!midGone ? (
          <DragPart
            box={POS.middle}
            z={4}
            enabled={ballsEnabled && !midGone}
            grab={ballsEnabled}
            label="Push the middle snowball off"
            onFirst={firstInteract}
            rest={{ dx: -210, dy: 120, rot: -150 }}
            onRemove={() => removeBall("mid")}
          >
            <Ball />
          </DragPart>
        ) : null}

        {!headGone ? (
          <DragPart
            box={POS.head}
            z={6}
            enabled={ballsEnabled && !headGone}
            grab={ballsEnabled}
            label="Roll the snowman's head away"
            onFirst={firstInteract}
            rest={{ dx: 220, dy: 240, rot: 160 }}
            onRemove={() => removeBall("head")}
          >
            <div style={{ position: "relative", width: "100%", height: "100%" }}>
              <Ball />
              <Face pupilX={px} pupilY={py} blink={blink} happy={false} />
            </div>
          </DragPart>
        ) : null}

        {/* ---- buttons ---- */}
        {(["b1", "b2", "b3"] as const).map((id, i) => (
          <DragPart
            key={id}
            box={POS[id]}
            z={5}
            enabled={active && !removed[id]}
            grab={active}
            label={LABEL[id]}
            onFirst={firstInteract}
            rest={REST[id]}
            onRemove={() => removeAcc(id)}
            idleWiggle={active && !touched ? i * 0.2 : undefined}
          >
            <Coal />
          </DragPart>
        ))}

        {/* ---- arms (behind middle) ---- */}
        <DragPart box={POS.armL} z={3} enabled={active && !removed.armL} grab={active} label={LABEL.armL} onFirst={firstInteract} rest={REST.armL} onRemove={() => removeAcc("armL")}>
          <Arm flip />
        </DragPart>
        <DragPart box={POS.armR} z={3} enabled={active && !removed.armR} grab={active} label={LABEL.armR} onFirst={firstInteract} rest={REST.armR} onRemove={() => removeAcc("armR")}>
          <Arm />
        </DragPart>

        {/* ---- hat ---- */}
        <DragPart box={POS.hat} z={7} enabled={active && !removed.hat} grab={active} label={LABEL.hat} onFirst={firstInteract} rest={REST.hat} onRemove={() => removeAcc("hat")} idleWiggle={active && !touched ? 0 : undefined}>
          <Hat />
        </DragPart>

        {/* ---- scarf ---- */}
        <DragPart box={POS.scarf} z={8} enabled={active && !removed.scarf} grab={active} label={LABEL.scarf} onFirst={firstInteract} rest={REST.scarf} onRemove={() => removeAcc("scarf")}>
          <Scarf />
        </DragPart>

        {/* ---- nose ---- */}
        <DragPart box={POS.nose} z={9} enabled={active && !removed.nose} grab={active} label={LABEL.nose} onFirst={firstInteract} rest={REST.nose} onRemove={() => removeAcc("nose")}>
          <Nose />
        </DragPart>
      </motion.div>

      {/* snow puffs */}
      {bursts.map((b) => (
        <Puff key={b.id} x={b.x} y={b.y} />
      ))}
    </div>
  );
}

/**
 * A draggable snowman part. Pops off / tumbles once dragged past a small
 * threshold (or tapped), then springs to a resting spot and stays put.
 * If `removeOnDrag` + `crumble`, it shrinks away instead of resting.
 */
function DragPart({
  box,
  z,
  enabled,
  grab,
  label,
  onFirst,
  onRemove,
  rest,
  children,
  removeOnDrag,
  crumble,
  idleWiggle,
}: {
  box: Box;
  z: number;
  enabled: boolean;
  grab: boolean;
  label: string;
  onFirst: () => void;
  onRemove: () => void;
  rest?: { dx: number; dy: number; rot: number };
  children: React.ReactNode;
  removeOnDrag?: boolean;
  crumble?: boolean;
  idleWiggle?: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rot = useMotionValue(0);
  const [gone, setGone] = useState(false);

  const go = () => {
    if (gone) return;
    setGone(true);
    onFirst();
    onRemove();
    if (rest) {
      const spring = { type: "spring" as const, stiffness: 90, damping: 13 };
      animate(x, rest.dx, spring);
      animate(y, rest.dy, spring);
      animate(rot, rest.rot, spring);
    }
  };

  const spring = { type: "spring" as const, stiffness: 300, damping: 22 };

  return (
    <motion.div
      className={grab && !gone ? "grabbable" : undefined}
      role="button"
      tabIndex={grab && !gone ? 0 : -1}
      aria-label={label}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && enabled) {
          e.preventDefault();
          go();
        }
      }}
      style={{
        position: "absolute",
        left: `${box.left}%`,
        top: `${box.top}%`,
        width: `${box.w}%`,
        aspectRatio: "1",
        x,
        y,
        rotate: rot,
        zIndex: gone && rest ? 10 : z,
        pointerEvents: enabled && !gone ? "auto" : "none",
        touchAction: "none",
        filter: enabled && !gone ? "drop-shadow(0 4px 6px rgba(70,110,150,0.25))" : undefined,
      }}
      drag={enabled && !gone}
      dragSnapToOrigin={false}
      dragElastic={0.5}
      whileHover={enabled && !gone ? { scale: 1.05 } : undefined}
      animate={
        idleWiggle !== undefined && !gone
          ? { rotate: [0, -4, 4, 0] }
          : undefined
      }
      transition={
        idleWiggle !== undefined
          ? { duration: 2.2, repeat: Infinity, delay: idleWiggle, ease: "easeInOut" }
          : undefined
      }
      onPointerDown={onFirst}
      onDrag={(_e: unknown, info: PanInfo) => {
        if (Math.hypot(info.offset.x, info.offset.y) > 78) go();
      }}
      onDragEnd={(_e: unknown, info: PanInfo) => {
        const moved = Math.hypot(info.offset.x, info.offset.y);
        const fast = Math.hypot(info.velocity.x, info.velocity.y);
        if (moved > 46 || fast > 320 || removeOnDrag) go();
        else {
          animate(x, 0, spring);
          animate(y, 0, spring);
        }
      }}
      onClick={() => enabled && go()}
    >
      <motion.div
        style={{ width: "100%", height: "100%" }}
        animate={crumble ? { scale: 0.1, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeIn" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function Puff({ x, y }: { x: number; y: number }) {
  const bits = Array.from({ length: 9 }, (_, i) => i);
  return (
    <div style={{ position: "absolute", left: x, top: y, pointerEvents: "none", zIndex: 11 }}>
      {bits.map((i) => {
        const a = (i / bits.length) * Math.PI * 2;
        const dist = 26 + Math.random() * 30;
        return (
          <motion.span
            key={i}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: Math.cos(a) * dist, y: Math.sin(a) * dist - 10, opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            style={{
              position: "absolute",
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#ffffff",
              boxShadow: "0 1px 3px rgba(150,180,210,0.5)",
            }}
          />
        );
      })}
    </div>
  );
}

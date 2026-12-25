import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
  type PanInfo,
} from "framer-motion";
import { config } from "../config";
import { audio } from "../audio";
import LetterScene from "./LetterScene";
import "./gift.css";

type Step = "ribbon" | "paper" | "lid" | "letter";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export default function GiftStage({
  onLidOpen,
  onComplete,
  onFirstTouch,
}: {
  onLidOpen: () => void;
  onComplete: () => void;
  onFirstTouch: () => void;
}) {
  const [step, setStep] = useState<Step>("ribbon");
  const [touched, setTouched] = useState(false);

  const firstTouch = () => {
    if (!touched) {
      setTouched(true);
      onFirstTouch();
    }
  };

  /* ----------------------------- ribbon ----------------------------- */
  const untie = useMotionValue(0);
  const [ribbonGone, setRibbonGone] = useState(false);
  const loopScale = useTransform(untie, [0, 1], [1, 0.25]);
  const loopRotL = useTransform(untie, [0, 1], [0, -75]);
  const loopRotR = useTransform(untie, [0, 1], [0, 75]);
  const knotScale = useTransform(untie, [0, 1], [1, 0.2]);
  const tailRotL = useTransform(untie, [0, 1], [14, 60]);
  const tailRotR = useTransform(untie, [0, 1], [-14, -60]);

  const completeRibbon = () => {
    if (ribbonGone) return;
    firstTouch();
    setRibbonGone(true);
    audio.ribbon();
    animate(untie, 1, { duration: 0.4 });
    window.setTimeout(() => setStep("paper"), 640);
  };

  /* ------------------------------ paper ------------------------------ */
  const leftX = useMotionValue(0);
  const rightX = useMotionValue(0);
  const leftOpacity = useMotionValue(1);
  const rightOpacity = useMotionValue(1);
  const leftRotY = useTransform(leftX, [-240, 0], [-140, 0]);
  const rightRotY = useTransform(rightX, [0, 240], [0, 140]);
  const [leftGone, setLeftGone] = useState(false);
  const [rightGone, setRightGone] = useState(false);

  const maybeAdvanceFromPaper = (l: boolean, r: boolean) => {
    if (l && r) window.setTimeout(() => setStep("lid"), 450);
  };
  const tearLeft = () => {
    if (leftGone) return;
    setLeftGone(true);
    audio.paper();
    animate(leftX, -460, { duration: 0.5 });
    animate(leftOpacity, 0, { duration: 0.6 });
    maybeAdvanceFromPaper(true, rightGone);
  };
  const tearRight = () => {
    if (rightGone) return;
    setRightGone(true);
    audio.paper();
    animate(rightX, 460, { duration: 0.5 });
    animate(rightOpacity, 0, { duration: 0.6 });
    maybeAdvanceFromPaper(leftGone, true);
  };

  /* ------------------------------- lid ------------------------------- */
  const lidY = useMotionValue(0);
  const [lidOff, setLidOff] = useState(false);
  const glowOpacity = useTransform(lidY, [-6, -120], [0, 1]);
  const glowScale = useTransform(lidY, [0, -200], [0.6, 1.3]);

  const openLid = () => {
    if (lidOff) return;
    setLidOff(true);
    audio.lid();
    audio.chord();
    onLidOpen();
    animate(lidY, -320, { duration: 0.65, ease: "easeOut" });
    window.setTimeout(() => setStep("letter"), 760);
  };

  return (
    <div className="giftScene">
      <div className="gift">
        {/* plain gift box (revealed after paper) */}
        <div className="boxBody">
          <span className="gilt" />
        </div>

        {/* interior glow seen as the lid lifts */}
        <motion.div
          className="interior"
          style={{ opacity: glowOpacity, scale: glowScale }}
        />

        {/* lid */}
        <motion.div
          className={step === "lid" ? "lid grabbable" : "lid"}
          role="button"
          tabIndex={step === "lid" && !lidOff ? 0 : -1}
          aria-label="Lift the lid to open the box"
          onKeyDown={(e) => {
            if (step === "lid" && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              openLid();
            }
          }}
          style={{ y: lidY, pointerEvents: step === "lid" && !lidOff ? "auto" : "none" }}
          drag={step === "lid" && !lidOff ? "y" : false}
          dragConstraints={{ top: -240, bottom: 0 }}
          dragElastic={0.2}
          dragSnapToOrigin={false}
          onPointerDown={firstTouch}
          onDrag={(_e: unknown, info: PanInfo) => {
            if (info.offset.y < -130) openLid();
          }}
          onDragEnd={(_e: unknown, info: PanInfo) => {
            if (info.offset.y < -96 || lidY.get() < -96) openLid();
            else animate(lidY, 0, { type: "spring", stiffness: 260, damping: 24 });
          }}
          onClick={() => step === "lid" && openLid()}
        >
          <div className="lidRim" />
          <div className="lidTop" />
          {step === "lid" && !lidOff && <Chevron direction="up" />}
        </motion.div>

        {/* wrapping paper flaps */}
        {(step === "ribbon" || step === "paper") && (
          <div className="paper" style={{ perspective: 1000 }}>
            <motion.div
              className={step === "paper" && !leftGone ? "paperFlap left grabbable" : "paperFlap left"}
              role="button"
              tabIndex={step === "paper" && !leftGone ? 0 : -1}
              aria-label="Tear the left side of the wrapping paper"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  tearLeft();
                }
              }}
              style={{
                x: leftX,
                rotateY: leftRotY,
                opacity: leftOpacity,
                pointerEvents: step === "paper" && !leftGone ? "auto" : "none",
              }}
              drag={step === "paper" && !leftGone ? "x" : false}
              dragConstraints={{ left: -260, right: 0 }}
              dragElastic={0.3}
              dragSnapToOrigin
              onPointerDown={firstTouch}
              onDrag={(_e: unknown, info: PanInfo) => {
                if (info.offset.x < -150) tearLeft();
              }}
              onDragEnd={(_e: unknown, info: PanInfo) => {
                if (info.offset.x < -110) tearLeft();
              }}
              onClick={tearLeft}
            >
              {step === "paper" && !leftGone && <Chevron direction="left" />}
            </motion.div>

            <motion.div
              className={step === "paper" && !rightGone ? "paperFlap right grabbable" : "paperFlap right"}
              role="button"
              tabIndex={step === "paper" && !rightGone ? 0 : -1}
              aria-label="Tear the right side of the wrapping paper"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  tearRight();
                }
              }}
              style={{
                x: rightX,
                rotateY: rightRotY,
                opacity: rightOpacity,
                pointerEvents: step === "paper" && !rightGone ? "auto" : "none",
              }}
              drag={step === "paper" && !rightGone ? "x" : false}
              dragConstraints={{ left: 0, right: 260 }}
              dragElastic={0.3}
              dragSnapToOrigin
              onPointerDown={firstTouch}
              onDrag={(_e: unknown, info: PanInfo) => {
                if (info.offset.x > 150) tearRight();
              }}
              onDragEnd={(_e: unknown, info: PanInfo) => {
                if (info.offset.x > 110) tearRight();
              }}
              onClick={tearRight}
            >
              {step === "paper" && !rightGone && <Chevron direction="right" />}
            </motion.div>
          </div>
        )}

        {/* ribbon + bow */}
        {step === "ribbon" && (
          <motion.div
            className="ribbon"
            animate={ribbonGone ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="strapV">
              <div className="strapSheen" />
            </div>
            <div className="strapH">
              <div className="strapSheen" />
            </div>

            <motion.div
              className="bow grabbable"
              role="button"
              tabIndex={0}
              aria-label="Pull the ribbon to untie the bow"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  completeRibbon();
                }
              }}
              drag
              dragSnapToOrigin
              dragElastic={0.6}
              onPointerDown={firstTouch}
              onDrag={(_e: unknown, info: PanInfo) => {
                if (ribbonGone) return;
                const p = clamp(Math.hypot(info.offset.x, info.offset.y) / 150);
                untie.set(p);
                if (p > 0.85) completeRibbon();
              }}
              onDragEnd={() => {
                if (untie.get() > 0.5) completeRibbon();
                else animate(untie, 0, { type: "spring", stiffness: 200, damping: 18 });
              }}
              onClick={completeRibbon}
              animate={ribbonGone ? { y: -140, scale: 0.4, opacity: 0 } : {}}
            >
              <motion.div className="bowLoop l" style={{ rotate: loopRotL, scale: loopScale }} />
              <motion.div className="bowLoop r" style={{ rotate: loopRotR, scale: loopScale }} />
              <motion.div className="bowTail l" style={{ rotate: tailRotL }} />
              <motion.div className="bowTail r" style={{ rotate: tailRotR }} />
              <motion.div className="bowKnot" style={{ scale: knotScale }} />
              {!touched && <PulseRing />}
            </motion.div>
          </motion.div>
        )}

        {/* gift tag at the very start */}
        <AnimatePresence>
          {step === "ribbon" && !touched && (
            <motion.div
              className="giftTag serif"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: [0, -4, 0] }}
              exit={{ opacity: 0 }}
              transition={{ y: { duration: 3, repeat: Infinity }, opacity: { duration: 0.8 } }}
              style={{ right: "-6%", top: "-10%", rotate: -6 }}
            >
              <div style={{ fontSize: 18, fontWeight: 600 }}>{config.tag.to}</div>
              <div className="script" style={{ fontSize: 16, color: "#7d0b1e" }}>
                {config.tag.from}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* step cue */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step + String(ribbonGone)}
          className="cue"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 0.9, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          style={{ bottom: "9%" }}
        >
          {step === "ribbon" && "Pull the ribbon to untie the bow"}
          {step === "paper" && "Tear the paper away from both sides"}
          {step === "lid" && "Lift the lid"}
          {step === "letter" && ""}
        </motion.div>
      </AnimatePresence>

      {/* wax-sealed letter emerges */}
      {step === "letter" && <LetterScene onComplete={onComplete} />}
    </div>
  );
}

/* --------------------------- small UI bits --------------------------- */

function PulseRing() {
  return (
    <motion.span
      aria-hidden
      initial={{ opacity: 0.6, scale: 0.8 }}
      animate={{ opacity: 0, scale: 1.8 }}
      transition={{ duration: 1.6, repeat: Infinity }}
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: 70,
        height: 70,
        marginLeft: -35,
        marginTop: -35,
        borderRadius: "50%",
        border: "2px solid rgba(243,219,160,0.8)",
        pointerEvents: "none",
      }}
    />
  );
}

function Chevron({ direction }: { direction: "up" | "left" | "right" }) {
  const rot = direction === "up" ? -90 : direction === "left" ? 180 : 0;
  const pos =
    direction === "up"
      ? { left: "50%", top: "50%", marginLeft: -12, marginTop: -12 }
      : direction === "left"
      ? { left: 10, top: "50%", marginTop: -12 }
      : { right: 10, top: "50%", marginTop: -12 };
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0.5 }}
      animate={{
        opacity: [0.4, 1, 0.4],
        x: direction === "up" ? 0 : [0, direction === "left" ? -5 : 5, 0],
        y: direction === "up" ? [0, -5, 0] : 0,
      }}
      transition={{ duration: 1.4, repeat: Infinity }}
      style={{
        position: "absolute",
        width: 24,
        height: 24,
        rotate: rot,
        filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.6))",
        ...pos,
      }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24">
        <path d="M9 6l6 6-6 6" fill="none" stroke="#f3dba0" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </motion.div>
  );
}

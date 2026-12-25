"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Snow from "./components/Snow";
import FairyLights from "./components/FairyLights";
import GoldenParticles from "./components/GoldenParticles";
import GiftStage from "./components/GiftStage";
import RevealScene from "./components/RevealScene";
import AudioToggle from "./components/AudioToggle";
import { config } from "./config";

type Phase = "gift" | "reveal";

export default function AnnaGift() {
  const [phase, setPhase] = useState<Phase>("gift");
  const [touched, setTouched] = useState(false);
  const [lidOpen, setLidOpen] = useState(false);
  const [giftKey, setGiftKey] = useState(0);
  const [giftGone, setGiftGone] = useState(false);

  const replay = () => {
    setLidOpen(false);
    setTouched(false);
    setPhase("gift");
    setGiftGone(false);
    setGiftKey((k) => k + 1);
  };

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {/* atmospheric room backdrop */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(/anna/room.jpg)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: "scale(1.06)",
          filter: "saturate(1.05)",
        }}
      />
      {/* cinematic vignette + warm grade that deepens for the reveal */}
      <motion.div
        animate={{
          background:
            phase === "reveal"
              ? "radial-gradient(120% 90% at 50% 40%, rgba(40,10,18,0.55), rgba(10,3,6,0.9))"
              : "radial-gradient(110% 90% at 50% 46%, rgba(20,6,12,0.35), rgba(8,2,5,0.82))",
        }}
        transition={{ duration: 1.4 }}
        style={{ position: "absolute", inset: 0 }}
      />

      <FairyLights />
      <Snow />
      <GoldenParticles
        active={lidOpen || phase === "reveal"}
        originX={0.5}
        originY={phase === "reveal" ? 1.02 : 0.5}
        spread={phase === "reveal" ? 0.9 : 0.16}
        rate={phase === "reveal" ? 1 : 3}
      />

      {/* intro title */}
      <AnimatePresence>
        {phase === "gift" && !touched && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 1 }}
            style={{
              position: "absolute",
              top: "11%",
              left: 0,
              right: 0,
              textAlign: "center",
              zIndex: 15,
              pointerEvents: "none",
              padding: "0 6vw",
            }}
          >
            <p
              style={{
                margin: 0,
                color: "var(--gold)",
                letterSpacing: "0.34em",
                textTransform: "uppercase",
                fontSize: "clamp(10px,2.8vw,13px)",
              }}
            >
              A little something for
            </p>
            <h1
              className="serif"
              style={{
                margin: "6px 0 0",
                color: "var(--ivory)",
                fontWeight: 600,
                fontSize: "clamp(32px,8vw,60px)",
                textShadow: "0 2px 24px rgba(0,0,0,0.6)",
              }}
            >
              {config.recipientName}
            </h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* scenes: the gift fades out under the reveal, then is removed */}
      {!giftGone && (
        <motion.div
          key={"gift-" + giftKey}
          initial={false}
          animate={
            phase === "reveal"
              ? { opacity: 0, scale: 1.3 }
              : { opacity: 1, scale: 1 }
          }
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: phase === "reveal" ? "none" : "auto",
          }}
        >
          <GiftStage
            onFirstTouch={() => setTouched(true)}
            onLidOpen={() => {
              setLidOpen(true);
              window.setTimeout(() => setLidOpen(false), 1400);
            }}
            onComplete={() => {
              setPhase("reveal");
              window.setTimeout(() => setGiftGone(true), 900);
            }}
          />
        </motion.div>
      )}
      {phase === "reveal" && <RevealScene onReplay={replay} />}

      <AudioToggle />
    </div>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { config } from "./config";
import Scenery from "./components/Scenery";
import Snowfall from "./components/Snowfall";
import SnowmanStage from "./components/SnowmanStage";
import Envelope from "./components/Envelope";
import GreetingCard from "./components/GreetingCard";
import MagicParticles from "./components/MagicParticles";
import RebuiltSnowman from "./components/RebuiltSnowman";
import SnowAudioToggle from "./components/SnowAudioToggle";

type Phase = "play" | "brush" | "reveal";

export default function SnowmanGift() {
  const [phase, setPhase] = useState<Phase>("play");
  const [touched, setTouched] = useState(false);
  const [accDone, setAccDone] = useState(false);
  const [runKey, setRunKey] = useState(0);

  const reset = () => {
    setPhase("play");
    setTouched(false);
    setAccDone(false);
    setRunKey((k) => k + 1);
  };

  const cue =
    phase !== "play"
      ? ""
      : !touched
      ? ""
      : accDone
      ? "Now take him apart!"
      : "Take off everything he's wearing";

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <Scenery lit={phase === "reveal"} />
      <Snowfall />

      {/* play + brush layer (fades out for the reveal) */}
      <motion.div
        style={{ position: "absolute", inset: 0 }}
        animate={{ opacity: phase === "reveal" ? 0 : 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* snowman's opening line */}
        <AnimatePresence>
          {phase === "play" && !touched && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6 }}
              className="bubble round"
              style={{
                position: "absolute",
                left: "50%",
                bottom: "66%",
                transform: "translateX(-50%)",
                maxWidth: "min(80vw, 340px)",
                textAlign: "center",
                fontSize: "clamp(14px,3.6vw,17px)",
                zIndex: 30,
              }}
            >
              {config.intro}
            </motion.div>
          )}
        </AnimatePresence>

        {/* gentle per-phase cue */}
        <AnimatePresence mode="wait">
          {cue && (
            <motion.p
              key={cue}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 0.85, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="round"
              style={{
                position: "absolute",
                top: "max(80px, 10vh)",
                left: 0,
                right: 0,
                textAlign: "center",
                margin: 0,
                color: "#1f4e79",
                fontWeight: 600,
                fontSize: "clamp(14px,3.6vw,18px)",
                textShadow: "0 1px 8px rgba(255,255,255,0.8)",
                pointerEvents: "none",
                zIndex: 30,
              }}
            >
              {cue}
            </motion.p>
          )}
        </AnimatePresence>

        <SnowmanStage
          key={"stage-" + runKey}
          active={phase === "play"}
          onFirstInteract={() => setTouched(true)}
          onAccessoriesDone={() => setAccDone(true)}
          onDismantled={() => setPhase("brush")}
        />

        {phase === "brush" && (
          <Envelope
            key={"env-" + runKey}
            onFirstInteract={() => setTouched(true)}
            onOpen={() => setPhase("reveal")}
          />
        )}
      </motion.div>

      {/* reveal layer */}
      <MagicParticles active={phase === "reveal"} />
      {phase === "reveal" && (
        <>
          <RebuiltSnowman />
          <GreetingCard onReplay={reset} />
        </>
      )}

      <SnowAudioToggle />
    </div>
  );
}

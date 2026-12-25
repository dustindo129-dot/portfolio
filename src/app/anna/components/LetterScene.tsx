import { useState } from "react";
import { motion, AnimatePresence, type PanInfo } from "framer-motion";
import { config } from "../config";
import { audio } from "../audio";

/**
 * Scene 4.5 — a wax-sealed letter rises from the open box.
 * Break the wax seal (drag it away or tap it), then the letter unfolds.
 */
export default function LetterScene({ onComplete }: { onComplete: () => void }) {
  const [broken, setBroken] = useState(false);
  const [opened, setOpened] = useState(false);

  const breakSeal = () => {
    if (broken) return;
    setBroken(true);
    audio.seal();
    audio.bell(660, 0.18);
    window.setTimeout(() => setOpened(true), 650);
  };

  const onSealDragEnd = (_e: unknown, info: PanInfo) => {
    if (Math.hypot(info.offset.x, info.offset.y) > 46) breakSeal();
  };

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 16,
        pointerEvents: "none",
      }}
    >
      <motion.div
        initial={{ y: 160, opacity: 0, rotateX: 35, scale: 0.9 }}
        animate={{ y: opened ? -8 : 20, opacity: 1, rotateX: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 60, damping: 14, delay: 0.15 }}
        style={{
          position: "relative",
          width: "min(86vw, 440px)",
          pointerEvents: "auto",
          transformStyle: "preserve-3d",
          perspective: 1200,
        }}
      >
        {/* the letter paper */}
        <motion.div
          className="serif scrollable"
          animate={{
            height: opened ? "auto" : "min(42vw, 230px)",
          }}
          style={{
            position: "relative",
            background:
              "linear-gradient(180deg,#fbf3e0 0%,#f4e8ce 100%)",
            borderRadius: 8,
            padding: opened ? "34px 30px 30px" : 0,
            color: "#3c2a16",
            boxShadow:
              "0 30px 60px rgba(0,0,0,0.6), inset 0 0 0 1px rgba(170,125,46,0.25)",
            overflowX: "hidden",
            maxHeight: "84dvh",
            minHeight: "min(42vw, 230px)",
          }}
        >
          {/* decorative deckle lines when closed */}
          {!opened && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "repeating-linear-gradient(180deg,transparent 0 26px,rgba(60,42,22,0.06) 26px 27px)",
              }}
            />
          )}

          <AnimatePresence>
            {opened && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                <p
                  className="script"
                  style={{
                    margin: "0 0 14px",
                    fontSize: "clamp(22px,6vw,30px)",
                    color: "#7d0b1e",
                  }}
                >
                  {config.letter.greeting}
                </p>
                {config.letter.paragraphs.map((p, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 + i * 0.25 }}
                    style={{
                      margin: "0 0 12px",
                      fontSize: "clamp(15px,3.6vw,18px)",
                      lineHeight: 1.65,
                      fontWeight: 500,
                    }}
                  >
                    {p}
                  </motion.p>
                ))}
                <p
                  className="script"
                  style={{
                    margin: "18px 0 0",
                    fontSize: "clamp(18px,4.6vw,24px)",
                    color: "#7d0b1e",
                  }}
                >
                  {config.letter.signoff}
                  <br />
                  {config.letter.sender}
                </p>

                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 + config.letter.paragraphs.length * 0.25 }}
                  onClick={onComplete}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    marginTop: 24,
                    padding: "12px 26px",
                    borderRadius: 999,
                    border: "1px solid rgba(170,125,46,0.5)",
                    background:
                      "linear-gradient(180deg,#7d0b1e,#560816)",
                    color: "#f3dba0",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    fontSize: 12,
                    cursor: "pointer",
                    boxShadow: "0 10px 24px rgba(0,0,0,0.4)",
                  }}
                >
                  Open your gift
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* wax seal (only while closed) */}
          <AnimatePresence>
            {!broken && (
              <motion.div
                className="grabbable"
                role="button"
                tabIndex={0}
                aria-label="Break the wax seal"
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    breakSeal();
                  }
                }}
                drag
                dragSnapToOrigin
                dragElastic={0.5}
                onDragEnd={onSealDragEnd}
                onClick={breakSeal}
                exit={{ opacity: 0 }}
                whileTap={{ scale: 0.92 }}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: 76,
                  height: 76,
                  marginLeft: -38,
                  marginTop: -38,
                  zIndex: 4,
                }}
              >
                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ width: "100%", height: "100%", position: "relative" }}
                >
                  <WaxSeal />
                  <span
                    style={{
                      position: "absolute",
                      top: "118%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      whiteSpace: "nowrap",
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: 10,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#7d0b1e",
                      opacity: 0.8,
                    }}
                  >
                    Break the seal
                  </span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* cracked seal halves */}
          <AnimatePresence>
            {broken && !opened && (
              <>
                <motion.div
                  initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                  animate={{ x: -70, y: 90, rotate: -40, opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    width: 38,
                    height: 76,
                    marginLeft: -38,
                    marginTop: -38,
                    overflow: "hidden",
                    zIndex: 4,
                  }}
                >
                  <WaxSeal half="l" />
                </motion.div>
                <motion.div
                  initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                  animate={{ x: 70, y: 90, rotate: 40, opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    width: 38,
                    height: 76,
                    marginLeft: 0,
                    marginTop: -38,
                    overflow: "hidden",
                    zIndex: 4,
                  }}
                >
                  <WaxSeal half="r" />
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
}

function WaxSeal({ half }: { half?: "l" | "r" }) {
  const clip =
    half === "l"
      ? { clipPath: "inset(0 50% 0 0)" }
      : half === "r"
      ? { clipPath: "inset(0 0 0 50%)" }
      : {};
  return (
    <div
      style={{
        width: 76,
        height: 76,
        borderRadius: "50%",
        background:
          "radial-gradient(60% 60% at 40% 35%, #c21a33, #7d0b1e 70%, #4a0712)",
        boxShadow:
          "0 8px 16px rgba(0,0,0,0.5), inset 0 2px 6px rgba(255,180,180,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#f3c9a0",
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 30,
        fontWeight: 600,
        ...clip,
      }}
    >
      {config.recipientName.charAt(0)}
    </div>
  );
}

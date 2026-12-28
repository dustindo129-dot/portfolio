import { motion, motionValue } from "framer-motion";
import { SnowDefs, Ball, Face, Hat, Scarf, Nose, Coal, Arm } from "./pieces";

const zero = motionValue(0);

/**
 * The happy, fully rebuilt snowman that pops back together in the background
 * for the celebratory ending — tipping his hat and waving.
 */
export default function RebuiltSnowman() {
  const pop = (delay: number) => ({
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { type: "spring" as const, stiffness: 200, damping: 14, delay },
  });

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        bottom: "3%",
        transform: "translateX(-50%)",
        width: "min(46vw, 230px)",
        aspectRatio: "400 / 560",
        zIndex: 8,
        filter: "drop-shadow(0 10px 16px rgba(70,110,150,0.25))",
      }}
    >
      <SnowDefs />
      <motion.div style={{ position: "absolute", inset: 0 }} animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
        {/* balls */}
        <motion.div {...pop(0.1)} style={{ position: "absolute", left: "19%", top: "54%", width: "62%", aspectRatio: 1 }}>
          <Ball />
        </motion.div>
        <motion.div {...pop(0.25)} style={{ position: "absolute", left: "27.5%", top: "33%", width: "45%", aspectRatio: 1 }}>
          <Ball />
        </motion.div>
        <motion.div {...pop(0.4)} style={{ position: "absolute", left: "33%", top: "15%", width: "34%", aspectRatio: 1 }}>
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            <Ball />
            <Face pupilX={zero} pupilY={zero} blink={false} happy />
          </div>
        </motion.div>
        {/* buttons */}
        {[40, 46.5, 53].map((t, i) => (
          <motion.div key={t} {...pop(0.5 + i * 0.05)} style={{ position: "absolute", left: "45.5%", top: `${t}%`, width: "9%", aspectRatio: 1, zIndex: 5 }}>
            <Coal />
          </motion.div>
        ))}
        {/* left arm */}
        <motion.div {...pop(0.55)} style={{ position: "absolute", left: "2%", top: "37%", width: "34%", aspectRatio: 1, zIndex: 3 }}>
          <Arm flip />
        </motion.div>
        {/* right arm — waving */}
        <motion.div
          {...pop(0.6)}
          style={{ position: "absolute", left: "64%", top: "30%", width: "34%", aspectRatio: 1, zIndex: 3, originX: 0.1, originY: 0.9 }}
        >
          <motion.div style={{ width: "100%", height: "100%", originX: 0.1, originY: 0.9 }} animate={{ rotate: [0, -24, 6, -24, 0] }} transition={{ duration: 1.6, repeat: Infinity, delay: 0.8, ease: "easeInOut" }}>
            <Arm />
          </motion.div>
        </motion.div>
        {/* scarf */}
        <motion.div {...pop(0.7)} style={{ position: "absolute", left: "24%", top: "29%", width: "52%", aspectRatio: 1, zIndex: 8 }}>
          <Scarf />
        </motion.div>
        {/* nose */}
        <motion.div {...pop(0.78)} style={{ position: "absolute", left: "47%", top: "25.5%", width: "22%", aspectRatio: 1, zIndex: 9 }}>
          <Nose />
        </motion.div>
        {/* hat — tips on */}
        <motion.div
          initial={{ y: -70, opacity: 0, rotate: -20 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 160, damping: 12, delay: 0.9 }}
          style={{ position: "absolute", left: "29%", top: "-3%", width: "42%", aspectRatio: 1, zIndex: 7 }}
        >
          <Hat />
        </motion.div>
      </motion.div>
    </div>
  );
}

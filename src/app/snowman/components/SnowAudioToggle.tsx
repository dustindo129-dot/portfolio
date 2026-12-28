import { useState } from "react";
import { motion } from "framer-motion";
import { audio } from "../audio";

/** Light-themed, user-controlled sound toggle. Stays silent until tapped. */
export default function SnowAudioToggle() {
  const [muted, setMuted] = useState(true);

  const toggle = async () => {
    const m = await audio.toggleMute();
    setMuted(m);
  };

  return (
    <motion.button
      onClick={toggle}
      aria-label={muted ? "Turn sound on" : "Turn sound off"}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      style={{
        position: "fixed",
        top: "max(16px, env(safe-area-inset-top))",
        right: 16,
        zIndex: 60,
        width: 46,
        height: 46,
        borderRadius: "50%",
        border: "1px solid rgba(54,123,195,0.35)",
        background: "rgba(255,255,255,0.75)",
        backdropFilter: "blur(8px)",
        color: "#367bc3",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 6px 16px rgba(25,59,104,0.2)",
      }}
    >
      {muted ? <IconMuted /> : <IconSound />}
    </motion.button>
  );
}

function IconSound() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5 6 9H2v6h4l5 4z" fill="currentColor" stroke="none" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  );
}
function IconMuted() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5 6 9H2v6h4l5 4z" fill="currentColor" stroke="none" />
      <line x1="22" y1="9" x2="16" y2="15" />
      <line x1="16" y1="9" x2="22" y2="15" />
    </svg>
  );
}

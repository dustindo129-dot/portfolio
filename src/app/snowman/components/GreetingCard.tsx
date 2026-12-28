import { motion } from "framer-motion";
import { config } from "../config";

/** Scene 5 — the greeting card opens and shows the personalised message. */
export default function GreetingCard({ onReplay }: { onReplay: () => void }) {
  const { card, photo, recipientName } = config;

  return (
    <motion.div
      className="scrollable"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 50,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "safe center",
        padding: "max(72px, 6vh) 5vw 7vh",
      }}
    >
      <motion.div
        initial={{ scale: 0.5, y: 60, opacity: 0, rotateX: 25 }}
        animate={{ scale: 1, y: 0, opacity: 1, rotateX: 0 }}
        transition={{ type: "spring", stiffness: 90, damping: 15 }}
        style={{
          position: "relative",
          width: "min(92vw, 560px)",
          background: "linear-gradient(180deg,#ffffff 0%,#eef7ff 100%)",
          borderRadius: 20,
          padding: "clamp(26px,5vw,46px)",
          boxShadow: "0 30px 70px rgba(25,59,104,0.35)",
          border: "1px solid #d6eeff",
          textAlign: "center",
          overflow: "hidden",
        }}
      >
        {/* decorative top ribbon */}
        <div
          style={{
            position: "absolute",
            insetInline: 0,
            top: 0,
            height: 10,
            background: "linear-gradient(90deg,#e63946,#367bc3,#e63946)",
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="round"
          style={{ margin: "4px 0 0", color: "#367bc3", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", fontSize: "clamp(11px,2.8vw,13px)" }}
        >
          For {recipientName}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.45, type: "spring", stiffness: 120 }}
          className="festiveFont"
          style={{
            margin: "6px 0 18px",
            fontSize: "clamp(38px,9vw,66px)",
            lineHeight: 1,
            color: "#e63946",
            textShadow: "0 2px 0 #fff, 0 3px 10px rgba(230,57,70,0.25)",
          }}
        >
          {card.greeting}
        </motion.h1>

        {photo.src && (
          <motion.figure
            initial={{ opacity: 0, y: 20, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ delay: 0.6, type: "spring", stiffness: 80 }}
            style={{ margin: "0 auto 18px", width: "clamp(150px,44vw,210px)", background: "#fff", padding: 8, paddingBottom: 26, borderRadius: 6, boxShadow: "0 12px 26px rgba(25,59,104,0.25)" }}
          >
            <div style={{ width: "100%", aspectRatio: "4 / 3", borderRadius: 3, overflow: "hidden" }}>
              <img src={photo.src} alt={photo.caption} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <figcaption className="round" style={{ marginTop: 6, color: "#367bc3", fontSize: 13, fontWeight: 600 }}>
              {photo.caption}
            </figcaption>
          </motion.figure>
        )}

        {card.message.map((p, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 + i * 0.25 }}
            style={{ margin: "0 0 14px", color: "#28415c", fontSize: "clamp(15px,3.6vw,18px)", lineHeight: 1.6 }}
          >
            {p}
          </motion.p>
        ))}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 + card.message.length * 0.25 + 0.1 }}
          className="round"
          style={{ margin: "18px 0 0", color: "#1f4e79", fontWeight: 600, fontSize: "clamp(15px,3.6vw,18px)" }}
        >
          {card.signoff}
          <br />
          <span className="festiveFont" style={{ fontSize: "clamp(26px,6vw,36px)", color: "#e63946" }}>
            {card.sender}
          </span>
        </motion.p>
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        onClick={onReplay}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        className="round"
        style={{
          marginTop: 26,
          padding: "11px 26px",
          borderRadius: 999,
          border: "none",
          background: "rgba(255,255,255,0.85)",
          color: "#367bc3",
          fontWeight: 700,
          letterSpacing: "0.08em",
          fontSize: 14,
          cursor: "pointer",
          boxShadow: "0 8px 20px rgba(25,59,104,0.2)",
        }}
      >
        Build him again
      </motion.button>
    </motion.div>
  );
}

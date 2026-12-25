import { motion } from "framer-motion";
import { config } from "../config";

/** Scene 5 — the cinematic reveal: title, message, and a photo gallery. */
export default function RevealScene({ onReplay }: { onReplay: () => void }) {
  return (
    <motion.div
      className="scrollable"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 20,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "safe center",
        padding: "max(76px, 6vh) 5vw 6vh",
        textAlign: "center",
      }}
    >
      {/* radiant burst behind the title */}
      <motion.div
        aria-hidden
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.6 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        style={{
          position: "absolute",
          top: "22%",
          width: "min(120vw, 900px)",
          height: "min(120vw, 900px)",
          background:
            "radial-gradient(circle, rgba(243,219,160,0.35) 0%, rgba(217,177,95,0.12) 35%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.9 }}
        className="script"
        style={{
          margin: 0,
          fontSize: "clamp(20px,5vw,30px)",
          color: "var(--gold-bright)",
        }}
      >
        {config.reveal.closing}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 24, letterSpacing: "0.3em" }}
        animate={{ opacity: 1, y: 0, letterSpacing: "0.04em" }}
        transition={{ delay: 0.8, duration: 1.1, ease: "easeOut" }}
        className="serif"
        style={{
          margin: "6px 0 10px",
          fontSize: "clamp(34px,9vw,76px)",
          fontWeight: 600,
          lineHeight: 1.05,
          background:
            "linear-gradient(180deg,#fdf1cf 0%,#e8c877 45%,#c99a3e 100%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          textShadow: "0 2px 30px rgba(243,219,160,0.3)",
        }}
      >
        {config.reveal.title}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.9 }}
        className="serif"
        style={{
          margin: "0 0 30px",
          maxWidth: 620,
          fontSize: "clamp(16px,3.8vw,22px)",
          fontStyle: "italic",
          color: "var(--ivory)",
          lineHeight: 1.5,
        }}
      >
        {config.reveal.subtitle}
      </motion.p>

      {/* photo gallery */}
      <div
        style={{
          display: "flex",
          gap: "clamp(10px,2.4vw,20px)",
          flexWrap: "wrap",
          justifyContent: "center",
          maxWidth: 820,
        }}
      >
        {config.photos.map((photo, i) => (
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 40, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: tilt(i) }}
            transition={{ delay: 1.5 + i * 0.18, type: "spring", stiffness: 70 }}
            whileHover={{ rotate: 0, scale: 1.06, zIndex: 2 }}
            style={{
              margin: 0,
              width: "clamp(116px,26vw,172px)",
              background: "#fbf3e0",
              padding: 8,
              paddingBottom: 30,
              borderRadius: 4,
              boxShadow: "0 16px 34px rgba(0,0,0,0.5)",
            }}
          >
            <div
              style={{
                width: "100%",
                aspectRatio: "3 / 4",
                borderRadius: 2,
                overflow: "hidden",
                background: photo.src
                  ? undefined
                  : "linear-gradient(135deg,#6a1626,#123a28)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {photo.src ? (
                <img
                  src={photo.src}
                  alt={photo.caption}
                  style={{ width: "100%", height: "100%", objectFit: photo.fit ?? "cover" }}
                />
              ) : (
                <span
                  style={{
                    color: "rgba(246,236,216,0.7)",
                    fontSize: 11,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    textAlign: "center",
                    padding: 8,
                  }}
                >
                  Add photo
                </span>
              )}
            </div>
            <figcaption
              className="script"
              style={{
                marginTop: 6,
                color: "#3c2a16",
                fontSize: "clamp(14px,3.4vw,18px)",
                lineHeight: 1,
              }}
            >
              {photo.caption}
            </figcaption>
          </motion.figure>
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        onClick={onReplay}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        style={{
          marginTop: 34,
          padding: "10px 22px",
          borderRadius: 999,
          border: "1px solid rgba(217,177,95,0.4)",
          background: "transparent",
          color: "var(--gold)",
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          fontSize: 11,
          cursor: "pointer",
        }}
      >
        Replay
      </motion.button>
    </motion.div>
  );
}

function tilt(i: number) {
  const vals = [-5, 3, -3, 5, -2, 4];
  return vals[i % vals.length];
}

import { useEffect, useRef } from "react";

interface P {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  r: number;
  hue: number;
}

/**
 * Golden light particles rising from a point. Used when the lid opens and
 * during the final reveal. `active` turns emission on; particles already in
 * flight finish gracefully.
 */
export default function GoldenParticles({
  active,
  originX = 0.5,
  originY = 0.5,
  spread = 0.18,
  rate = 3,
}: {
  active: boolean;
  originX?: number;
  originY?: number;
  spread?: number;
  rate?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: P[] = [];
    let raf = 0;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = () => {
      const ox = originX * w + (Math.random() - 0.5) * spread * w;
      const oy = originY * h;
      particles.push({
        x: ox,
        y: oy,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -(Math.random() * 1.8 + 0.8),
        life: 0,
        max: Math.random() * 90 + 60,
        r: Math.random() * 2.6 + 1,
        hue: Math.random() * 16 + 38,
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      if (activeRef.current) {
        for (let i = 0; i < rate; i++) spawn();
      }
      ctx.globalCompositeOperation = "lighter";
      particles = particles.filter((p) => p.life < p.max);
      for (const p of particles) {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy *= 0.992;
        p.vx += (Math.random() - 0.5) * 0.04;
        const t = p.life / p.max;
        const alpha = Math.sin(t * Math.PI) * 0.9;
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        grd.addColorStop(0, `hsla(${p.hue}, 95%, 75%, ${alpha})`);
        grd.addColorStop(1, `hsla(${p.hue}, 95%, 60%, 0)`);
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [originX, originY, spread, rate]);

  return (
    <canvas
      ref={ref}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 30,
      }}
    />
  );
}

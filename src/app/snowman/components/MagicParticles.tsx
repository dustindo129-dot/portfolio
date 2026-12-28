import { useEffect, useRef } from "react";

interface P {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  r: number;
  gold: boolean;
}

/** Blue-and-gold magical sparkles that burst upward during the reveal. */
export default function MagicParticles({ active }: { active: boolean }) {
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
      const fromBottom = Math.random() < 0.6;
      particles.push({
        x: fromBottom ? Math.random() * w : w * 0.5 + (Math.random() - 0.5) * w * 0.4,
        y: fromBottom ? h + 6 : h * 0.42,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(Math.random() * 2.4 + 1),
        life: 0,
        max: Math.random() * 110 + 70,
        r: Math.random() * 2.8 + 1.2,
        gold: Math.random() < 0.5,
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      if (activeRef.current) for (let i = 0; i < 3; i++) spawn();
      ctx.globalCompositeOperation = "lighter";
      particles = particles.filter((p) => p.life < p.max);
      for (const p of particles) {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy *= 0.99;
        p.vx += (Math.random() - 0.5) * 0.05;
        const t = p.life / p.max;
        const alpha = Math.sin(t * Math.PI) * 0.9;
        const col = p.gold ? "255,220,130" : "150,205,255";
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        grd.addColorStop(0, `rgba(${col},${alpha})`);
        grd.addColorStop(1, `rgba(${col},0)`);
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
  }, []);

  return (
    <canvas
      ref={ref}
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 48 }}
    />
  );
}

import React, { useEffect, useRef } from "react";

interface ConstellationStar {
  xRatio: number;
  yRatio: number;
}

const CONSTELLATION_CLUSTERS: ConstellationStar[][] = [
  // Cassiopeia-inspired W cluster (upper left)
  [
    { xRatio: 0.08, yRatio: 0.16 },
    { xRatio: 0.12, yRatio: 0.22 },
    { xRatio: 0.16, yRatio: 0.18 },
    { xRatio: 0.21, yRatio: 0.24 },
    { xRatio: 0.25, yRatio: 0.17 },
  ],
  // Celestial arc (lower right)
  [
    { xRatio: 0.74, yRatio: 0.72 },
    { xRatio: 0.79, yRatio: 0.66 },
    { xRatio: 0.85, yRatio: 0.69 },
    { xRatio: 0.91, yRatio: 0.62 },
  ],
  // Upper-right faint triangulum
  [
    { xRatio: 0.82, yRatio: 0.14 },
    { xRatio: 0.89, yRatio: 0.19 },
    { xRatio: 0.85, yRatio: 0.26 },
    { xRatio: 0.82, yRatio: 0.14 },
  ],
];

export const StarfieldBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starCount = Math.min(240, Math.floor((width * height) / 6200));
    const stars = Array.from({ length: starCount }, () => {
      const depth = Math.random();
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: depth * 1.45 + 0.3,
        alpha: depth * 0.58 + 0.22,
        twinkleSpeed: Math.random() * 0.012 + 0.004,
        phase: Math.random() * Math.PI * 2,
        driftY: depth * 0.075 + 0.015,
        tint:
          Math.random() > 0.78
            ? "125, 211, 252" // icy sky blue
            : Math.random() > 0.62
              ? "196, 181, 253" // subtle lavender
              : "226, 232, 240", // silver white
      };
    });

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const renderFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle celestial constellation geometry
      ctx.save();
      ctx.strokeStyle = "rgba(147, 197, 253, 0.09)";
      ctx.lineWidth = 1;
      for (const cluster of CONSTELLATION_CLUSTERS) {
        ctx.beginPath();
        cluster.forEach((pt, idx) => {
          const px = pt.xRatio * width;
          const py = pt.yRatio * height;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        for (const pt of cluster) {
          const px = pt.xRatio * width;
          const py = pt.yRatio * height;
          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(186, 230, 253, 0.28)";
          ctx.fill();
        }
      }
      ctx.restore();

      // Twinkling multi-depth starfield
      for (const s of stars) {
        if (!prefersReducedMotion) {
          s.y -= s.driftY;
          if (s.y < -2) {
            s.y = height + 2;
            s.x = Math.random() * width;
          }
        }
        const twinkle = prefersReducedMotion
          ? s.alpha
          : s.alpha *
            (0.62 +
              0.38 *
                Math.sin(time * 0.001 * (s.twinkleSpeed * 120) + s.phase));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint}, ${twinkle.toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(renderFrame);
      }
    };

    animationId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Layered midnight navy, icy blue, and subtle lavender atmospheric gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_76%_14%,rgba(56,189,248,0.13),transparent_65%),radial-gradient(ellipse_60%_50%_at_20%_25%,rgba(30,58,138,0.28),transparent_65%),radial-gradient(ellipse_65%_50%_at_22%_82%,rgba(109,40,217,0.14),transparent_68%),radial-gradient(ellipse_55%_45%_at_82%_80%,rgba(79,70,229,0.12),transparent_70%),linear-gradient(180deg,#030611_0%,#060b1c_52%,#040712_100%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-95" />
    </div>
  );
};

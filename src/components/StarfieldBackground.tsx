import React, { useEffect, useRef } from "react";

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

    const starCount = Math.min(200, Math.floor((width * height) / 7500));
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.4 + 0.3,
      alpha: Math.random() * 0.65 + 0.25,
      twinkleSpeed: Math.random() * 0.012 + 0.004,
      phase: Math.random() * Math.PI * 2,
      driftY: Math.random() * 0.08 + 0.02,
      tint:
        Math.random() > 0.82
          ? "147, 197, 253"
          : Math.random() > 0.7
            ? "216, 180, 254"
            : "226, 232, 240",
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const renderFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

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
          : s.alpha * (0.65 + 0.35 * Math.sin(time * 0.001 * (s.twinkleSpeed * 120) + s.phase));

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
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_75%_15%,rgba(30,41,82,0.45),transparent_70%),radial-gradient(ellipse_65%_50%_at_18%_78%,rgba(59,31,94,0.28),transparent_68%),linear-gradient(180deg,#05070e_0%,#080c18_55%,#060811_100%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-90" />
    </div>
  );
};

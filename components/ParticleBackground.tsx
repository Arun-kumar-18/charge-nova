"use client";
import { useEffect, useRef } from "react";

interface ParticleBackgroundProps {
  count?: number;
  className?: string;
}

export default function ParticleBackground({ count = 42, className = "" }: ParticleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let animationId = 0;
    let width = 0;
    let height = 0;

    const colors = ["rgba(104, 223, 43, 0.7)", "rgba(0, 136, 232, 0.65)", "rgba(255, 255, 255, 0.4)"];

    const particles = Array.from({ length: count }, () => {
      const speedX = (Math.random() * 0.0018 + 0.0007) * (Math.random() < 0.5 ? -1 : 1);
      const speedY = (Math.random() * 0.0018 + 0.0007) * (Math.random() < 0.5 ? -1 : 1);
      return {
        x: Math.random(),
        y: Math.random(),
        vx: speedX,
        vy: speedY,
        radius: 1.5 + Math.random() * 2.2,
        color: colors[Math.floor(Math.random() * colors.length)] ?? colors[0]!,
      };
    });

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]!;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > 1) p.vx *= -1;
        if (p.y < 0 || p.y > 1) p.vy *= -1;

        const px = p.x * width;
        const py = p.y * height;

        // Draw connecting energy lines to nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]!;
          const dx = px - q.x * width;
          const dy = py - q.y * height;
          const dist = Math.hypot(dx, dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(104, 223, 43, ${0.14 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(px, py);
            ctx.lineTo(q.x * width, q.y * height);
            ctx.stroke();
          }
        }

        // Draw glowing particle
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(draw);
    };

    animationId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
}

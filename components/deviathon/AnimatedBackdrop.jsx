"use client";

import { memo, useEffect, useRef } from "react";
import styles from "./Landing.module.css";

function AnimatedBackdropComponent() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });

    if (!canvas || !context) {
      return undefined;
    }

    let width = 0;
    let height = 0;
    let frame = 0;
    let rafId = 0;
    const pointer = { x: 0.5, y: 0.38 };
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const particles = Array.from({ length: reduceMotion ? 34 : 78 }, (_, index) => ({
      angle: index * 0.67,
      orbit: 80 + (index % 13) * 18,
      size: 1.2 + (index % 5) * 0.55,
      speed: 0.0015 + (index % 7) * 0.00028,
      hue: index % 2 ? 194 : 268
    }));

    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = Math.max(window.innerHeight, 720);
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const onPointerMove = (event) => {
      pointer.x = event.clientX / Math.max(width, 1);
      pointer.y = event.clientY / Math.max(height, 1);
    };

    const draw = () => {
      frame += 1;
      context.clearRect(0, 0, width, height);

      const centerX = width * (0.5 + (pointer.x - 0.5) * 0.08);
      const centerY = height * (0.38 + (pointer.y - 0.5) * 0.05);
      const gradient = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, Math.max(width, height) * 0.72);

      gradient.addColorStop(0, "rgba(93, 246, 255, 0.2)");
      gradient.addColorStop(0.35, "rgba(126, 85, 255, 0.12)");
      gradient.addColorStop(0.7, "rgba(246, 79, 255, 0.08)");
      gradient.addColorStop(1, "rgba(5, 6, 13, 0)");

      context.fillStyle = gradient;
      context.fillRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        const tick = frame * particle.speed;
        const x = centerX + Math.cos(particle.angle + tick * 34) * (particle.orbit + Math.sin(tick * 25 + index) * 22);
        const y = centerY + Math.sin(particle.angle + tick * 29) * (particle.orbit * 0.52 + Math.cos(tick * 17 + index) * 12);
        const alpha = 0.22 + Math.sin(tick * 50 + index) * 0.16;

        context.beginPath();
        context.fillStyle = `hsla(${particle.hue}, 100%, 72%, ${alpha})`;
        context.shadowColor = `hsla(${particle.hue}, 100%, 68%, 0.75)`;
        context.shadowBlur = 18;
        context.arc(x, y, particle.size, 0, Math.PI * 2);
        context.fill();
        context.shadowBlur = 0;
      });

      rafId = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.backdropCanvas} aria-hidden="true" />;
}

export const AnimatedBackdrop = memo(AnimatedBackdropComponent);

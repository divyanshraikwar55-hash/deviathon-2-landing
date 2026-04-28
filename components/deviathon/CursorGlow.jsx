"use client";

import { memo, useEffect, useRef } from "react";
import styles from "./Landing.module.css";

function CursorGlowComponent() {
  const glowRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow || window.matchMedia("(pointer: coarse)").matches) {
      return undefined;
    }

    let rafId = 0;
    const position = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const rendered = { x: position.x, y: position.y };

    const onMove = (event) => {
      position.x = event.clientX;
      position.y = event.clientY;
    };

    const animate = () => {
      rendered.x += (position.x - rendered.x) * 0.18;
      rendered.y += (position.y - rendered.y) * 0.18;
      glow.style.transform = `translate3d(${rendered.x}px, ${rendered.y}px, 0)`;
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <span ref={glowRef} className={styles.cursorGlow} aria-hidden="true" />;
}

export const CursorGlow = memo(CursorGlowComponent);

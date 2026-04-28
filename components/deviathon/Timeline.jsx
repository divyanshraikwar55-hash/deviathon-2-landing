"use client";

import { memo, useEffect, useRef, useState } from "react";
import { timelineSteps } from "./data";
import { Reveal } from "./Reveal";
import styles from "./Landing.module.css";

function Timeline() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current;
      if (!section) {
        return;
      }

      const rect = section.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      const raw = (viewport - rect.top) / (viewport + rect.height);
      setProgress(Math.min(Math.max(raw, 0), 1));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className={styles.section} id="timeline" aria-labelledby="timeline-title" ref={sectionRef}>
      <div className={styles.sectionHeader}>
        <Reveal>
          <p className={styles.eyebrow}>Timeline</p>
          <h2 id="timeline-title">Every phase is engineered to sharpen the signal.</h2>
        </Reveal>
        <Reveal delay={80}>
          <p>
            Scroll through the launch path and watch the track line respond as the event moves from
            registration to final demos.
          </p>
        </Reveal>
      </div>

      <div className={styles.timelineShell}>
        <div className={styles.timelineRail} aria-hidden="true">
          <span style={{ transform: `scaleY(${progress})` }} />
        </div>
        {timelineSteps.map((step, index) => (
          <Reveal className={styles.timelineStep} delay={index * 90} key={step.title}>
            <button className={styles.timelineButton} type="button">
              <span className={styles.timelineNumber}>{String(index + 1).padStart(2, "0")}</span>
              <span>
                <small>{step.date}</small>
                <strong>{step.title}</strong>
                <em>{step.detail}</em>
              </span>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default memo(Timeline);

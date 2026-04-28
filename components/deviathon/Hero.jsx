"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AnimatedBackdrop } from "./AnimatedBackdrop";
import { CursorGlow } from "./CursorGlow";
import { RegisterModal } from "./RegisterModal";
import styles from "./Landing.module.css";

const Countdown = dynamic(() => import("./Countdown").then((module) => module.Countdown), {
  ssr: false,
  loading: () => (
    <div className={styles.countdown} aria-hidden="true">
      {["days", "hours", "minutes", "seconds"].map((label) => (
        <div className={styles.countdownCell} key={label}>
          <span>--</span>
          <small>{label}</small>
        </div>
      ))}
    </div>
  )
});

export function Hero() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className={styles.hero} id="top">
      <CursorGlow />
      <AnimatedBackdrop />
      <div className={styles.heroAura} aria-hidden="true" />
      <div className={styles.orbitRing} aria-hidden="true" />

      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>48-hour build sprint / Hybrid finale / 2026</p>
          <h1 className={styles.heroTitle} aria-label="Deviathon 2.0">
            <span>Deviathon</span>
            <span>2.0</span>
          </h1>
          <p className={styles.tagline}>Innovate. Build. Disrupt.</p>
          <p className={styles.heroLead}>
            A cinematic hackathon arena where ambitious teams turn raw ideas into shippable products,
            pitch-ready demos, and the kind of momentum judges remember.
          </p>

          <div className={styles.heroActions}>
            <button className={styles.primaryButton} type="button" onClick={() => setModalOpen(true)}>
              Register Now
            </button>
            <a className={styles.secondaryButton} href="#timeline">
              Explore Timeline
            </a>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <aside className={styles.heroConsole} aria-label="Deviathon event console">
            <div className={styles.consoleHeader}>
              <span />
              <span />
              <span />
            </div>
            <div className={styles.consoleGrid}>
              <div>
                <small>Prize pool</small>
                <strong>INR 5L+</strong>
              </div>
              <div>
                <small>Tracks</small>
                <strong>06</strong>
              </div>
              <div>
                <small>Mentors</small>
                <strong>24</strong>
              </div>
              <div>
                <small>Demo stage</small>
                <strong>Live</strong>
              </div>
            </div>
            <Countdown />
          </aside>
        </div>
      </div>

      <div className={styles.scrollCue} aria-hidden="true">
        <span />
      </div>

      <RegisterModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}

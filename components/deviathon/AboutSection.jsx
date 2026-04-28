import { Reveal } from "./Reveal";
import styles from "./Landing.module.css";

const highlights = [
  ["Build velocity", "Teams move from concept to demo with rapid mentor loops."],
  ["Founder energy", "Pitch, polish, and product storytelling are part of the sprint."],
  ["Future tracks", "AI, climate, fintech, health, creator tools, and open innovation."]
];

export function AboutSection() {
  return (
    <section className={styles.section} id="about" aria-labelledby="about-title">
      <div className={styles.sectionHeader}>
        <Reveal>
          <p className={styles.eyebrow}>About the arena</p>
          <h2 id="about-title">Designed for builders who move fast and think beautifully.</h2>
        </Reveal>
        <Reveal delay={80}>
          <p>
            Deviathon 2.0 compresses mentorship, product strategy, and high-stakes demo energy into a
            futuristic build weekend. It is made for teams that care about craft as much as code.
          </p>
        </Reveal>
      </div>

      <div className={styles.bentoGrid}>
        <Reveal className={`${styles.bentoCard} ${styles.bentoFeature}`} delay={120}>
          <span className={styles.cardIndex}>01</span>
          <h3>Immersive build rooms</h3>
          <p>
            Challenge pods, office-hour channels, and stage-ready review cycles keep the entire sprint
            focused on shipping something unforgettable.
          </p>
          <div className={styles.signalBars} aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
        </Reveal>

        {highlights.map(([title, detail], index) => (
          <Reveal className={styles.bentoCard} delay={170 + index * 70} key={title}>
            <span className={styles.cardIndex}>0{index + 2}</span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

import { memo } from "react";
import { sponsors } from "./data";
import { Reveal } from "./Reveal";
import styles from "./Landing.module.css";

function Sponsors() {
  return (
    <section className={styles.section} id="sponsors" aria-labelledby="sponsors-title">
      <div className={styles.sectionHeader}>
        <Reveal>
          <p className={styles.eyebrow}>Sponsors</p>
          <h2 id="sponsors-title">Backed by teams obsessed with what comes next.</h2>
        </Reveal>
        <Reveal delay={80}>
          <p>
            Deviathon partners bring cloud credits, AI tooling, founder mentorship, and stage presence
            into one polished launch environment.
          </p>
        </Reveal>
      </div>

      <div className={styles.sponsorGrid}>
        {sponsors.map((sponsor, index) => (
          <Reveal className={styles.sponsorCard} delay={index * 55} key={sponsor.name}>
            <img src={sponsor.src} alt={`${sponsor.name} logo`} loading="lazy" width="240" height="80" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default memo(Sponsors);

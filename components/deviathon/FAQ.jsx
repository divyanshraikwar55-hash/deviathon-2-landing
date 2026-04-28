"use client";

import { memo, useState } from "react";
import { faqItems } from "./data";
import { Reveal } from "./Reveal";
import styles from "./Landing.module.css";

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className={styles.section} id="faq" aria-labelledby="faq-title">
      <div className={styles.sectionHeader}>
        <Reveal>
          <p className={styles.eyebrow}>FAQ</p>
          <h2 id="faq-title">Fast answers before the build clock starts.</h2>
        </Reveal>
        <Reveal delay={80}>
          <p>Everything participants need to know before joining the Deviathon 2.0 builder lobby.</p>
        </Reveal>
      </div>

      <div className={styles.faqList}>
        {faqItems.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <Reveal className={styles.faqItem} delay={index * 60} key={item.question}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
              >
                <span>{item.question}</span>
                <span className={styles.faqIcon} aria-hidden="true">
                  +
                </span>
              </button>
              <div id={`faq-panel-${index}`} className={styles.faqPanel} data-open={isOpen}>
                <p>{item.answer}</p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <footer className={styles.footer}>
        <span>Deviathon 2.0</span>
        <a href="#top">Back to top</a>
      </footer>
    </section>
  );
}

export default memo(FAQ);

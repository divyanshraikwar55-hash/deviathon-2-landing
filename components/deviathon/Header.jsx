"use client";

import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Landing.module.css";

const navItems = [
  ["About", "#about"],
  ["Timeline", "#timeline"],
  ["Sponsors", "#sponsors"],
  ["FAQ", "#faq"]
];

export function Header() {
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const sectionIds = ["top", ...navItems.map(([, href]) => href.slice(1))];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      {
        rootMargin: "-30% 0px -56% 0px",
        threshold: [0.12, 0.28, 0.5]
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#top" aria-label="Deviathon 2.0 home">
        <span className={styles.brandMark}>D2</span>
        <span>Deviathon</span>
      </a>

      <nav className={styles.nav} aria-label="Primary navigation">
        {navItems.map(([label, href]) => (
          <a className={activeSection === href.slice(1) ? styles.navActive : undefined} href={href} key={href}>
            {label}
          </a>
        ))}
      </nav>

      <ThemeToggle />
    </header>
  );
}

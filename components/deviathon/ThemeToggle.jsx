"use client";

import { memo, useEffect, useState } from "react";
import styles from "./Landing.module.css";

function ThemeToggleComponent() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [light]);

  return (
    <button
      className={styles.themeToggle}
      type="button"
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      onClick={() => setLight((current) => !current)}
    >
      <span className={styles.themeKnob} />
      <span className={styles.themeIcon} aria-hidden="true">
        {light ? "Light" : "Dark"}
      </span>
    </button>
  );
}

export const ThemeToggle = memo(ThemeToggleComponent);

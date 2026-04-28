"use client";

import { memo, useEffect, useMemo, useState } from "react";
import { EVENT_START } from "./data";
import styles from "./Landing.module.css";

const units = [
  ["days", 86400000],
  ["hours", 3600000],
  ["minutes", 60000],
  ["seconds", 1000]
];

function getRemaining(target) {
  let distance = Math.max(target - Date.now(), 0);

  return units.map(([label, value]) => {
    const amount = Math.floor(distance / value);
    distance -= amount * value;

    return {
      label,
      amount: String(amount).padStart(label === "days" ? 2 : 2, "0")
    };
  });
}

function CountdownComponent() {
  const target = useMemo(() => new Date(EVENT_START).getTime(), []);
  const [time, setTime] = useState(() =>
    units.map(([label]) => ({
      label,
      amount: "--"
    }))
  );

  useEffect(() => {
    setTime(getRemaining(target));

    const timer = window.setInterval(() => {
      setTime(getRemaining(target));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [target]);

  return (
    <div className={styles.countdown} aria-label="Countdown to Deviathon 2.0">
      {time.map((item) => (
        <div className={styles.countdownCell} key={item.label}>
          <span>{item.amount}</span>
          <small>{item.label}</small>
        </div>
      ))}
    </div>
  );
}

export const Countdown = memo(CountdownComponent);

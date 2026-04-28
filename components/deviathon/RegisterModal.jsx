"use client";

import { memo, useEffect, useState } from "react";
import styles from "./Landing.module.css";

function RegisterModalComponent({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
      return undefined;
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, open]);

  if (!open) {
    return null;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className={styles.modalLayer} role="presentation" onMouseDown={onClose}>
      <section
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="register-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className={styles.modalClose} type="button" onClick={onClose} aria-label="Close registration panel">
          <span className={styles.closeGlyph} aria-hidden="true" />
        </button>
        <p className={styles.eyebrow}>Early access pass</p>
        <h2 id="register-title">Reserve your builder slot.</h2>
        <p>
          Join the priority list for tracks, mentor rooms, and final registration drops before the main lobby opens.
        </p>

        {submitted ? (
          <div className={styles.successState} role="status">
            <strong>You are on the priority signal.</strong>
            <span>Keep an eye on your inbox for the launch window.</span>
          </div>
        ) : (
          <form className={styles.registerForm} onSubmit={handleSubmit}>
            <label>
              <span>Name</span>
              <input required name="name" autoComplete="name" placeholder="Ada Lovelace" />
            </label>
            <label>
              <span>Email</span>
              <input required name="email" type="email" autoComplete="email" placeholder="ada@deviathon.dev" />
            </label>
            <button className={styles.primaryButton} type="submit">
              Claim early access
            </button>
          </form>
        )}
      </section>
    </div>
  );
}

export const RegisterModal = memo(RegisterModalComponent);

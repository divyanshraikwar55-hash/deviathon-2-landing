"use client";

import dynamic from "next/dynamic";
import styles from "@/components/deviathon/Landing.module.css";
import { Header } from "@/components/deviathon/Header";
import { Hero } from "@/components/deviathon/Hero";
import { AboutSection } from "@/components/deviathon/AboutSection";

const Timeline = dynamic(() => import("@/components/deviathon/Timeline"), {
  loading: () => <div className={styles.sectionSkeleton} aria-hidden="true" />
});

const Sponsors = dynamic(() => import("@/components/deviathon/Sponsors"), {
  loading: () => <div className={styles.sectionSkeleton} aria-hidden="true" />
});

const FAQ = dynamic(() => import("@/components/deviathon/FAQ"), {
  ssr: false,
  loading: () => <div className={styles.sectionSkeleton} aria-hidden="true" />
});

export default function Home() {
  return (
    <main className={styles.page}>
      <Header />
      <Hero />
      <AboutSection />
      <Timeline />
      <Sponsors />
      <FAQ />
    </main>
  );
}

"use client";

import { useEffect, useState, type ReactNode } from "react";
import styles from "./coach.module.css";

export default function CoachStickyAction({ children }: { children: ReactNode }) {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("[data-coach-hero]");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setPastHero(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return pastHero ? <aside className={styles.stickyAction}>{children}</aside> : null;
}

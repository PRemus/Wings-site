"use client";

import styles from "@/components/coach/coach.module.css";

export default function CoachError({ reset }: { reset: () => void }) {
  return <div className={styles.site}>
    <main className={styles.notice}>
      <h1 className={styles.sectionTitle}>Coach website temporarily unavailable</h1>
      <button type="button" onClick={reset}>Try again</button>
    </main>
  </div>;
}

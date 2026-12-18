import styles from "@/components/coach/coach.module.css";

export default function PreviewUnavailable() {
  return <div className={styles.site}>
    <main className={styles.notice}>
      <h1 className={styles.sectionTitle}>Preview unavailable</h1>
      <p>Open a fresh preview from My Coaching Website in the Wings app.</p>
    </main>
  </div>;
}

import Link from "next/link";
import styles from "@/components/coach/coach.module.css";

export default function CoachNotFound() {
  return <div className={styles.site}>
    <main className={styles.notice}>
      <span>Wings</span>
      <h1 className={styles.sectionTitle}>Coach website unavailable</h1>
      <p>Check the address or contact the coach for their current link.</p>
      <Link href="/">Go to Wings</Link>
    </main>
  </div>;
}

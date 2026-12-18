import CoachingStatus from "@/components/coach/CoachingStatus";
import styles from "@/components/coach/coaching-application.module.css";

export default function StatusPage() {
  return <main className={styles.page}><div className={styles.shell}><CoachingStatus /></div></main>;
}

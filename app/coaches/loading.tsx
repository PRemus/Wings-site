import Navbar from "@/components/Navbar";
import styles from "@/components/marketplace/marketplace.module.css";

export default function MarketplaceLoading() {
  return <div className={"marketing-site " + styles.site}>
    <Navbar showMarketplace />
    <main id="main-content" className={styles.wrap} aria-busy="true">
      <div className={styles.loading} role="status"><h1>Finding coaches…</h1></div>
    </main>
  </div>;
}

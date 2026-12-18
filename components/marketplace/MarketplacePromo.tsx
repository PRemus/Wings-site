import Link from "next/link";
import Localized from "@/components/i18n/Localized";
import { ArrowUpRight, Compass } from "lucide-react";
import styles from "./marketplace.module.css";

export default function MarketplacePromo() {
  return <Localized><section className={"marketing-container " + styles.promo} aria-labelledby="home-marketplace-title">
    <div className={styles.promoBody}>
      <Compass aria-hidden="true" size={28} />
      <div>
        <h2 id="home-marketplace-title">Your goals. Your journey. Your coach.</h2>
        <p>Discover coaches who understand your goals and can help you reach them.</p>
      </div>
      <Link href="/coaches" prefetch={false} className={styles.primary}>Find your coach <ArrowUpRight size={18} aria-hidden="true" /></Link>
    </div>
  </section></Localized>;
}

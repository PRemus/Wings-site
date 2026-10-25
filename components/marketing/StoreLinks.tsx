import { ArrowUpRight, Smartphone } from "lucide-react";
import { appLinks } from "@/lib/marketing";

export default function StoreLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`store-links ${compact ? "store-links-compact" : ""}`}>
      <a
        className="store-link"
        href={appLinks.ios}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download Wings on the App Store (opens in a new tab)"
      >
        <Smartphone size={23} strokeWidth={1.6} aria-hidden="true" />
        <span>
          <small>Download on the</small>
          <strong>App Store</strong>
        </span>
        <ArrowUpRight size={15} className="store-arrow" aria-hidden="true" />
      </a>
      <a
        className="store-link"
        href={appLinks.android}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get Wings on Google Play (opens in a new tab)"
      >
        <Smartphone size={23} strokeWidth={1.6} aria-hidden="true" />
        <span>
          <small>Get it on</small>
          <strong>Google Play</strong>
        </span>
        <ArrowUpRight size={15} className="store-arrow" aria-hidden="true" />
      </a>
    </div>
  );
}

import Localized from "@/components/i18n/Localized";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { appLinks } from "@/lib/marketing";
export default function StoreLinks({ compact = false }: { compact?: boolean }) {
  return (
    <Localized>
      <div className={`store-links ${compact ? "store-links-compact" : ""}`}>
        <a
          className="store-link"
          href={appLinks.ios}
          data-meta-download="ios"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download Wings on the App Store (opens in a new tab)"
        >
          <Image
            src="/brands/app-store.svg"
            alt=""
            aria-hidden="true"
            width={23}
            height={23}
            className="store-brand-icon"
            unoptimized
          />
          <span>
            <small>Download on the</small>
            <strong>App Store</strong>
          </span>
          <ArrowUpRight size={15} className="store-arrow" aria-hidden="true" />
        </a>
        <a
          className="store-link"
          href={appLinks.android}
          data-meta-download="android"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Get Wings on Google Play (opens in a new tab)"
        >
          <Image
            src="/brands/google-play.svg"
            alt=""
            aria-hidden="true"
            width={23}
            height={23}
            className="store-brand-icon"
            unoptimized
          />
          <span>
            <small>Get it on</small>
            <strong>Google Play</strong>
          </span>
          <ArrowUpRight size={15} className="store-arrow" aria-hidden="true" />
        </a>
      </div>
    </Localized>
  );
}

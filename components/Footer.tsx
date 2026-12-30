import Localized from "@/components/i18n/Localized";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GA_MEASUREMENT_ID } from "@/lib/analytics-config";
import { META_PIXEL_ID } from "@/lib/meta-config";
import AnalyticsPreferencesButton from "@/components/analytics/AnalyticsPreferencesButton";
const productLinks = (demoLabel = "Product demos") => [
  {
    label: "Wings AI",
    href: "/#ai",
  },
  {
    label: "The platform",
    href: "/#features",
  },
  {
    label: "How it works",
    href: "/#how-it-works",
  },
  {
    label: demoLabel,
    href: "/#demo",
  },
  {
    label: "Pricing",
    href: "/pricing",
  },
  {
    label: "Trainer billing",
    href: "/trainer/billing",
  },
];
const legalLinks = [
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
  },
  {
    label: "Terms of Service",
    href: "/terms-of-service",
  },
  {
    label: "Cookie Policy",
    href: "/cookie-policy",
  },
  {
    label: "Delete account",
    href: "/delete-account",
  },
];
export default function Footer({ demoLabel }: { demoLabel?: string }) {
  return (
    <Localized>
      <footer className="wings-footer">
        <div className="marketing-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link href="/" className="wings-wordmark" aria-label="Wings home">
                <Image src="/wings-logo.png" alt="" width={46} height={26} />
                <span>
                  Wings<span className="wordmark-dot">.</span>
                </span>
              </Link>
              <p>
                More than a plan.
                <br />A better way to coach.
              </p>
              <span className="footer-tagline">Fly to your goals.</span>
            </div>
            <FooterLinks title="Explore" links={productLinks(demoLabel)} />
            <FooterLinks title="Legal" links={legalLinks} />
            <div className="footer-column">
              <h2>Let&apos;s talk</h2>
              <a href="mailto:wings.app@yahoo.com">
                wings.app@yahoo.com{" "}
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <Link href="/support">Support</Link>
              <Link href="/login?redirect=/trainer/billing">Trainer login</Link>
              <Link href="/waitlist">Wings updates</Link>
              {(GA_MEASUREMENT_ID || META_PIXEL_ID) && (
                <AnalyticsPreferencesButton />
              )}
            </div>
          </div>
          <div className="footer-bottom">
            <LanguageSwitcher />
            <p>© 2026 POENAR REMUS PERSOANĂ FIZICĂ AUTORIZATĂ</p>
            <a href="https://www.wingsapp.fit">
              wingsapp.fit <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </Localized>
  );
}
function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: {
    label: string;
    href: string;
  }[];
}) {
  return (
    <Localized>
      <div className="footer-column">
        <h2>{title}</h2>
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </div>
    </Localized>
  );
}

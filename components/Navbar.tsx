"use client";

import Localized from "@/components/i18n/Localized";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import DocumentLink from "@/components/DocumentLink";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
const links = [
  {
    title: "Wings AI",
    href: "/#ai",
  },
  {
    title: "The platform",
    href: "/#features",
  },
  {
    title: "Demos",
    href: "/#demo",
  },
  {
    title: "Pricing",
    href: "/#pricing",
  },
];
export default function Navbar({
  showMarketplace = false,
}: {
  showMarketplace?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const navigation = showMarketplace
    ? [
        ...links,
        {
          title: "Find a Coach",
          href: "/coaches",
        },
      ]
    : links;
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const closeOnDesktop = () => {
      if (window.innerWidth >= 960) setOpen(false);
    };
    document.addEventListener("keydown", escape);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", escape);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [open]);
  return (
    <Localized>
      <header className="wings-header">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <nav
          className="marketing-container nav-inner"
          aria-label="Primary navigation"
        >
          <Link href="/" className="wings-wordmark" aria-label="Wings home">
            <Image
              src="/wings-logo.png"
              alt=""
              width={46}
              height={26}
              preload
            />
            <span>
              Wings<span className="wordmark-dot">.</span>
            </span>
          </Link>
          <div className="nav-desktop">
            {navigation.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch={link.href === "/coaches" ? false : undefined}
              >
                {link.title}
              </Link>
            ))}
          </div>
          <div className="nav-actions">
            <LanguageSwitcher />
            <DocumentLink
              href="/login?redirect=/trainer/billing"
              className="nav-login"
            >
              Trainer login <ArrowUpRight size={14} aria-hidden="true" />
            </DocumentLink>
            <DocumentLink
              href="/pricing"
              className="marketing-button nav-download"
            >
              Start free trial <ArrowUpRight size={15} aria-hidden="true" />
            </DocumentLink>
            <button
              ref={menuButton}
              type="button"
              className="menu-toggle"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-controls="mobile-navigation"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
        {open && (
          <nav
            id="mobile-navigation"
            className="nav-mobile"
            aria-label="Mobile navigation"
          >
            {navigation.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch={link.href === "/coaches" ? false : undefined}
                onClick={() => setOpen(false)}
              >
                {link.title}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            ))}
            <DocumentLink
              href="/login?redirect=/trainer/billing"
              onClick={() => setOpen(false)}
            >
              Trainer login
              <ArrowUpRight size={16} aria-hidden="true" />
            </DocumentLink>
            <Link href="/support" onClick={() => setOpen(false)}>
              Support
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </nav>
        )}
      </header>
    </Localized>
  );
}

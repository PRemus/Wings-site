"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { title: "The platform", href: "/#features" },
  { title: "How it works", href: "/#how-it-works" },
  { title: "Demos", href: "/#demo" },
  { title: "Pricing", href: "/#pricing" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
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
    <header className="wings-header">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <nav
        className="marketing-container nav-inner"
        aria-label="Primary navigation"
      >
        <Link href="/" className="wings-wordmark" aria-label="Wings home">
          <Image src="/wings-logo.png" alt="" width={46} height={26} preload />
          <span>
            Wings<span className="wordmark-dot">.</span>
          </span>
        </Link>
        <div className="nav-desktop">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.title}
            </Link>
          ))}
        </div>
        <div className="nav-actions">
          <Link href="/login?redirect=/trainer/billing" className="nav-login">
            Trainer login <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <Link href="/#download" className="marketing-button nav-download">
            Get Wings <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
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
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.title}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ))}
          <Link
            href="/login?redirect=/trainer/billing"
            onClick={() => setOpen(false)}
          >
            Trainer login
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/support" onClick={() => setOpen(false)}>
            Support
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  );
}

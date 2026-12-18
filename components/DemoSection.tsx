"use client";

import Localized from "@/components/i18n/Localized";
import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import RevealSection from "@/components/marketing/RevealSection";
import { SectionHeading } from "@/components/marketing/MarketingUI";
import FeatureMedia from "@/components/marketing/FeatureMedia";
import { demoMediaKeys, productMedia } from "@/lib/product-media";
export default function DemoSection() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    let next: number;
    if (event.key === "ArrowDown" || event.key === "ArrowRight")
      next = (active + 1) % demoMediaKeys.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft")
      next = (active - 1 + demoMediaKeys.length) % demoMediaKeys.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = demoMediaKeys.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }
  return (
    <Localized>
      <RevealSection id="demo" className="marketing-section product-explorer">
        <div className="marketing-container">
          <SectionHeading
            eyebrow="A CLOSER LOOK"
            title="See what your next working day could look like."
            description="From the first plan to the next check-in. Explore the workflows that bring your coaching together."
          />
          <div className="explorer-layout">
            <div className="explorer-menu">
              <div
                role="tablist"
                aria-label="Explore Wings workflows"
                aria-orientation="vertical"
                className="explorer-tabs"
              >
                {demoMediaKeys.map((key, index) => (
                  <button
                    key={key}
                    ref={(node) => {
                      tabs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`demo-tab-${key}`}
                    aria-controls={`demo-panel-${key}`}
                    aria-selected={active === index}
                    tabIndex={active === index ? 0 : -1}
                    onClick={() => setActive(index)}
                    onKeyDown={navigate}
                  >
                    <span className="explorer-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{productMedia[key].title}</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </button>
                ))}
              </div>
              <Link href="/pricing" className="text-link">
                Find your plan <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            {demoMediaKeys.map((key, index) => (
              <div
                key={key}
                className="explorer-panel"
                role="tabpanel"
                id={`demo-panel-${key}`}
                aria-labelledby={`demo-tab-${key}`}
                hidden={active !== index}
                tabIndex={0}
              >
                {active === index && (
                  <>
                    <FeatureMedia media={productMedia[key]} />
                    <p className="explorer-description">
                      {productMedia[key].description}
                    </p>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </RevealSection>
    </Localized>
  );
}

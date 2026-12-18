"use client";

import Localized from "@/components/i18n/Localized";
import { useRef, useState } from "react";
import { ArrowRight, Check, Dumbbell, Utensils } from "lucide-react";
import type { KeyboardEvent } from "react";
import ProductPhone from "./ProductPhone";
import RevealSection from "./RevealSection";
import { SectionHeading } from "./MarketingUI";
const modes = [
  {
    key: "workout",
    label: "Workout templates",
    icon: Dumbbell,
    first: "templates",
    second: "setTypes",
    text: "Save your coaching structure. Adapt the exercises, training days and set types for the person in front of you.",
    details: [
      "Reusable workout programs",
      "Custom set types and rest periods",
      "A personal plan for every client",
    ],
  },
  {
    key: "nutrition",
    label: "Nutrition templates",
    icon: Utensils,
    first: "nutritionMode",
    second: "portions",
    text: "Start with a meal template. Adjust portions, ingredient quantities and client-facing names without rebuilding every plan.",
    details: [
      "Reusable meals and daily targets",
      "Individual ingredient quantities",
      "Meal plans or macro targets",
    ],
  },
] as const;
export default function TemplateShowcase() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const mode = modes[active];
  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    let next = active;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft")
      next = 1 - active;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = modes.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }
  return (
    <Localized>
      <RevealSection
        id="templates"
        className="marketing-section template-section"
      >
        <div className="marketing-container">
          <div className="template-header">
            <SectionHeading
              eyebrow="04 / Templates & personalization"
              title={
                <>
                  Create once.
                  <br />
                  <span className="text-accent">
                    Personalize for every client.
                  </span>
                </>
              }
              description="Your best work deserves to be more than a one-off. Build a library that grows with your coaching business."
            />
            <span className="template-symbol" aria-hidden="true">
              <ArrowRight size={40} strokeWidth={1} />
            </span>
          </div>
          <div className="template-layout">
            <div className="template-copy">
              <div
                className="template-tabs"
                role="tablist"
                aria-label="Explore Wings templates"
              >
                {modes.map((item, index) => (
                  <button
                    key={item.key}
                    ref={(el) => {
                      tabs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`template-tab-${item.key}`}
                    aria-selected={active === index}
                    aria-controls={`template-panel-${item.key}`}
                    tabIndex={active === index ? 0 : -1}
                    onClick={() => setActive(index)}
                    onKeyDown={navigate}
                  >
                    <item.icon size={17} aria-hidden="true" />
                    {item.label}
                  </button>
                ))}
              </div>
              {modes.map((item, index) => (
                <div
                  key={item.key}
                  role="tabpanel"
                  id={`template-panel-${item.key}`}
                  aria-labelledby={`template-tab-${item.key}`}
                  hidden={active !== index}
                  tabIndex={0}
                >
                  <p className="template-description">{item.text}</p>
                  <ul className="feature-benefits">
                    {item.details.map((detail) => (
                      <li key={detail}>
                        <Check size={16} aria-hidden="true" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="template-bottom">
                A head start for you.
                <br />
                <strong>A tailored experience for them.</strong>
              </p>
            </div>
            <div className="phone-pair template-phones" aria-label={mode.label}>
              <ProductPhone screen={mode.first} className="phone-secondary" />
              <ProductPhone screen={mode.second} />
              <span className="product-caption">
                Real Wings {active === 0 ? "workout" : "nutrition"} templates
              </span>
            </div>
          </div>
        </div>
      </RevealSection>
    </Localized>
  );
}

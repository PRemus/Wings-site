import Link from "next/link";
import { ArrowUpRight, Check, Users } from "lucide-react";
import RevealSection from "@/components/marketing/RevealSection";
import { SectionHeading } from "@/components/marketing/MarketingUI";
import { trainerPlans, type PlanKey } from "@/lib/plans";

const comparisonPrices: Record<PlanKey, number> = { starter: 20, pro: 35 };

export default function PricingSection() {
  return (
    <RevealSection id="pricing" className="marketing-section pricing-section">
      <div className="marketing-container pricing-layout">
        <div className="pricing-intro">
          <SectionHeading
            eyebrow="EARLY BIRD PRICING"
            title={
              <>
                Serious coaching.
                <br />
                Simple pricing.
              </>
            }
            description="Early bird prices for trainers getting started with Wings. Choose the client capacity that fits your business."
          />
          <p className="pricing-trial">
            <span />
            14-day trial for new web subscriptions
          </p>
          <p className="pricing-client-note">
            <Users size={19} aria-hidden="true" />
            <span>
              Your clients use Wings free.
              <br />
              <small>Coaching packages are purchased separately.</small>
            </span>
          </p>
        </div>
        <div className="pricing-grid">
          {trainerPlans.map((plan) => (
            <article
              key={plan.key}
              className={`price-card reveal ${plan.featured ? "price-card-pro" : ""}`}
            >
              <div className="price-card-top">
                <h3>{plan.name}</h3>
                <span>Early bird price</span>
              </div>
              <p className="price-original">
                <span className="sr-only">Previously </span>
                <s>€{comparisonPrices[plan.key]}</s>
                <span className="sr-only"> per month.</span>
              </p>
              <p className="price-amount">
                <span className="sr-only">Now </span>
                <strong>€{plan.price}</strong>
                <span>/ month</span>
              </p>
              <p className="price-capacity">{plan.limit}</p>
              <ul>
                {[
                  "Workout & nutrition plans",
                  "Reusable templates",
                  "Progress & check-ins",
                  "Chat & coaching packages",
                ].map((feature) => (
                  <li key={feature}>
                    <Check size={15} aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/pricing"
                className={`marketing-button ${plan.featured ? "" : "marketing-button-outline"}`}
              >
                Explore {plan.key === "pro" ? "Pro" : "Starter"}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
        <p className="pricing-disclaimer">
          Web pricing in EUR. App Store and Google Play pricing and trial
          eligibility may vary. Manage an existing subscription with the
          provider you purchased from.
        </p>
      </div>
    </RevealSection>
  );
}

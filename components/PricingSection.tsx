import Localized from "@/components/i18n/Localized";
import Link from "next/link";
import { ArrowUpRight, Sparkles, Users } from "lucide-react";
import RevealSection from "@/components/marketing/RevealSection";
import { SectionHeading } from "@/components/marketing/MarketingUI";
import { freeTrainerPlan, trainerPlans, WEB_DISCOUNT_PERCENT } from "@/lib/plans";
import PricingFeatures from "@/components/marketing/PricingFeatures";
import { aiAllowances } from "@/lib/ai-marketing";
export default function PricingSection() {
  return (
    <Localized>
      <RevealSection id="pricing" className="marketing-section pricing-section">
        <div className="marketing-container pricing-layout pricing-layout-three">
          <div className="pricing-intro">
            <SectionHeading
              eyebrow="TRAINER PLANS"
              title={
                <>
                  Serious coaching.
                  <br />
                  Simple pricing.
                </>
              }
              description="Start free with up to 2 active clients. Choose Starter for up to 5 or Pro for unlimited clients. Both paid plans include AI tools."
            />
            <p className="pricing-trial">
              <span />
              14-day trial for new paid web subscriptions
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
            <article
              className="price-card price-card-free reveal"
              aria-labelledby="homepage-free-plan"
            >
              <div className="price-card-top">
                <h3 id="homepage-free-plan">{freeTrainerPlan.name}</h3>
                <span>Free in the Wings app</span>
              </div>
              <div className="price-reference-space" aria-hidden="true" />
              <p className="price-amount">
                <strong>€{freeTrainerPlan.price}</strong>
                <span>/ month</span>
              </p>
              <p className="price-capacity">{freeTrainerPlan.limit}</p>
              <p className="price-trial-note">
                No paid subscription needed. Monthly AI imports are included.
              </p>
              <PricingFeatures plan="free" />
              <Link
                href="/#download"
                data-meta-download="options"
                className="marketing-button marketing-button-outline"
              >
                Get Wings Free <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </article>
            {trainerPlans.map((plan) => (
              <article
                key={plan.key}
                className={`price-card reveal ${plan.featured ? "price-card-pro" : ""}`}
              >
                <div className="price-card-top">
                  <h3>{plan.name}</h3>
                  <span>{plan.key === "starter" ? "Early bird price" : "Best for growth"}</span>
                </div>
                <p className="price-original">
                  <span className="sr-only">In the app </span>
                  <s>€{plan.appPrice}</s>
                  <span className="price-web-discount">
                    {`${WEB_DISCOUNT_PERCENT}% off on the web`}
                  </span>
                </p>
                <p className="price-amount">
                  <span className="sr-only">On the web </span>
                  <strong>€{plan.price}</strong>
                  <span>/ month</span>
                </p>
                <p className="price-capacity">{plan.limit}</p>
                <p className="price-trial-note">
                  14-day free trial for eligible new web subscriptions
                </p>
                <PricingFeatures plan={plan.key} />
                <Link
                  href="/pricing"
                  className={`marketing-button ${plan.featured ? "" : "marketing-button-outline"}`}
                >
                  Choose {plan.key === "pro" ? "Pro" : "Starter"}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <div className="pricing-notes">
            <p className="pricing-ai-note">
              <Sparkles size={17} aria-hidden="true" />
              <span>
                Need more workout or nutrition plan imports? Check the app for available packs of{" "}
                {aiAllowances.workoutCreditPacks.join(" / ")} imports and
                current store prices. Purchased imports never expire.
                Unused monthly imports do not roll over. Meal creation has its
                own allowance.
              </span>
            </p>
            <p className="pricing-disclaimer">
              Web pricing in EUR. App Store and Google Play pricing and trial
              eligibility may vary. Manage an existing subscription with the
              provider you purchased from. Current AI balances and purchase
              prices are shown in the app.
            </p>
          </div>
        </div>
      </RevealSection>
    </Localized>
  );
}

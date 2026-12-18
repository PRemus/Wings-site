import Localized from "@/components/i18n/Localized";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Smartphone,
  Watch,
} from "lucide-react";
import ProductPhone from "./ProductPhone";
import RevealSection from "./RevealSection";
import StoreLinks from "./StoreLinks";
import { SectionHeading } from "./MarketingUI";
export default function ClientExperience() {
  return (
    <Localized>
      <RevealSection
        id="client-experience"
        className="marketing-section client-experience"
      >
        <div className="marketing-container client-experience-layout">
          <div className="client-experience-copy">
            <SectionHeading
              eyebrow="THE OTHER SIDE OF GREAT COACHING"
              title={
                <>
                  A clear next step.
                  <br />
                  For every client.
                </>
              }
              description="You build the plan. Wings keeps it close: workouts to follow, meals to log and a direct line back to you. A connected experience on iOS and Android, without a client subscription."
            />
            <ul className="feature-benefits">
              {[
                "Follow assigned workouts and track every set",
                "Log nutrition and stay close to daily targets",
                "Share check-ins, progress photos and messages",
              ].map((item) => (
                <li key={item}>
                  <Check size={16} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <StoreLinks compact />
          </div>
          <div className="client-companion-layout reveal">
            <ProductPhone screen="workout" />
            <div className="client-companion-notes">
              <div>
                <Watch size={26} strokeWidth={1.3} aria-hidden="true" />
                <h3>Keep the workout moving.</h3>
                <p>
                  Apple Watch companion for active workouts, connected to Wings
                  on iPhone.
                </p>
              </div>
              <div>
                <CalendarDays size={25} strokeWidth={1.3} aria-hidden="true" />
                <h3>A more organized day.</h3>
                <p>
                  Keep sessions and your coaching schedule in view from the
                  trainer dashboard.
                </p>
                <a href="#features" className="text-link">
                  See your workspace{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
              <span className="companion-platforms">
                <Smartphone size={14} aria-hidden="true" /> iOS &amp; Android
              </span>
            </div>
          </div>
        </div>
      </RevealSection>
    </Localized>
  );
}

import Localized from "@/components/i18n/Localized";
import {
  ArrowRight,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  Dumbbell,
  MessageCircle,
  ScanBarcode,
  SlidersHorizontal,
  Target,
  Utensils,
  Watch,
} from "lucide-react";
import RevealSection from "@/components/marketing/RevealSection";
import { SectionHeading } from "@/components/marketing/MarketingUI";
import ProductPhone from "@/components/marketing/ProductPhone";
import TemplateShowcase from "@/components/marketing/TemplateShowcase";
import PaymentShowcase from "@/components/marketing/PaymentShowcase";
function Benefits({ items }: { items: string[] }) {
  return (
    <Localized>
      <ul className="feature-benefits">
        {items.map((item) => (
          <li key={item}>
            <Check size={16} aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </Localized>
  );
}
export default function Features() {
  return (
    <Localized>
      <>
        <RevealSection
          id="features"
          className="marketing-section feature-overview"
        >
          <div className="marketing-container">
            <div className="section-intro-line">
              <span className="section-eyebrow">
                BUILT FOR PERSONAL TRAINERS
              </span>
              <span className="tiny-label">A BETTER WAY TO COACH</span>
            </div>
            <div className="feature-row">
              <div className="feature-copy">
                <SectionHeading
                  eyebrow="01 / Dashboard & clients"
                  title={
                    <>
                      Your whole business.
                      <br />
                      <span className="text-accent">In your hands.</span>
                    </>
                  }
                  description="Know who needs your attention before the first session. Your clients, their activity and your day ahead, all in one connected workspace."
                />
                <Benefits
                  items={[
                    "Manage online and face-to-face clients",
                    "Keep individual profiles, plans and activity together",
                    "See today's sessions and coaching updates",
                  ]}
                />
                <a className="text-link" href="#how-it-works">
                  Meet your new workflow{" "}
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
              <div className="phone-pair overview-phones reveal">
                <ProductPhone screen="clients" className="phone-secondary" />
                <ProductPhone screen="dashboard" />
                <span className="product-caption">
                  <CalendarDays size={15} aria-hidden="true" /> Your clients.
                  Your day. One view.
                </span>
              </div>
            </div>
          </div>
        </RevealSection>

        <RevealSection
          id="workouts"
          className="marketing-section feature-workouts"
        >
          <div className="marketing-container feature-row feature-row-reverse">
            <div className="phone-pair workout-phones reveal">
              <ProductPhone screen="exercises" className="phone-secondary" />
              <ProductPhone screen="workout" />
              <span className="product-caption">
                <Dumbbell size={15} aria-hidden="true" /> Every set has a
                purpose.
              </span>
            </div>
            <div className="feature-copy">
              <SectionHeading
                eyebrow="02 / Workout programming"
                title={
                  <>
                    Your expertise.
                    <br />
                    Their next personal best.
                  </>
                }
                description="Build the plan you would coach in person. Choose exercises, define the details and give every client a clear next set."
              />
              <Benefits
                items={[
                  "Exercise library with instructions and video",
                  "Custom exercises, set types, reps and rest",
                  "Reusable programs tailored to each client",
                ]}
              />
              <p className="feature-footnote">
                <Watch size={18} aria-hidden="true" />
                <span>
                  Apple Watch companion for active workouts.
                  <br />
                  <small>Connected to Wings on iPhone.</small>
                </span>
              </p>
            </div>
          </div>
        </RevealSection>

        <RevealSection
          id="nutrition"
          className="marketing-section nutrition-section"
        >
          <div className="marketing-container feature-row">
            <div className="feature-copy">
              <SectionHeading
                eyebrow="03 / Nutrition planning"
                title={
                  <>
                    Good nutrition.
                    <br />A plan they can follow.
                  </>
                }
                description="Give clients a structured meal plan or the freedom to build their own meals. Either way, you see the full picture of what they eat."
              />
              <div className="nutrition-modes">
                <div className="nutrition-mode">
                  <Utensils size={20} aria-hidden="true" />
                  <div>
                    <h3>Trainer-led meal plans</h3>
                    <p>
                      You create the plan. Clients can adjust portions, with
                      calories and macros recalculated automatically, and log
                      extra food outside the plan. You can review every change
                      and everything they log.
                    </p>
                  </div>
                </div>
                <div className="nutrition-mode">
                  <Target size={20} aria-hidden="true" />
                  <div>
                    <h3>Calorie &amp; macro targets</h3>
                    <p>
                      You set daily calorie, protein, carb and fat targets.
                      Clients build their own meals by searching ingredients or
                      scanning product barcodes. You see exactly what they eat,
                      including ingredients, quantities and nutritional totals.
                    </p>
                  </div>
                </div>
              </div>
              <span className="nutrition-detail">
                <ScanBarcode size={20} aria-hidden="true" />
                Search ingredients. Scan product barcodes. Log real meals.
              </span>
            </div>
            <div className="phone-pair nutrition-phones reveal">
              <ProductPhone screen="nutrition" className="phone-secondary" />
              <ProductPhone screen="meal" />
              <span className="product-caption">
                From daily targets to the details of every meal.
              </span>
            </div>
          </div>
        </RevealSection>

        <TemplateShowcase />

        <RevealSection
          id="coaching"
          className="marketing-section coaching-section"
        >
          <div className="marketing-container">
            <SectionHeading
              eyebrow="THE COACHING RELATIONSHIP, CONNECTED"
              title={
                <>
                  Keep the momentum.
                  <br />
                  Between every session.
                </>
              }
              description="Because the work doesn't stop when the workout ends."
            />
            <div className="coaching-grid">
              <article className="coaching-feature reveal">
                <div className="coaching-feature-heading">
                  <ChartNoAxesCombined size={23} aria-hidden="true" />
                  <span>Progress &amp; check-ins</span>
                </div>
                <h3>See the bigger picture.</h3>
                <p>
                  Weight, measurements, progress photos and check-ins. Review
                  the journey and make your next adjustment with context.
                </p>
                <div className="coaching-phone-wrap">
                  <ProductPhone screen="progress" />
                </div>
                <div className="coaching-bottom-label">
                  PROGRESS OVER GUESSWORK{" "}
                  <ArrowRight size={16} aria-hidden="true" />
                </div>
              </article>
              <article className="coaching-feature reveal">
                <div className="coaching-feature-heading">
                  <MessageCircle size={23} aria-hidden="true" />
                  <span>Messaging &amp; communication</span>
                </div>
                <h3>Stay in their corner.</h3>
                <p>
                  Keep conversations close to the plan. Individual chats, group
                  messages and voice notes, without jumping between apps.
                </p>
                <div className="coaching-phone-wrap">
                  <ProductPhone screen="chat" />
                </div>
                <div className="coaching-bottom-label">
                  CONVERSATIONS WITH CONTEXT{" "}
                  <ArrowRight size={16} aria-hidden="true" />
                </div>
              </article>
            </div>
            <div className="coaching-note">
              <SlidersHorizontal size={16} aria-hidden="true" />
              <span>
                Your methods. Your client relationships. One place to bring them
                together.
              </span>
            </div>
            <PaymentShowcase />
          </div>
        </RevealSection>
      </>
    </Localized>
  );
}

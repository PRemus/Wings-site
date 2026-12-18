import Localized from "@/components/i18n/Localized";
import { Download, UserPlus, Sparkles } from "lucide-react";
import RevealSection from "@/components/marketing/RevealSection";
import { SectionHeading } from "@/components/marketing/MarketingUI";
const steps = [
  {
    icon: Download,
    title: "Make yourself at home.",
    description:
      "Download Wings on iOS or Android and create your trainer account.",
  },
  {
    icon: UserPlus,
    title: "Bring your people.",
    description:
      "Choose your trainer plan, invite clients and bring your programs into Wings. The client app is free.",
  },
  {
    icon: Sparkles,
    title: "Do your best coaching.",
    description:
      "Follow their progress, stay in touch and keep refining the plan. Everything stays connected.",
  },
];
export default function HowItWorks() {
  return (
    <Localized>
      <RevealSection
        id="how-it-works"
        className="marketing-section how-section"
      >
        <div className="marketing-container">
          <SectionHeading
            eyebrow="GET INTO YOUR FLOW"
            title="From download to better coaching."
          />
          <ol className="how-grid">
            {steps.map(({ icon: Icon, title, description }, i) => (
              <li key={title} className="reveal">
                <div className="how-step-top">
                  <Icon size={24} strokeWidth={1.4} aria-hidden="true" />
                  <span>0{i + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </RevealSection>
    </Localized>
  );
}

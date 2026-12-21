import Localized from "@/components/i18n/Localized";
import {
  BicepsFlexed,
  BotMessageSquare,
  ChartNoAxesCombined,
  CircleMinus,
  Dumbbell,
  FileInput,
  LibraryBig,
  MessagesSquare,
  Pill,
  Sparkles,
} from "lucide-react";
import { pricingFeatures } from "@/lib/pricing-presentation";
import type { PlanKey } from "@/lib/plans";
const icons = {
  planning: Dumbbell,
  templates: LibraryBig,
  progress: ChartNoAxesCombined,
  communication: MessagesSquare,
  supplements: Pill,
  pegas: BotMessageSquare,
  athleteMode: BicepsFlexed,
  aiWorkouts: FileInput,
  aiNutrition: FileInput,
  aiClient: Sparkles,
  aiMeals: Sparkles,
};
export default function PricingFeatures({
  plan,
  className = "",
}: {
  plan: PlanKey | "free";
  className?: string;
}) {
  return (
    <Localized>
      <ul className={`plan-features ${className}`}>
        {pricingFeatures(plan).map((feature) => {
          const Icon = feature.included ? icons[feature.key] : CircleMinus;
          return (
            <li
              key={feature.key}
              className={feature.included ? "" : "plan-feature-unavailable"}
            >
              <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
              <span>
                <span className="sr-only">
                  {feature.included ? "Included: " : "Not included: "}
                </span>
                {feature.label}
              </span>
            </li>
          );
        })}
      </ul>
    </Localized>
  );
}

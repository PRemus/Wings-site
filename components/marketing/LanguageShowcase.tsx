import Localized from "@/components/i18n/Localized";
import { Globe2 } from "lucide-react";
import ProductPhone from "./ProductPhone";
import RevealSection from "./RevealSection";
import { SectionHeading } from "./MarketingUI";
export default function LanguageShowcase() {
  return (
    <Localized>
      <RevealSection className="language-section">
        <div className="marketing-container language-layout">
          <div className="language-copy">
            <Globe2
              size={30}
              strokeWidth={1.3}
              className="language-icon"
              aria-hidden="true"
            />
            <SectionHeading
              eyebrow="MULTILINGUAL COACHING"
              title={
                <>
                  Good coaching speaks
                  <br />
                  their language.
                </>
              }
              description="Create plans in any language you prefer. Wings automatically translates them into each client's selected language, so you can coach naturally and they can follow with confidence."
            />
            <ul className="language-list" aria-label="Supported languages">
              {[
                "English",
                "Română",
                "Italiano",
                "Deutsch",
                "Français",
                "Español",
              ].map((language) => (
                <li key={language}>{language}</li>
              ))}
            </ul>
          </div>
          <div className="language-phones reveal">
            <ProductPhone screen="languages" />
            <ProductPhone screen="translatedMeal" className="phone-secondary" />
          </div>
        </div>
      </RevealSection>
    </Localized>
  );
}

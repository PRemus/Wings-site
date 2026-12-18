import Localized from "@/components/i18n/Localized";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/testimonials";
import RevealSection from "./RevealSection";
import { SectionHeading } from "./MarketingUI";
export default function Testimonials() {
  const approved = testimonials.filter((item) => item.approvedForPublication);
  if (approved.length === 0) return null;
  return (
    <Localized>
      <RevealSection
        id="coach-stories"
        className="marketing-section testimonials-section"
      >
        <div className="marketing-container">
          <SectionHeading
            eyebrow="IN THEIR OWN WORDS"
            title="Real coaches. Their Wings experience."
          />
          <div className="testimonials-grid">
            {approved.map((item) => (
              <figure key={item.id} className="testimonial reveal">
                <Quote size={24} aria-hidden="true" />
                <blockquote>
                  <p>{item.quote}</p>
                </blockquote>
                <figcaption>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                  {item.sourceUrl && (
                    <a
                      href={item.sourceUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Read their story
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </RevealSection>
    </Localized>
  );
}

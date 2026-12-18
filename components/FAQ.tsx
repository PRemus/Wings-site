import Localized from "@/components/i18n/Localized";
import Link from "next/link";
import { Plus } from "lucide-react";
import RevealSection from "@/components/marketing/RevealSection";
import { SectionHeading } from "@/components/marketing/MarketingUI";
import { faqs } from "@/lib/faqs";
import StructuredData from "@/components/seo/StructuredData";
export default function FAQ() {
  return (
    <Localized>
      <RevealSection id="faq" className="marketing-section faq-section">
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map(({ question, answer }) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: {
                "@type": "Answer",
                text: answer,
              },
            })),
          }}
        />
        <div className="marketing-container faq-layout">
          <div>
            <SectionHeading
              eyebrow="A LITTLE MORE CLARITY"
              title={
                <>
                  Good questions.
                  <br />
                  Straight answers.
                </>
              }
            />
            <p className="faq-contact">
              Something else on your mind?
              <br />
              <Link href="/support" className="text-link">
                Talk to Wings support
              </Link>
            </p>
          </div>
          <div className="faq-list reveal">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>
                  {faq.question}
                  <Plus size={18} aria-hidden="true" />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </RevealSection>
    </Localized>
  );
}

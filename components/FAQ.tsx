import Link from "next/link";
import { Plus } from "lucide-react";
import RevealSection from "@/components/marketing/RevealSection";
import { SectionHeading } from "@/components/marketing/MarketingUI";

const faqs = [
  {
    question: "Who is Wings built for?",
    answer:
      "Personal trainers, online coaches and the clients they work with. Whether your sessions happen in the gym or online, Wings keeps your coaching workflow together.",
  },
  {
    question: "Do my clients need a subscription?",
    answer:
      "No. Trainer subscriptions are based on your active-client capacity. Your clients can use the Wings client app without buying a Wings subscription. Any coaching packages you offer are separate.",
  },
  {
    question: "Can I use Wings on iPhone and Android?",
    answer:
      "Yes. Wings is available on the App Store and Google Play. An Apple Watch companion works with the iPhone app during active workouts.",
  },
  {
    question: "What's the difference between Starter and Pro?",
    answer:
      "Both plans include workout and nutrition planning, templates, progress tracking and communication. Starter supports up to 5 active clients; Pro supports up to 30.",
  },
  {
    question: "Can I reuse my workout and nutrition plans?",
    answer:
      "Yes. Build reusable workout and meal templates, then personalize exercises, set types, portions and targets for each client.",
  },
  {
    question: "How do subscriptions and payments work?",
    answer:
      "Trainer plans are available through the website and supported app stores. Website checkout is hosted by Stripe. Coaching package payments use Stripe, with trainers connecting their own account. Manage or cancel your subscription through the provider you purchased it from.",
  },
  {
    question: "Can I try Wings before paying?",
    answer:
      "New trainer web subscriptions include a 14-day trial. Trial eligibility on iOS and Android is shown by the app store before purchase. Changing an existing plan does not start a second trial.",
  },
  {
    question: "Which languages does Wings support?",
    answer:
      "Wings supports English, Romanian, Italian, German, French and Spanish. You can choose your language in the app settings.",
  },
];

export default function FAQ() {
  return (
    <RevealSection id="faq" className="marketing-section faq-section">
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
  );
}

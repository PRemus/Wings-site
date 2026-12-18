import Localized from "@/components/i18n/Localized";
import { ArrowRight, Check, FileInput, Camera, Sparkles } from "lucide-react";
import RevealSection from "./RevealSection";
import { SectionHeading } from "./MarketingUI";
import FeatureMedia from "./FeatureMedia";
import { productMedia } from "@/lib/product-media";
export default function AIShowcase() {
  return (
    <Localized>
      <RevealSection id="ai" className="marketing-section ai-section">
        <div className="marketing-container">
          <div className="ai-section-heading">
            <SectionHeading
              eyebrow="WINGS INTELLIGENCE"
              title={
                <>
                  Less manual work.
                  <br />
                  <span className="text-accent">
                    More intelligent coaching.
                  </span>
                </>
              }
              description="Let AI handle repetitive tasks so you can focus on what matters most: your clients. Your expertise stays in charge."
            />
            <a href="#ai-workout-import" className="text-link">
              Meet your new head start{" "}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <article id="ai-workout-import" className="ai-workout-showcase">
            <div className="ai-feature-copy reveal">
              <p className="section-eyebrow">
                <FileInput size={18} aria-hidden="true" /> AI WORKOUT PLAN
                IMPORT
              </p>
              <h3>
                From PDF to workout plan.
                <br />
                <span>Powered by AI.</span>
              </h3>
              <p>
                Already have programs in PDF files? Bring them into Wings. Turn
                existing plans into editable digital workouts without rebuilding
                everything manually.
              </p>
              <ul className="feature-benefits">
                {[
                  "Import a PDF or paste your program as text",
                  "Extract exercises and workout structure",
                  "Review, customize and assign to your clients",
                ].map((text) => (
                  <li key={text}>
                    <Check size={16} aria-hidden="true" />
                    {text}
                  </li>
                ))}
              </ul>
              <p className="ai-review-note">
                Less retyping. More time for the details only you can coach.
              </p>
            </div>
            <div className="reveal">
              <FeatureMedia media={productMedia.workoutImport} />
            </div>
          </article>
          <div className="ai-nutrition-grid">
            <article
              id="ai-food-tracking"
              className="ai-nutrition-feature reveal"
            >
              <p className="section-eyebrow">
                <Camera size={18} aria-hidden="true" /> FOR YOUR CLIENTS
              </p>
              <h3>
                Snap your meal.
                <br />
                Start with AI.
              </h3>
              <p>
                A photo, a helpful estimate, a clearer food diary. Wings AI
                identifies foods and estimates calories and macros so clients
                can review, adjust and log their meal.
              </p>
              <FeatureMedia media={productMedia.foodTracking} />
              <p className="ai-estimate-note">
                Nutrition values are estimates. Ingredients, portions and macros
                may need adjusting before saving.
              </p>
            </article>
            <article
              id="ai-meal-creation"
              className="ai-nutrition-feature reveal"
            >
              <p className="section-eyebrow">
                <Sparkles size={18} aria-hidden="true" /> FOR YOU, THE TRAINER
              </p>
              <h3>
                Create meals with AI.
                <br />
                Coach the whole plan.
              </h3>
              <p>
                Start with a photograph or a text description. Review the
                ingredients, refine quantities and save the meal into your
                nutrition workflow. Your knowledge turns a first draft into
                their plan.
              </p>
              <FeatureMedia media={productMedia.mealCreation} />
              <a href="#nutrition" className="text-link">
                Explore nutrition coaching{" "}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </article>
          </div>
        </div>
      </RevealSection>
    </Localized>
  );
}

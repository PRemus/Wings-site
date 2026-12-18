import Localized from "@/components/i18n/Localized";
import DocumentLink from "@/components/DocumentLink";
import {
  ArrowDown,
  ArrowRight,
  Check,
  MoveUpRight,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import StoreLinks from "@/components/marketing/StoreLinks";
import ProductPhone from "@/components/marketing/ProductPhone";
export default function Hero() {
  return (
    <Localized>
      <section id="home" className="wings-hero">
        <div className="hero-copy marketing-container">
          <div className="hero-brand">
            <Image src="/wings-logo.png" alt="" width={46} height={26} />
            <strong>Wings</strong>
            <span>Fly to your goals.</span>
          </div>
          <p className="hero-audience">
            <Sparkles size={13} aria-hidden="true" /> FOR PERSONAL TRAINERS
            &amp; ONLINE COACHES
          </p>
          <h1>
            <span>Wings. Your coaching.</span>
            <span className="hero-line-accent">Supercharged by AI.</span>
          </h1>
          <p className="hero-description">
            Create workout plans, track nutrition and manage your coaching
            business in one connected platform. Less busywork. More of your best
            coaching.
          </p>
          <div className="hero-cta-row">
            <DocumentLink href="/pricing" className="marketing-button">
              Start free trial <ArrowRight size={16} aria-hidden="true" />
            </DocumentLink>
            <a
              href="#demo"
              className="marketing-button marketing-button-outline"
            >
              See Wings in action <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
          <p className="hero-availability">
            <span className="hero-trial">
              <Check size={13} aria-hidden="true" /> 14-day trial for new web
              subscriptions
            </span>
            <span aria-hidden="true">·</span>
            <span className="hero-free">Free client app</span>
          </p>
          <StoreLinks compact />
        </div>
        <div className="hero-product marketing-container">
          <div className="hero-side-note">
            <span className="tiny-label">YOUR ENTIRE COACHING ECOSYSTEM</span>
            <p>
              Your expertise.
              <br />A smarter workspace.
            </p>
            <span className="note-line" />
          </div>
          <div
            className="hero-phones"
            aria-label="Inside the Wings coaching app"
          >
            <ProductPhone screen="workout" className="hero-phone-left" eager />
            <ProductPhone
              screen="dashboard"
              className="hero-phone-center"
              eager
              highPriority
            />
            <ProductPhone screen="meal" className="hero-phone-right" eager />
          </div>
          <a href="#ai" className="hero-explore">
            <span className="hero-explore-icon">
              <MoveUpRight size={20} aria-hidden="true" />
            </span>
            <span>
              Powered by AI.
              <br />
              <strong>Directed by you.</strong>
            </span>
          </a>
        </div>
        <div className="hero-bottom marketing-container">
          <span>WORKOUTS · NUTRITION · CLIENTS · BUSINESS</span>
          <a href="#ai">
            Explore Wings AI <ArrowDown size={14} aria-hidden="true" />
          </a>
          <span>FLY TO YOUR GOALS</span>
        </div>
      </section>
    </Localized>
  );
}

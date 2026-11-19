import { ArrowDown, Check, MoveUpRight } from "lucide-react";
import Image from "next/image";
import StoreLinks from "@/components/marketing/StoreLinks";
import ProductPhone from "@/components/marketing/ProductPhone";

export default function Hero() {
  return (
    <section id="home" className="wings-hero">
      <div className="hero-copy marketing-container">
        <div className="hero-brand">
          <Image src="/wings-logo.png" alt="" width={46} height={26} />
          <strong>Wings</strong>
          <span>Fly to your goals.</span>
        </div>
        <h1>
          <span>Coach smarter.</span>
          <span className="hero-line-accent">Grow faster.</span>
        </h1>
        <p className="hero-description">
          Manage workouts, nutrition, client progress, communication and
          payments in one personal trainer app.
        </p>
        <StoreLinks />
        <p className="hero-availability">
          <Check size={13} aria-hidden="true" /> Available on iOS &amp; Android{" "}
          <span>·</span> Free for your clients
        </p>
      </div>
      <div className="hero-product marketing-container">
        <div className="hero-side-note">
          <span className="tiny-label">THE WINGS WORKSPACE</span>
          <p>
            Less admin.
            <br />
            More coaching.
          </p>
          <span className="note-line" />
        </div>
        <div className="hero-phones" aria-label="Inside the Wings coaching app">
          <ProductPhone screen="workout" className="hero-phone-left" eager />
          <ProductPhone
            screen="dashboard"
            className="hero-phone-center"
            eager
            highPriority
          />
          <ProductPhone screen="meal" className="hero-phone-right" eager />
        </div>
        <a href="#features" className="hero-explore">
          <span className="hero-explore-icon">
            <MoveUpRight size={20} aria-hidden="true" />
          </span>
          <span>
            Built around you.
            <br />
            <strong>And every client.</strong>
          </span>
        </a>
      </div>
      <div className="hero-bottom marketing-container">
        <span>YOUR COACHING. CONNECTED.</span>
        <a href="#features">
          Explore Wings <ArrowDown size={14} aria-hidden="true" />
        </a>
        <span>FLY TO YOUR GOALS</span>
      </div>
    </section>
  );
}

import Image from "next/image";
import StoreLinks from "@/components/marketing/StoreLinks";

export default function FinalCTA() {
  return (
    <section id="download" className="final-cta">
      <div className="marketing-container">
        <Image src="/wings-logo.png" alt="Wings" width={80} height={45} />
        <p className="section-eyebrow">FLY TO YOUR GOALS</p>
        <h2>
          Your coaching business.
          <br />
          <span>One powerful app.</span>
        </h2>
        <p>
          Bring your people, your plans and your ambition.
          <br />
          We&apos;ll bring it all together.
        </p>
        <StoreLinks />
        <span className="final-platforms">
          iOS · Android · Apple Watch companion
        </span>
      </div>
    </section>
  );
}

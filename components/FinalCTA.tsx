import Localized from "@/components/i18n/Localized";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import StoreLinks from "@/components/marketing/StoreLinks";
export default function FinalCTA() {
  return (
    <Localized>
      <section id="download" className="final-cta">
        <div className="marketing-container">
          <Image src="/wings-logo.png" alt="Wings" width={80} height={45} />
          <p className="section-eyebrow">FLY TO YOUR GOALS</p>
          <h2>
            Bring your expertise.
            <br />
            <span>Give it Wings.</span>
          </h2>
          <p>
            Your clients. Your methods. A smarter way to bring it all together.
            <br />
            Start your 14-day web trial and find your flow.
          </p>
          <Link href="/pricing" className="marketing-button final-trial">
            Start free trial <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <StoreLinks compact />
          <span className="final-platforms">
            iOS · Android · Apple Watch companion
          </span>
        </div>
      </section>
    </Localized>
  );
}

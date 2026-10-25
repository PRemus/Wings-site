import Image from "next/image";
import { Film } from "lucide-react";
import RevealSection from "@/components/marketing/RevealSection";
import { SectionHeading } from "@/components/marketing/MarketingUI";
import { productDemos } from "@/lib/marketing";

export default function DemoSection() {
  return (
    <RevealSection id="demo" className="marketing-section demo-section">
      <div className="marketing-container">
        <SectionHeading
          eyebrow="A CLOSER LOOK"
          title="See Wings in Action"
          description="Explore how Wings makes everyday coaching simpler."
        />
        <div className="demo-grid">
          {productDemos.map((demo, index) => (
            <article key={demo.id} className="demo-item reveal">
              <div className="demo-media">
                {demo.src ? (
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={demo.poster}
                    aria-label={demo.title}
                  >
                    <source src={demo.src} type="video/mp4" />
                    {demo.captions && (
                      <track
                        kind="captions"
                        src={demo.captions}
                        srcLang="en"
                        label="English"
                        default
                      />
                    )}
                    Your browser does not support video playback.{" "}
                    <a href={demo.src}>Download {demo.title}</a>.
                  </video>
                ) : (
                  <>
                    <Image
                      src={demo.poster}
                      alt={`Preview of ${demo.title.toLowerCase()} inside the Wings app`}
                      fill
                      sizes="(max-width: 700px) 100vw, 33vw"
                    />
                    <span className="demo-coming">
                      <Film size={12} aria-hidden="true" /> Video coming soon
                    </span>
                  </>
                )}
              </div>
              <div className="demo-caption">
                <span className="demo-number">0{index + 1}</span>
                <div>
                  <h3>{demo.title}</h3>
                  <p>{demo.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

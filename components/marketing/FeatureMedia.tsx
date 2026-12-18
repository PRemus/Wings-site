import Localized from "@/components/i18n/Localized";
import {
  ArrowDown,
  ArrowRight,
  Camera,
  ChartNoAxesCombined,
  FileText,
  Sparkles,
  Utensils,
  Wallet,
} from "lucide-react";
import ProductPhone from "./ProductPhone";
import type { ProductMedia } from "@/lib/product-media";
import { screenshots } from "@/lib/marketing";
export default function FeatureMedia({ media }: { media: ProductMedia }) {
  const video = media.sources.length > 0;
  const SourceIcon =
    media.id === "ai-workout-import"
      ? FileText
      : media.id === "coaching-business"
        ? Wallet
        : media.id === "client-progress"
          ? ChartNoAxesCombined
          : media.id === "nutrition-planning"
            ? Utensils
            : Camera;
  return (
    <Localized>
      <figure className={`feature-media ${video ? "feature-media-video" : ""}`}>
        {video ? (
          <video
            controls
            playsInline
            preload="none"
            poster={media.poster ?? screenshots[media.screen].src}
            aria-label={media.title}
          >
            {media.sources.map((source) => (
              <source key={source.src} src={source.src} type={source.type} />
            ))}
            {media.captions && (
              <track
                kind="captions"
                src={media.captions}
                srcLang="en"
                label="English"
                default
              />
            )}
            Your browser does not support this video.{" "}
            <a href={media.sources[0].src}>Download {media.title}</a>.
          </video>
        ) : (
          <div className="feature-media-scene">
            <div className="media-process" aria-label="Workflow">
              <div className="media-process-icon">
                <SourceIcon size={24} strokeWidth={1.4} aria-hidden="true" />
              </div>
              <span>{media.steps[0]}</span>
              <ArrowDown size={16} aria-hidden="true" />
              <div className="media-process-icon media-process-ai">
                <Sparkles size={24} strokeWidth={1.4} aria-hidden="true" />
              </div>
              <span>{media.steps[1]}</span>
              <span className="media-process-end">
                <ArrowRight size={14} aria-hidden="true" /> {media.steps[2]}
              </span>
            </div>
            <ProductPhone screen={media.screen} />
          </div>
        )}
        <figcaption>{media.caption}</figcaption>
      </figure>
    </Localized>
  );
}

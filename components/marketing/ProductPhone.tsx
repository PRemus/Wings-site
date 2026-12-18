import Localized from "@/components/i18n/Localized";
import Image from "next/image";
import { screenshots, type ScreenshotKey } from "@/lib/marketing";
export default function ProductPhone({
  screen,
  className = "",
  eager = false,
  highPriority = false,
}: {
  screen: ScreenshotKey;
  className?: string;
  eager?: boolean;
  highPriority?: boolean;
}) {
  const screenshot = screenshots[screen];
  return (
    <Localized>
      <div className={`product-phone ${className}`}>
        <Image
          src={screenshot.src}
          alt={screenshot.alt}
          width={780}
          height={1611}
          sizes="(max-width: 640px) 220px, (max-width: 1024px) 260px, 300px"
          loading={eager ? "eager" : "lazy"}
          fetchPriority={highPriority ? "high" : undefined}
        />
      </div>
    </Localized>
  );
}

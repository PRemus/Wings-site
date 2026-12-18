import Localized from "@/components/i18n/Localized";
import type { ReactNode } from "react";
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <Localized>
      <div
        className={`section-heading reveal ${align === "center" ? "section-heading-center" : ""}`}
      >
        <p className="section-eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
    </Localized>
  );
}

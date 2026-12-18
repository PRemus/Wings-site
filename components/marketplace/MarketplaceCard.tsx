import Link from "next/link";
import { ArrowUpRight, Globe2, MapPin } from "lucide-react";
import { coachAccent, coachAsset, displayCoachPrice, type CoachLocale } from "@/lib/coach-website";
import { coachLabels, localizedCoachCode } from "@/lib/coach-website-copy";
import { marketLabels } from "@/lib/coach-marketplace-copy";
import type { MarketCard } from "@/lib/coach-marketplace";
import styles from "./marketplace.module.css";

function url(asset: string | undefined, variant: "cover" | "portrait") {
  return asset && coachAsset.test(asset) ? "/coaches/media/" + asset + "?size=" + variant : null;
}

export default function MarketplaceCard({ card, locale }: { card: MarketCard; locale: CoachLocale }) {
  const t = marketLabels(locale);
  const coach = coachLabels(locale);
  const cover = url(card.cover, "cover");
  const profile = url(card.photo, "portrait");
  const location = [card.city, card.country && localizedCoachCode(locale, "region", card.country)].filter(Boolean).join(", ");
  const languages = card.languages.map((code) => localizedCoachCode(locale, "language", code)).join(", ");
  const formats = card.modes.map(coach).join(" · ");
  const prices = (card.price ? [card.price] : card.priceOptions ?? []).flatMap((entry) => {
    const label = displayCoachPrice({ name: "", services: [], priceAmount: entry.amount, currency: entry.currency }, locale);
    return label ? [{ ...entry, label }] : [];
  });
  const initials = card.name.trim().split(/\s+/).slice(0,2).map((word) => [...word][0]).join("").toLocaleUpperCase(locale);
  return <article className={styles.card} data-coach-card={card.slug}>
    <Link className={styles.cardLink} prefetch={false} href={"/coach/" + card.slug + "?from=marketplace"} aria-label={t("profile") + " · " + card.name}>
      <div className={styles.cardMedia} style={{ "--card-accent": coachAccent(card.color).color } as React.CSSProperties}>
        {/* Directory images are transformed by the revocable server endpoint. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {cover && <img className={styles.cardCover} src={cover} alt="" loading="lazy" decoding="async" width={704} height={360} />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {profile ? <img className={styles.cardPortrait} src={profile} alt="" loading="lazy" decoding="async" width={160} height={160} /> :
          <span className={styles.initials} aria-hidden="true">{initials}</span>}
      </div>
      <div className={styles.cardBody}>
        <div>
          <h3>{card.name}</h3>
          <p className={styles.headline}>{card.headline}</p>
        </div>
        {card.summary && <p className={styles.summary}>{card.summary}</p>}
        <ul className={styles.tags}>
          {card.specializations.slice(0,3).map((id) => <li key={id}>{card.specializationLabels[id] ?? id.replaceAll("_", " ")}</li>)}
        </ul>
        <div className={styles.facts}>
          {formats && <p>{formats}</p>}
          {location && <p><MapPin size={15} aria-hidden="true" /> {location}</p>}
          {languages && <p><Globe2 size={15} aria-hidden="true" /> {languages}</p>}
          {card.experience !== undefined && <p>{card.experience} {t(card.experience === 1 ? "oneYear" : "years")}</p>}
        </div>
        {card.availability && <p className={styles.availability} data-open={card.availability === "open"}>{coach(card.availability)}</p>}
        <div className={styles.cardFooter}>
          <div className={styles.cardPrices}>{prices.length ? prices.map((price) => <div key={price.currency + price.period}>
            {t("from")} <strong>{price.label}</strong><small>{coach(price.period)}</small>
          </div>) : card.contactPricing ? t("contactPrice") : card.multiplePrices ? t("differentPrices") : ""}</div>
          <span className={styles.profileLink}>{t("profile")} <ArrowUpRight size={17} aria-hidden="true" /></span>
        </div>
      </div>
    </Link>
  </article>;
}

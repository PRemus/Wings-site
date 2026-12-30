"use client";

import { ArrowDownToLine, ChartNoAxesCombined, ScanLine, Sparkles } from "lucide-react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { copy } from "./copy";
import { extras } from "./extras";
import s from "./pegasus.module.css";

// Mobile storefront in Romania. This personal plan is separate from Stripe trainer plans.
const athleteMonthlyRon = 29.90;

export default function AthletePlan() {
  const { locale } = useLocale();
  const t = extras[locale];
  const price = athleteMonthlyRon.toLocaleString(locale, { minimumFractionDigits: 2 });
  return (
    <article id="athlete" aria-labelledby="athlete-title" className={s.athlete}>
      <div>
        <p className={s.kicker}>{t.personal}</p>
        <h2 id="athlete-title">Wings <span>Athlete</span></h2>
        <p>{t.intro}</p>
        <p className={s.access}>{t.access}</p>
      </div>
      <ul>
        <li><Sparkles />{t.plans}</li>
        <li><ScanLine />{t.meals}</li>
        <li><ChartNoAxesCombined />{t.history}</li>
      </ul>
      <div className={s.cost}>
        <p><strong>{price}</strong> {locale === "ro" ? "lei" : "RON"} / {t.month}</p>
        <span>≈ 6 € / {t.month}</span>
        <a className={s.primary} href="#download"><ArrowDownToLine size={18}/>{copy[locale].download}</a>
        <small>{t.location}</small>
      </div>
    </article>
  );
}

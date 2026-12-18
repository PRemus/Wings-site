import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StructuredData from "@/components/seo/StructuredData";
import MarketplaceCard from "@/components/marketplace/MarketplaceCard";
import CoachAnalytics from "@/components/coach/CoachAnalytics";
import { MarketplaceFilters, MarketplaceLanguage, MarketplaceRestore, MarketplaceSearch, MarketplaceSort } from "@/components/marketplace/MarketplaceControls";
import { canonicalUrl, NOINDEX } from "@/lib/seo";
import { coachLabels, localizedCoachCode } from "@/lib/coach-website-copy";
import type { CoachLocale } from "@/lib/coach-website";
import { marketplaceFilterCount, marketplaceHref, multiFilters, parseMarketParams, type MarketFacets, type MarketFilters, type MarketResult } from "@/lib/coach-marketplace";
import { encodeMarketCursor, getMarketFacets, getMarketResults, marketplaceAvailable, marketplaceWebEnabled } from "@/lib/coach-marketplace-server";
import { marketLabels } from "@/lib/coach-marketplace-copy";
import styles from "@/components/marketplace/marketplace.module.css";

export const dynamic = "force-dynamic";
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
const goals = ["fat_loss", "muscle_growth", "strength_training", "general_fitness", "competition_preparation"];

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  if (!marketplaceWebEnabled()) return { title: "Find a Coach | Wings", robots: NOINDEX };
  const { locale } = parseMarketParams(params);
  const copy = marketLabels(locale);
  const url = canonicalUrl("/coaches");
  const filtered = Object.keys(params).length > 0;
  const title = locale === "en" ? "Find a Personal Trainer or Online Fitness Coach | Wings" : copy("title").replace(/\.$/, "") + " | Wings";
  const description = copy("intro");
  return {
    title: { absolute: title }, description, alternates: { canonical: url },
    robots: { index: !filtered && await marketplaceAvailable().catch(() => false), follow: true },
    openGraph: { type: "website", siteName: "Wings", title, description, url, images: [{ url: canonicalUrl("/og-image.png"), alt: "Wings" }] },
    twitter: { card: "summary_large_image", title, description, images: [canonicalUrl("/og-image.png")] },
  };
}

function filterChips(filters: MarketFilters, locale: CoachLocale, facets: MarketFacets) {
  const coach = coachLabels(locale), t = marketLabels(locale);
  const chips: { key: string; label: string; filters: MarketFilters }[] = [];
  for (const field of multiFilters) {
    for (const value of filters[field] ?? []) {
      const copy = field === "spec" ? facets.specializations.find((item) => item.id === value)?.label ?? value.replaceAll("_"," ") :
        field === "language" ? localizedCoachCode(locale, "language", value) : coach(value);
      chips.push({ key: field + value, label: copy, filters: { ...filters, [field]: filters[field]?.filter((id) => id !== value) } });
    }
  }
  if (filters.q) chips.push({ key: "q", label: filters.q, filters: { ...filters, q: undefined } });
  if (filters.country) chips.push({ key: "country", label: localizedCoachCode(locale, "region", filters.country),
    filters: { ...filters, country: undefined, city: undefined } });
  if (filters.city) chips.push({ key: "city", label: filters.city, filters: { ...filters, city: undefined } });
  if (filters.gender) {
    const gender = filters.gender as "man" | "woman" | "non_binary" | "self_described" | "prefer_not_to_say";
    chips.push({ key: "gender", label: t(gender), filters: { ...filters, gender: undefined } });
  }
  if (filters.experience) chips.push({ key: "exp", label: filters.experience + " " + t("minYears"), filters: { ...filters, experience: undefined } });
  if (filters.availability) chips.push({ key: "avail", label: t("accepting"), filters: { ...filters, availability: undefined } });
  if (filters.pricing) chips.push({ key: "contact", label: t("contactPrice"), filters: { ...filters, pricing: undefined } });
  if (filters.currency && filters.period) {
    const amount = new Intl.NumberFormat(locale, { style: "currency", currency: filters.currency });
    const range = filters.min !== undefined || filters.max !== undefined ?
      [filters.min === undefined ? undefined : amount.format(filters.min / 100), filters.max === undefined ? undefined : amount.format(filters.max / 100)].filter(Boolean).join("–") : filters.currency;
    chips.push({ key: "price", label: range + " · " + coach(filters.period), filters: { ...filters, currency: undefined, period: undefined,
      min: undefined, max: undefined, sort: filters.sort?.startsWith("price-") ? undefined : filters.sort } });
  }
  return chips;
}

export default async function MarketplacePage({ searchParams }: Props) {
  const params = await searchParams;
  const { filters, locale, after, budgetError } = parseMarketParams(params);
  const t = marketLabels(locale);
  let result: MarketResult | null = null;
  let facets: MarketFacets | null = null;
  try {
    [result, facets] = await Promise.all([getMarketResults(filters, after), getMarketFacets(filters.country, locale)]);
  } catch {
    // Keep the query in the address bar so it can be retried after a transient error.
  }
  const enabled = Boolean(result?.enabled && facets?.enabled);
  const active = marketplaceFilterCount(filters);
  const currentUrl = marketplaceHref(filters, after);
  const chips = facets ? filterChips(filters, locale, facets) : [];
  const clear = marketplaceHref({ lang: filters.lang });
  return <div className={"marketing-site " + styles.site} lang={locale}>
    <Navbar showMarketplace />
    <MarketplaceRestore />
    {enabled && result!.coaches.length > 0 && Object.keys(params).length === 0 && <StructuredData data={{
      "@context": "https://schema.org", "@type": "ItemList", name: t("title"), url: canonicalUrl("/coaches"),
      itemListElement: result!.coaches.map((coach, index) => ({ "@type": "ListItem", position: index + 1,
        url: canonicalUrl("/coach/" + coach.slug), name: coach.name })),
    }} />}
    <main id="main-content" tabIndex={-1} data-coach-directory>
      {enabled && <CoachAnalytics key={currentUrl} marketplace />}
      <section className={styles.hero}>
        <div className={styles.wrap}>
          <div className={styles.heroInner}>
            <h1>{t("title")}</h1>
            <p>{t("intro")}</p>
            <MarketplaceSearch key={currentUrl} filters={filters} locale={locale} />
            {facets && <div className={styles.shortcuts} aria-label={t("goals")}>
              {goals.flatMap((id) => {
                const option = facets!.specializations.find((specialization) => specialization.id === id);
                if (!option) return [];
                const selected = filters.spec?.includes(id);
                const next = selected ? filters.spec?.filter((code) => code !== id) : [...(filters.spec ?? []), id];
                return <Link key={id} prefetch={false} href={marketplaceHref({ ...filters, spec: next })} data-selected={Boolean(selected)}>{option.label}</Link>;
              })}
            </div>}
          </div>
        </div>
      </section>

      <div className={styles.wrap}>
        {enabled && result && facets ? <div className={styles.resultsLayout}>
          <MarketplaceFilters filters={filters} locale={locale} facets={facets} />
          <section className={styles.results} aria-labelledby="marketplace-results-title">
            <div className={styles.resultsHeader}>
              <div>
                <h2 id="marketplace-results-title" aria-live="polite">{result.total.toLocaleString(locale)} {result.total === 1 ? t("oneResult") : t("results")}</h2>
                {(!filters.sort || filters.sort === "recommended") && <p className={styles.muted}>{t("ranking")}</p>}
              </div>
              <MarketplaceSort filters={filters} locale={locale} />
            </div>
            {budgetError && <p className={styles.notice} role="status">{t("budgetError")}</p>}
            {chips.length > 0 && <ul className={styles.activeFilters} aria-label={t("active")}>
              {chips.map((chip) => <li key={chip.key}><Link prefetch={false} href={marketplaceHref(chip.filters)}
                aria-label={t("remove") + " · " + chip.label}>{chip.label} <span aria-hidden="true">×</span></Link></li>)}
              <li><Link prefetch={false} className={styles.clear} href={clear}>{t("clear")}</Link></li>
            </ul>}
            {result.coaches.length > 0 ? <div className={styles.cards}>{result.coaches.map((card) =>
              <MarketplaceCard key={card.slug} card={card} locale={locale} />)}</div> :
              <div className={styles.empty}>
                <h3>{t(filters.q || active || after ? "empty" : "emptyDirectory")}</h3>
                <p>{t(filters.q || active || after ? "emptyBody" : "emptyDirectoryBody")}</p>
                {Boolean(filters.q || active || after) && <div className={styles.emptyActions}>
                  <Link prefetch={false} className={styles.secondary} href={clear}>{t("clear")}</Link>
                  <Link prefetch={false} className={styles.primary} href={marketplaceHref({ mode: ["online"], lang: filters.lang })}>{t("onlineExplore")}</Link>
                </div>}
              </div>}
            {(after || result.nextCursor) && <nav className={styles.pagination} aria-label={t("results")}>
              {after && <Link prefetch={false} className={styles.secondary} href={marketplaceHref(filters)}><ChevronLeft size={17} aria-hidden="true" /> {t("first")}</Link>}
              {result.nextCursor && <Link prefetch={false} className={styles.primary} href={marketplaceHref(filters, encodeMarketCursor(result.nextCursor))}>
                {t("next")} <ArrowRight size={18} aria-hidden="true" />
              </Link>}
            </nav>}
          </section>
        </div> : <section className={styles.empty} aria-labelledby="marketplace-results-title">
          <h2 id="marketplace-results-title">{t("error")}</h2>
          <form action="/coaches">
            {[...new URLSearchParams(currentUrl.split("?")[1])].map(([name,value],index) => <input key={index} type="hidden" name={name} value={value} />)}
            <button className={styles.primary}>{t("retry")}</button>
          </form>
        </section>}
        <div className={styles.join}>
          <div><h2>{t("joinTitle")}</h2><p>{t("joinBody")}</p></div>
          <Link className={styles.secondary} href="/pricing">{t("join")} <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className={styles.language}><MarketplaceLanguage filters={filters} locale={locale} /></div>
      </div>
    </main>
    <Footer />
  </div>;
}

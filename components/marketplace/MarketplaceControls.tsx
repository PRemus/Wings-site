"use client";

import { useEffect, useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { coachLabels, localizedCoachCode } from "@/lib/coach-website-copy";
import type { CoachLocale } from "@/lib/coach-website";
import { marketLabels } from "@/lib/coach-marketplace-copy";
import {
  marketCurrencies, marketExperiences, marketGenders, marketLocales, marketModes, marketPeriods, marketServices,
  marketplaceFilterCount, marketplaceHref, type MarketFacets, type MarketFilters, type MarketSort,
} from "@/lib/coach-marketplace";
import styles from "./marketplace.module.css";

const sortOrder: [MarketSort, "recommended" | "experienced" | "recent" | "low" | "high" | "name"][] = [
  ["recommended", "recommended"], ["experience", "experienced"], ["recent", "recent"],
  ["price-low", "low"], ["price-high", "high"], ["name", "name"],
];

function params(filters: MarketFilters) {
  return new URLSearchParams(marketplaceHref(filters).split("?")[1] ?? "");
}

function HiddenFields({ filters }: { filters: MarketFilters }) {
  return [...params(filters)].map(([name, value], index) => <input key={index} type="hidden" name={name} value={value} />);
}

function submitUrl(form: HTMLFormElement) {
  const query = new URLSearchParams();
  for (const [key, value] of new FormData(form)) if (typeof value === "string" && value.trim()) query.append(key, value.trim());
  return "/coaches" + (query.size ? "?" + query.toString() : "");
}

export function MarketplaceRestore() {
  const router = useRouter();
  useEffect(() => {
    let timer: number | undefined;
    const refresh = () => {
      if (window.location.pathname !== "/coaches") return;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => router.refresh(), 0);
    };
    const pageShow = (event: PageTransitionEvent) => { if (event.persisted) refresh(); };
    window.addEventListener("popstate", refresh);
    window.addEventListener("pageshow", pageShow);
    return () => {
      window.removeEventListener("popstate", refresh);
      window.removeEventListener("pageshow", pageShow);
      window.clearTimeout(timer);
    };
  }, [router]);
  return null;
}

export function MarketplaceSearch({ filters, locale }: { filters: MarketFilters; locale: CoachLocale }) {
  const t = marketLabels(locale);
  const router = useRouter();
  const [pending, navigate] = useTransition();
  return <form action="/coaches" className={styles.search} onSubmit={(event) => {
    event.preventDefault();
    const url = submitUrl(event.currentTarget);
    navigate(() => router.push(url));
  }}>
    <HiddenFields filters={{ ...filters, q: undefined }} />
    <Search size={22} aria-hidden="true" />
    <input type="search" name="q" aria-label={t("searchLabel")} placeholder={t("searchPlaceholder")} defaultValue={filters.q} maxLength={96} />
    <button className={styles.primary} type="submit" disabled={pending}>{pending ? t("loading") : t("search")}</button>
  </form>;
}

export function MarketplaceSort({ filters, locale }: { filters: MarketFilters; locale: CoachLocale }) {
  const t = marketLabels(locale);
  const router = useRouter();
  const [pending, navigate] = useTransition();
  return <label className={styles.sort}>
    <span>{t("sort")}</span>
    <select value={filters.sort ?? "recommended"} disabled={pending} onChange={(event) => {
      const sort = event.target.value as MarketSort;
      navigate(() => router.push(marketplaceHref({ ...filters, sort: sort === "recommended" ? undefined : sort }), { scroll: false }));
    }}>
      {sortOrder.map(([id, label]) => <option key={id} value={id} disabled={id.startsWith("price-") && !filters.currency}>{t(label)}</option>)}
    </select>
  </label>;
}

export function MarketplaceLanguage({ filters, locale }: { filters: MarketFilters; locale: CoachLocale }) {
  const t = marketLabels(locale);
  const router = useRouter();
  return <label className={styles.sort}>
    <span>{t("locale")}</span>
    <select value={locale} onChange={(event) => {
      const code = event.target.value as CoachLocale;
      router.push(marketplaceHref({ ...filters, lang: code === "en" ? undefined : code }));
    }}>
      {marketLocales.map((code) => <option key={code} value={code}>{localizedCoachCode(code, "language", code)}</option>)}
    </select>
  </label>;
}

function FilterGroup({ label, children, open = false }: { label: string; children: ReactNode; open?: boolean }) {
  return <details className={styles.group} open={open}>
    <summary>{label}</summary>
    <div className={styles.fields} role="group" aria-label={label}>{children}</div>
  </details>;
}

function Checkboxes({ name, values, selected }: {
  name: string; values: { id: string; label: string }[]; selected?: string[];
}) {
  return <div className={styles.checks}>{values.map(({ id, label }) => <label key={id}>
    <input type="checkbox" name={name} value={id} defaultChecked={selected?.includes(id)} /> <span>{label}</span>
  </label>)}</div>;
}

function FilterForm({ filters, locale, facets, onApplied }: {
  filters: MarketFilters; locale: CoachLocale; facets: MarketFacets; onApplied?: () => void;
}) {
  const t = marketLabels(locale), coach = coachLabels(locale);
  const router = useRouter();
  const [pending, navigate] = useTransition();
  const [country, setCountry] = useState(filters.country ?? "");
  const [city, setCity] = useState(filters.city ?? "");
  const [cities, setCities] = useState(facets.cities);
  const [cityStatus, setCityStatus] = useState<"ready" | "loading" | "error">("ready");
  const sequence = useRef(0);
  const cityRequest = useRef<AbortController | null>(null);
  useEffect(() => () => cityRequest.current?.abort(), []);
  const [currency, setCurrency] = useState(filters.currency ?? "");
  const [period, setPeriod] = useState(filters.period ?? "");
  const [contact, setContact] = useState(filters.pricing === "contact");
  const sortedCountries = [...new Set([...facets.countries, ...(country ? [country] : [])])]
    .map((id) => ({ id, label: localizedCoachCode(locale, "region", id) })).sort((a,b) => a.label.localeCompare(b.label, locale));

  async function chooseCountry(next: string) {
    const request = ++sequence.current;
    cityRequest.current?.abort();
    setCountry(next);
    setCity("");
    setCities([]);
    if (!next) { setCityStatus("ready"); return; }
    const controller = new AbortController();
    cityRequest.current = controller;
    setCityStatus("loading");
    try {
      const response = await fetch("/coaches/facets?country=" + encodeURIComponent(next) + "&lang=" + locale,
        { cache: "no-store", signal: controller.signal });
      if (!response.ok) throw new Error();
      const data = await response.json() as { cities: string[] };
      if (request === sequence.current) {
        setCities(data.cities);
        setCityStatus("ready");
      }
    } catch {
      if (!controller.signal.aborted && request === sequence.current) setCityStatus("error");
    }
  }

  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = submitUrl(event.currentTarget);
    onApplied?.();
    navigate(() => router.push(url));
  }

  const sort = filters.sort?.startsWith("price-") && (!currency || !period || contact) ? undefined : filters.sort;
  const priceReady = Boolean(currency && period && !contact);
  return <form action="/coaches" onSubmit={apply} aria-busy={pending} className={styles.filterForm}>
    <HiddenFields filters={{ q: filters.q, lang: filters.lang, sort }} />
    <div className={styles.filterGroups}>
    <FilterGroup label={t("goals")} open>
      <Checkboxes name="spec" values={[...facets.specializations, ...(filters.spec ?? []).filter((id) =>
        !facets.specializations.some((item) => item.id === id)).map((id) => ({ id, label: id.replaceAll("_", " ") }))]} selected={filters.spec} />
    </FilterGroup>
    <FilterGroup label={t("formats")} open>
      <Checkboxes name="mode" values={marketModes.map((id) => ({ id, label: coach(id) }))} selected={filters.mode} />
    </FilterGroup>
    <FilterGroup label={t("location")} open={Boolean(filters.country)}>
      <label>{t("country")}
        <select name="country" value={country} onChange={(event) => { void chooseCountry(event.target.value); }}>
          <option value="">{t("allCountries")}</option>
          {sortedCountries.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </select>
      </label>
      <label>{t("city")}
        <select name="city" value={city} disabled={!country || cityStatus !== "ready"} onChange={(event) => setCity(event.target.value)}>
          <option value="">{cityStatus === "loading" ? t("loading") : t("allCities")}</option>
          {[...new Set([...cities, ...(city ? [city] : [])])].map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </label>
      {cityStatus === "error" && <button type="button" className={styles.linkButton} onClick={() => { void chooseCountry(country); }}>{t("retry")}</button>}
    </FilterGroup>
    <FilterGroup label={t("languages")} open={Boolean(filters.language?.length)}>
      <Checkboxes name="language" values={[...new Set([...facets.languages, ...(filters.language ?? [])])].map((id) =>
        ({ id, label: localizedCoachCode(locale, "language", id) })).sort((a,b) => a.label.localeCompare(b.label, locale))} selected={filters.language} />
    </FilterGroup>
    <FilterGroup label={t("budget")} open={Boolean(filters.currency || filters.pricing)}>
      <label className={styles.checkbox}>
        <input type="checkbox" name="pricing" value="contact" checked={contact} onChange={(e) => setContact(e.target.checked)} /> {t("contactPrice")}
      </label>
      <label>{t("currency")}<select name="currency" value={currency} disabled={contact} onChange={(e) => setCurrency(e.target.value)}>
        <option value="">{t("choose")}</option>
        {marketCurrencies.map((id) => <option key={id}>{id}</option>)}
      </select></label>
      <label>{t("period")}<select name="period" value={period} disabled={contact} onChange={(e) => setPeriod(e.target.value)}>
        <option value="">{t("choose")}</option>
        {marketPeriods.map((id) => <option key={id} value={id}>{coach(id)}</option>)}
      </select></label>
      <div className={styles.priceFields}>
        <label>{t("minimum")}<input name="min" inputMode="decimal" pattern="[0-9]{1,8}([.,][0-9]{1,2})?" maxLength={11}
          defaultValue={filters.min === undefined ? undefined : (filters.min / 100).toFixed(2)} disabled={!priceReady} /></label>
        <label>{t("maximum")}<input name="max" inputMode="decimal" pattern="[0-9]{1,8}([.,][0-9]{1,2})?" maxLength={11}
          defaultValue={filters.max === undefined ? undefined : (filters.max / 100).toFixed(2)} disabled={!priceReady} /></label>
      </div>
      <p className={styles.muted}>{t("budgetHelp")}</p>
    </FilterGroup>
    <FilterGroup label={t("experience")} open={Boolean(filters.experience)}>
      <label>{t("experience")}<select name="experience" defaultValue={filters.experience ?? ""}>
        <option value="">{t("any")}</option>
        {marketExperiences.map((id) => <option key={id} value={id}>{id} {t("minYears")}</option>)}
      </select></label>
    </FilterGroup>
    <FilterGroup label={t("gender")} open={Boolean(filters.gender)}>
      <label>{t("gender")}<select name="gender" defaultValue={filters.gender ?? ""}>
        <option value="">{t("any")}</option>
        {marketGenders.map((id) => <option key={id} value={id}>{t(id)}</option>)}
      </select></label>
    </FilterGroup>
    <FilterGroup label={t("services")} open={Boolean(filters.service?.length)}>
      <Checkboxes name="service" values={marketServices.map((id) => ({ id, label: coach(id) }))} selected={filters.service} />
    </FilterGroup>
    <FilterGroup label={t("availability")} open={Boolean(filters.availability)}>
      <label className={styles.checkbox}><input type="checkbox" name="availability" value="open" defaultChecked={filters.availability === "open"} /> {t("accepting")}</label>
    </FilterGroup>
    </div>
    <div className={styles.filterActions}>
      <button type="submit" className={styles.primary} disabled={pending}>{pending ? t("loading") : t("apply")}</button>
      <Link prefetch={false} className={styles.secondary} href={marketplaceHref({ q: filters.q, lang: filters.lang })} onClick={onApplied}>{t("clear")}</Link>
    </div>
  </form>;
}

export function MarketplaceFilters({ filters, locale, facets }: { filters: MarketFilters; locale: CoachLocale; facets: MarketFacets }) {
  const t = marketLabels(locale);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 801px)");
    const closeOnDesktop = () => { if (desktop.matches) dialog.current?.close(); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);
  const key = marketplaceHref(filters);
  const count = marketplaceFilterCount(filters);
  return <>
    <aside className={styles.sidebar} aria-label={t("filters")}>
      <h2>{t("filters")}{count > 0 ? " (" + count + ")" : ""}</h2>
      <FilterForm key={key} filters={filters} locale={locale} facets={facets} />
    </aside>
    <div className={styles.mobileFilters}>
      <button type="button" className={styles.secondary} onClick={() => dialog.current?.showModal()}>
        <SlidersHorizontal size={18} aria-hidden="true" /> {t("filters")}{count > 0 ? " (" + count + ")" : ""}
      </button>
      <dialog ref={dialog} className={styles.drawer} aria-labelledby="marketplace-drawer-title" onClick={(event) => {
        if (event.currentTarget === event.target) dialog.current?.close();
      }}>
        <div className={styles.drawerBody}>
          <div className={styles.drawerHeader}>
            <h2 id="marketplace-drawer-title">{t("filters")}</h2>
            <button type="button" className={styles.iconButton} aria-label={t("close")} onClick={() => dialog.current?.close()}>
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <FilterForm key={key} filters={filters} locale={locale} facets={facets} onApplied={() => dialog.current?.close()} />
        </div>
      </dialog>
    </div>
  </>;
}

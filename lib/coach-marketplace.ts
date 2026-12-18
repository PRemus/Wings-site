import type { CoachLocale } from "./coach-website";

export const marketLocales = ["en", "ro", "it", "de", "fr", "es"] as const;
export const marketModes = ["online", "in_person", "hybrid"] as const;
export const marketServices = ["workout_plans", "nutrition_plans", "weekly_checkins", "progress_monitoring", "direct_communication",
  "technique_feedback", "competition_preparation", "in_person_training", "online_coaching"] as const;
export const marketGenders = ["man", "woman", "non_binary", "self_described", "prefer_not_to_say"] as const;
export const marketPeriods = ["session", "week", "month", "quarter", "year", "one_time", "credits"] as const;
export const marketCurrencies = ["RON", "EUR", "USD", "GBP", "CHF", "MDL", "CAD", "AUD"] as const;
export const marketSorts = ["recommended", "experience", "recent", "price-low", "price-high", "name"] as const;
export const marketExperiences = [1, 3, 5, 10] as const;
export const multiFilters = ["spec", "mode", "language", "service"] as const;

export type MarketSort = typeof marketSorts[number];
export type MarketFilters = {
  q?: string; spec?: string[]; mode?: string[]; language?: string[]; service?: string[];
  country?: string; city?: string; experience?: number; gender?: string; availability?: "open";
  currency?: string; period?: string; min?: number; max?: number; pricing?: "contact";
  sort?: MarketSort; lang?: CoachLocale;
};
export type MarketCursor = { k: string; n: string; s: string; key: string };
export type MarketPrice = { amount: number; currency: string; period: string };
export type MarketCard = {
  slug: string; name: string; headline: string; summary?: string; photo?: string; cover?: string; color?: string;
  specializations: string[]; specializationLabels: Record<string, string>; modes: string[];
  country?: string; city?: string; languages: string[]; experience?: number; availability?: string;
  price?: MarketPrice; priceOptions?: MarketPrice[]; contactPricing?: boolean; multiplePrices?: boolean;
};
export type MarketFacets = { enabled: boolean; countries: string[]; cities: string[]; languages: string[]; specializations: { id: string; label: string }[] };
export type MarketResult = { enabled: boolean; coaches: MarketCard[]; total: number; nextCursor: MarketCursor | null };
type Params = Record<string, string | string[] | undefined>;

const getAll = (params: Params, key: string): string[] => {
  const item = params[key];
  return item === undefined ? [] : Array.isArray(item) ? item : [item];
};
const get = (params: Params, key: string) => (getAll(params, key)[0] ?? "").trim();
const choice = <T extends string>(choices: readonly T[], value: string): T | undefined =>
  choices.includes(value as T) ? value as T : undefined;
const codes = (params: Params, key: string, isValid: (value: string) => boolean, limit: number) =>
  [...new Set(getAll(params, key).filter(isValid))].sort().slice(0, limit);
export const marketCode = /^[a-z][a-z0-9_]{1,47}$/;
const marketLanguage = /^[a-z]{2,3}$/;
const marketCountry = /^[A-Z]{2}$/;
const cursorEncoding = /^[a-zA-Z0-9_-]{20,900}$/;

function price(value: string) {
  if (!/^\d{1,8}(?:[.,]\d{1,2})?$/.test(value)) return undefined;
  const [whole, fractional = ""] = value.replace(",", ".").split(".");
  return Number(whole) * 100 + Number(fractional.padEnd(2, "0"));
}

export function parseMarketParams(params: Params) {
  const f: MarketFilters = {};
  const query = get(params, "q");
  if (query) f.q = [...query].slice(0, 96).join("").split(/\s+/).slice(0, 8).join(" ");
  const spec = codes(params, "spec", (v) => marketCode.test(v), 15);
  const mode = codes(params, "mode", (v) => !!choice(marketModes, v), 3);
  const language = codes(params, "language", (v) => marketLanguage.test(v), 12);
  const service = codes(params, "service", (v) => !!choice(marketServices, v), 9);
  if (spec.length) f.spec = spec;
  if (mode.length) f.mode = mode;
  if (language.length) f.language = language;
  if (service.length) f.service = service;
  const country = get(params, "country").toUpperCase();
  if (marketCountry.test(country)) f.country = country;
  const city = get(params, "city");
  if (f.country && city) f.city = [...city].slice(0, 100).join("");
  const experience = Number(get(params, "experience"));
  if (marketExperiences.some((entry) => entry === experience)) f.experience = experience;
  const gender = choice(marketGenders, get(params, "gender"));
  if (gender) f.gender = gender;
  if (get(params, "availability") === "open") f.availability = "open";
  const locale = choice(marketLocales, get(params, "lang")) ?? "en";
  if (locale !== "en") f.lang = locale;
  const sort = choice(marketSorts, get(params, "sort"));
  const rawCurrency = get(params, "currency");
  const rawPeriod = get(params, "period");
  const currency = choice(marketCurrencies, rawCurrency);
  const period = choice(marketPeriods, rawPeriod);
  const rawMin = get(params, "min");
  const rawMax = get(params, "max");
  const min = price(rawMin);
  const max = price(rawMax);
  const contact = get(params, "pricing") === "contact";
  let budgetError = false;
  if (contact) f.pricing = "contact";
  else if (currency && period) {
    f.currency = currency;
    f.period = period;
    budgetError = Boolean((rawMin && min === undefined) || (rawMax && max === undefined) || (min !== undefined && max !== undefined && min > max));
    if (!budgetError && min !== undefined) f.min = min;
    if (!budgetError && max !== undefined) f.max = max;
  } else budgetError = Boolean(rawCurrency || rawPeriod || rawMin || rawMax || sort?.startsWith("price-"));
  if (sort && sort !== "recommended" && (!sort.startsWith("price-") || (f.currency && f.period))) f.sort = sort;
  const rawCursor = get(params, "after");
  return { filters: f, locale, budgetError, after: !budgetError && cursorEncoding.test(rawCursor) ? rawCursor : undefined };
}

export function marketplaceHref(filters: MarketFilters = {}, after?: string) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (Array.isArray(value)) for (const entry of [...new Set(value)].sort()) query.append(key, entry);
    else if (value !== undefined && value !== "") {
      query.set(key, key === "min" || key === "max" ? (Number(value) / 100).toFixed(2) : String(value));
    }
  }
  if (after) query.set("after", after);
  return "/coaches" + (query.size ? "?" + query.toString() : "");
}

export function marketplaceFilterCount(filters: MarketFilters) {
  return multiFilters.reduce((n, key) => n + (filters[key]?.length ?? 0), 0)
    + [filters.country, filters.city, filters.experience, filters.gender, filters.availability, filters.currency || filters.pricing].filter(Boolean).length;
}

import "server-only";
import { cache } from "react";
import { coachWebEnabled, rpc } from "./coach-website-server";
import type { CoachLocale } from "./coach-website";
import type { MarketCursor, MarketFacets, MarketFilters, MarketResult } from "./coach-marketplace";

export function marketplaceWebEnabled() {
  return coachWebEnabled() && process.env.COACH_MARKETPLACE_ENABLED === "true";
}

export const marketplaceAvailable = cache(async () => marketplaceWebEnabled() && rpc<boolean>("get_coach_marketplace_enabled", {}));

export function getMarketFacets(country: string | undefined, locale: CoachLocale) {
  return rpc<MarketFacets>("get_coach_marketplace_facets", { p_country: country ?? null, p_locale: locale });
}

function decodeCursor(value: string | undefined) {
  if (!value) return null;
  try {
    const item = JSON.parse(Buffer.from(value, "base64url").toString("utf8"));
    if (typeof item?.k !== "string" || typeof item.n !== "string" || typeof item.s !== "string" || typeof item.key !== "string") return null;
    return { k: item.k, n: item.n, s: item.s, key: item.key } as MarketCursor;
  } catch {
    return null;
  }
}

export async function getMarketResults(filters: MarketFilters, cursor?: string) {
  const args = { p_filter: filters, p_cursor: decodeCursor(cursor), p_limit: 12 };
  try {
    return await rpc<MarketResult>("search_coach_marketplace", args);
  } catch (error) {
    if (!(error instanceof Error) || !error.message.includes("coach_marketplace_invalid_cursor") || !args.p_cursor) throw error;
    return rpc<MarketResult>("search_coach_marketplace", { ...args, p_cursor: null });
  }
}

export function encodeMarketCursor(cursor: MarketCursor) {
  return Buffer.from(JSON.stringify(cursor), "utf8").toString("base64url");
}

export function marketAssetAvailable(asset: string) {
  return rpc<boolean>("is_coach_marketplace_asset", { p_asset: asset });
}

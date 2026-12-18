import "server-only";
import { cache } from "react";
import { coachAsset, coachSlug, noStore, previewToken, type CoachPageData, type CoachSite } from "./coach-website";

export function coachWebEnabled() {
  return process.env.COACH_WEBSITES_ENABLED === "true";
}
function config() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/rest\/v1\/?$/, "").replace(/\/+$/, "");
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Coach website Supabase configuration is missing");
  return { url, headers: { apikey: key, ...(key.startsWith("eyJ") ? { Authorization: "Bearer " + key } : {}) } };
}

export async function rpc<T>(name: string, args: object): Promise<T> {
  const { url, headers } = config();
  const response = await fetch(url + "/rest/v1/rpc/" + name, {
    method: "POST", headers: { ...headers, "Content-Type": "application/json" }, body: JSON.stringify(args),
    cache: "no-store", signal: AbortSignal.timeout(6500),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => null);
    if (error?.message === "coach_marketplace_invalid_cursor") throw new Error(error.message);
    throw new Error("Coach website data is temporarily unavailable");
  }
  return response.json() as Promise<T>;
}

export const getCoachSite = cache(async (slug: string) => {
  if (!coachWebEnabled() || !coachSlug.test(slug)) return null;
  return rpc<CoachSite | { redirect: string } | null>("resolve_coach_website", { p_slug: slug });
});

export async function listCoachSitemap(limit: number) {
  const records: { slug: string; lastModified: string }[] = [];
  if (!coachWebEnabled() || limit <= 0) return records;
  let cursor = "";
  while (records.length < limit) {
    const count = Math.min(1000, limit - records.length);
    const rows = await rpc<typeof records>("list_coach_website_sitemap", { p_after: cursor, p_limit: count });
    const next = rows.at(-1)?.slug;
    if (!next || next === cursor) break;
    records.push(...rows.filter(({ slug }) => coachSlug.test(slug)));
    if (rows.length < count) break;
    cursor = next;
  }
  return records;
}

export async function exchangePreviewGrant(grant: string) {
  if (!coachWebEnabled() || !previewToken.test(grant)) return null;
  return rpc<string | null>("redeem_coach_website_preview", { p_grant: grant });
}

export async function getCoachPreview(session: string | undefined) {
  if (!coachWebEnabled() || !session || !previewToken.test(session)) return null;
  return rpc<CoachPageData | null>("read_coach_website_preview", { p_session: session });
}

export const privateCoachHeaders = {
  "Cache-Control": noStore,
  "CDN-Cache-Control": "no-store",
  "Vercel-CDN-Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
};

export async function coachMediaResponse(asset: string, session: string | undefined = undefined) {
  const empty = (status: number) => new Response(null, { status, headers: privateCoachHeaders });
  if (!coachWebEnabled() || !coachAsset.test(asset) || (session !== undefined && !previewToken.test(session))) return empty(404);
  const proxyKey = process.env.COACH_WEBSITE_MEDIA_PROXY_KEY;
  if (!proxyKey || proxyKey.length < 32) return empty(503);
  try {
    const { url, headers } = config();
    const upstream = await fetch(url + "/functions/v1/coach-website-media?asset=" + asset, {
      method: session ? "POST" : "GET", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(10000),
      headers: { ...headers, "x-wings-media-key": proxyKey, ...(session ? { "x-wings-preview-session": session } : {}) },
    });
    if (upstream.status === 404) return empty(404);
    if (!upstream.ok || upstream.headers.get("content-type") !== "image/jpeg") return empty(503);
    return new Response(upstream.body, { headers: {
      ...privateCoachHeaders, "Content-Type": "image/jpeg", "Content-Security-Policy": "sandbox",
    } });
  } catch {
    return empty(503);
  }
}

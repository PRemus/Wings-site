import { noStore } from "@/lib/coach-website";
import { marketLocales } from "@/lib/coach-marketplace";
import { getMarketFacets, marketplaceWebEnabled } from "@/lib/coach-marketplace-server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const empty = (status: number) => new Response(null, { status, headers: { "Cache-Control": noStore } });
  if (!marketplaceWebEnabled()) return empty(404);
  const query = new URL(request.url).searchParams;
  const country = query.get("country") ?? "";
  const locale = marketLocales.find((item) => item === query.get("lang")) ?? "en";
  if (!/^[A-Z]{2}$/.test(country)) return empty(400);
  try {
    const facets = await getMarketFacets(country, locale);
    if (!facets.enabled) return empty(404);
    return Response.json({ cities: facets.cities }, { headers: { "Cache-Control": noStore } });
  } catch {
    return empty(503);
  }
}

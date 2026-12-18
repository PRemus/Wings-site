import { createHmac } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { coachAnalyticsEnabled } from "@/lib/coach-analytics";
import { privateCoachHeaders } from "@/lib/coach-website-server";

const bots = /bot|crawler|spider|preview|headless|lighthouse|python-requests|curl|uptime|facebookexternalhit/i;
export const dynamic = "force-dynamic";
const reply = (data: object,status = 200) => NextResponse.json(data,{ status,headers:privateCoachHeaders });

export async function POST(request: NextRequest) {
  if (!coachAnalyticsEnabled || request.headers.get("sec-gpc") === "1" || request.headers.get("dnt") === "1" ||
    request.cookies.get("wings_internal_traffic")?.value === "1") return reply({ accepted:0 });
  let origin: URL;
  try { origin = new URL(request.headers.get("origin") ?? ""); }
  catch { return reply({ error:"origin" },403); }
  if ((process.env.NODE_ENV === "production" && origin.protocol !== "https:") ||
    (origin.host !== request.headers.get("host") && origin.origin !== request.nextUrl.origin) ||
    request.headers.get("sec-fetch-site") === "cross-site" ||
    request.headers.get("x-wings-consent") !== "1" ||
    !request.headers.get("content-type")?.startsWith("application/json")) return reply({ error:"origin" },403);
  const agent = request.headers.get("user-agent") ?? "";
  if (!agent || bots.test(agent)) return reply({ accepted:0 });
  const key = process.env.COACH_ANALYTICS_WEB_KEY;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/,"");
  const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const reader = request.body?.getReader();
  if (!reader) return reply({ error:"invalid" },400);
  if (!url || !apiKey || !key || key.length < 32) return reply({ error:"unavailable" },503);
  const decoder = new TextDecoder();
  let body = "", size = 0;
  try {
    while (true) {
      const { done,value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 14_000) {
        await reader.cancel();
        return reply({ error:"size" },413);
      }
      body += decoder.decode(value,{ stream:true });
    }
    // The hosting gateway supplies the observed address. Only a keyed digest reaches Supabase.
    const address = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    const rate = createHmac("sha256",key).update("analytics-rate:" + address.slice(0,100)).digest("hex");
    const upstream = await fetch(url + "/functions/v1/coach-analytics",{
      method:"POST",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(5000),
      headers:{ apikey:apiKey,"Content-Type":"application/json","User-Agent":agent.slice(0,300),
        "x-wings-consent":"1","x-wings-analytics-web":key,"x-wings-analytics-origin":rate },
      body:body + decoder.decode(),
    });
    if (!upstream.ok) return reply({ error:"tracking" },upstream.status);
    const result = await upstream.json();
    return reply({ accepted:typeof result.accepted === "number" ? result.accepted : 0 });
  } catch { return reply({ error:"unavailable" },503); }
}

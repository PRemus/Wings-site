import { isIP } from "node:net";
import { NextResponse, type NextRequest } from "next/server";
import { privateCoachHeaders } from "@/lib/coach-website-server";
import { INTAKE_LIMITS } from "@/lib/coach-intake-schema";

export const dynamic = "force-dynamic";
const knownErrors = ["validation_error", "rate_limited", "form_unavailable", "form_changed", "captcha_failed"];
const respond = (data: unknown, status: number) => NextResponse.json(data, { status, headers: privateCoachHeaders });

export async function POST(request: NextRequest) {
  let origin: URL;
  try { origin = new URL(request.headers.get("origin") ?? ""); }
  catch { return respond({ error: "form_unavailable" }, 403); }
  const loopback = process.env.NODE_ENV !== "production" && ["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname);
  if ((!loopback && origin.protocol !== "https:") ||
    (origin.host !== request.headers.get("host") && origin.origin !== request.nextUrl.origin) ||
    request.headers.get("sec-fetch-site") === "cross-site") return respond({ error: "form_unavailable" }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json") || !request.body) {
    return respond({ error: "validation_error" }, 400);
  }
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "");
  const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const bridge = process.env.COACH_INTAKE_BRIDGE_SECRET;
  const ip = loopback ? "127.0.0.1" : request.headers.get("x-vercel-forwarded-for")?.trim();
  if (!base || !apiKey || !bridge || bridge.length < 32 || !ip || !isIP(ip)) {
    return respond({ error: "form_unavailable" }, 503);
  }
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let text = "", size = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > INTAKE_LIMITS.bytes) { await reader.cancel(); return respond({ error: "validation_error" }, 413); }
      text += decoder.decode(value, { stream: true });
    }
    const reply = await fetch(base + "/functions/v1/submit-coach-application", {
      method: "POST", cache: "no-store", signal: AbortSignal.timeout(17_000),
      headers: { apikey: apiKey, "Content-Type": "application/json", "x-wings-intake-bridge": bridge, "x-wings-intake-ip": ip },
      body: text + decoder.decode(),
    });
    const data = await reply.json();
    if (reply.ok && data?.ok === true) return respond({ ok: true }, 200);
    if (!knownErrors.includes(data?.error)) return respond({ error: "form_unavailable" }, 503);
    return respond({ error: data.error, ...(data.error === "validation_error" && Array.isArray(data.fields) ? { fields: data.fields } : {}) },
      reply.status);
  } catch {
    return respond({ error: "form_unavailable" }, 503);
  }
}

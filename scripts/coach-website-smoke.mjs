// Local Next dev smoke test. The RPC and Edge endpoints are loopback fixtures.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:http";
import { resolve } from "node:path";
import { setTimeout as pause } from "node:timers/promises";

const webPort = Number(process.env.WINGS_COACH_DEV_PORT ?? 3118);
const web = "http://127.0.0.1:" + webPort;
const asset = "64c2964e-ba5e-40af-b4fb-b51f18ce6f43";
const previewAsset = "c331a6ef-d02b-4c18-8625-6cd95af4f80a";
const grant = "a".repeat(64);
const session = "b".repeat(64);
const proxyKey = "local-loopback-media-proxy-key-for-validation-only";
const name = "Alex Marin";
const live = {
  slug: "local-coach",
  indexable: true,
  publishedAt: "2026-11-29T10:00:00Z",
  payload: {
    branding: { name, headline: "Strength and fitness coach", slug: "local-coach", color: "#c3edab" },
    locale: "en", primaryContact: "email",
    about: {
      summary: "Build a stronger routine with coaching that fits your schedule and the way you like to train.",
      story: "I coach people who want a sustainable way to get stronger. Our first session starts with your goals, your schedule and what you enjoy doing.",
      approach: "We plan each month around the equipment and time you have. Weekly check-ins help us adjust as your routine changes.",
    },
    experience: { years: "8", certifications: "Strength and conditioning" },
    coaching: {
      modes: ["online", "in_person"], city: "Cluj-Napoca", country: "RO", languages: ["en", "ro"],
      clients: ["beginners", "experienced"], services: ["workout_plans", "weekly_checkins", "technique_feedback"], availability: "open",
    },
    specializations: ["strength_training", "general_fitness"],
    specializationLabels: { strength_training: "Strength training", general_fitness: "General fitness" },
    transformations: [],
    testimonials: [],
    packages: [
      { name: "Online coaching", description: "A training plan and weekly check-in.", services: ["workout_plans", "weekly_checkins"], period: "month",
        priceAmount: 6500, currency: "EUR" },
      { name: "In-person training", description: "Individual sessions focused on movement and technique.", services: ["technique_feedback"], period: "session" },
    ],
    contact: { email: "coach@example.com" },
  },
};
const proof = structuredClone(live);
proof.slug = "complete-coach";
proof.payload.branding.slug = proof.slug;
proof.payload.branding.name = "Complete test profile";
proof.payload.branding.cover = asset;
proof.payload.transformations = [
  { before: asset, after: asset, title: "Client progress after 12 weeks", results: "Completed the training cycle", duration: "12 weeks" },
];
proof.payload.testimonials = [{ name: "Client A", text: "The weekly check-ins helped me follow the plan.", photo: asset }];
proof.payload.contact.website = "javascript:alert(1)";
proof.payload.about.story = "</script><script id=fixture-injection>alert(1)</script>";
const sparse = structuredClone(live);
sparse.slug = "minimal-coach";
sparse.indexable = false;
sparse.payload = {
  ...sparse.payload, branding: { name: "Minimal test profile", slug: sparse.slug, headline: "Online coach" },
  about: { summary: "Start at your pace." }, experience: {}, packages: [], contact: {}, primaryContact: "",
};
const scopes = new Set([live.slug, proof.slug, sparse.slug]);
let consumed = false;
let previewActive = true;
let previewName = "Private revision fixture";

const jpeg = Buffer.from("/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2wBDAf//////////////////////////////////////////////////////////////////////////////////////wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAf/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIQAxAAAAF//8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABBQJ//8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAgBAwEBPwF//8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAgBAgEBPwF//8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQAGPwJ//8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPyF//9oADAMBAAIAAwAAABD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oACAEDAQE/EH//xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oACAECAQE/EH//xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oACAEBAAE/EH//2Q==", "base64");

const fixture = createServer(async (request, response) => {
  const url = new URL(request.url, "http://127.0.0.1");
  const json = (data) => response.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(data));
  if (url.pathname === "/functions/v1/coach-website-media") {
    const key = request.headers["x-wings-media-key"];
    const id = url.searchParams.get("asset");
    const allowed = key === proxyKey && (request.method === "POST"
      ? previewActive && request.headers["x-wings-preview-session"] === session && id === previewAsset
      : scopes.has(proof.slug) && id === asset);
    if (!allowed) return response.writeHead(404).end();
    return response.writeHead(200, { "Content-Type": "image/jpeg" }).end(jpeg);
  }
  if (!url.pathname.startsWith("/rest/v1/rpc/")) return response.writeHead(404).end();
  let body = "";
  for await (const chunk of request) body += chunk.toString();
  const args = JSON.parse(body || "{}");
  switch (url.pathname.split("/").at(-1)) {
    case "resolve_coach_website": {
      const slug = args.p_slug;
      if (slug === "old-address") return json(scopes.has(live.slug) ? { redirect: live.slug } : null);
      return json(scopes.has(slug) ? [live, proof, sparse].find((site) => site.slug === slug) : null);
    }
    case "list_coach_website_sitemap":
      return json([proof, live].filter(({ slug }) => scopes.has(slug) && slug > args.p_after)
        .map(({ slug, publishedAt }) => ({ slug, lastModified: publishedAt })));
    case "redeem_coach_website_preview":
      if (args.p_grant !== grant || consumed) return json(null);
      consumed = true;
      return json(session);
    case "read_coach_website_preview":
      return json(previewActive && args.p_session === session ? {
        ...live.payload, branding: { ...live.payload.branding, name: previewName, photo: previewAsset },
      } : null);
    default: return response.writeHead(404).end();
  }
});

fixture.listen(0, "127.0.0.1");
await once(fixture, "listening");
const fixtureOrigin = "http://127.0.0.1:" + fixture.address().port;
const child = spawn(process.execPath, [resolve("node_modules/next/dist/bin/next"), "dev", "--webpack", "--hostname", "127.0.0.1", "--port", String(webPort)], {
  env: { ...process.env, NEXT_PUBLIC_SUPABASE_URL: fixtureOrigin, NEXT_PUBLIC_SUPABASE_ANON_KEY: "loopback-test-public-key",
    COACH_WEBSITES_ENABLED: "true", COACH_WEBSITE_MEDIA_PROXY_KEY: proxyKey, NEXT_TELEMETRY_DISABLED: "1", NEXT_PUBLIC_GA_MEASUREMENT_ID: "" },
  stdio: ["ignore", "pipe", "pipe"], windowsHide: true,
});
let log = "";
for (const stream of [child.stdout, child.stderr]) stream.on("data", (chunk) => { log = (log + chunk.toString()).slice(-16000); });
const fetchPage = (path, init = {}) => fetch(web + path, { ...init, redirect: "manual", signal: AbortSignal.timeout(60000),
  headers: { "user-agent": "facebookexternalhit/1.1", ...init.headers } });
function noCache(response) {
  const cachePolicy = response.headers.get("cache-control") ?? "";
  if (cachePolicy.includes("no-store")) return;
  // Next dev rewrites Cache-Control for rendered pages. The route also sets explicit CDN headers.
  assert.match(cachePolicy, /no-cache, must-revalidate/);
  assert.equal(response.headers.get("cdn-cache-control"), "no-store");
}
const verifyHtml = async (path, expected = 200, options) => {
  const response = await fetchPage(path, options);
  assert.equal(response.status, expected, path);
  noCache(response);
  return response.text();
};
const check = (label) => console.log("PASS " + label);
let stopping = false;
const cleanup = () => {
  if (stopping) return;
  stopping = true;
  fixture.close();
  fixture.closeAllConnections();
  if (child.exitCode === null && !child.killed) child.kill();
};
process.once("SIGINT", cleanup);
process.once("SIGTERM", cleanup);
try {
  for (let i = 0; i < 80 && !log.includes("Ready"); i++) {
    if (child.exitCode !== null) throw new Error("Next dev exited before becoming ready");
    await pause(500);
  }
  assert.ok(log.includes("Ready"), "Next dev did not become ready");
  console.log(web + "/coach/local-coach");

  const html = await verifyHtml("/coach/local-coach");
  assert.match(html, /<title>Alex Marin \| Strength and fitness coach \| Wings<\/title>/);
  assert.match(html, /<meta property="og:title" content="Alex Marin/);
  assert.match(html, /<link rel="canonical" href="https:\/\/www.wingsapp.fit\/coach\/local-coach"/);
  assert.match(html, /"@type":"ProfilePage"/);
  assert.match(html, /Contact for pricing/);
  assert.match(html, /€65\.00/);
  assert.match(html, /href="mailto:coach@example.com"/);
  assert.doesNotMatch(html, /87192|sourceId|<section[^>]+id="results"/);
  assert.match(await verifyHtml("/coach/local-coach"), /Alex Marin/);
  check("anonymous SSR, direct navigation, refresh, crawler metadata, visible and hidden price, real CTA");

  let redirect = await fetchPage("/coach/old-address");
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.get("location"), "/coach/local-coach");
  noCache(redirect);
  assert.match(await verifyHtml("/coach/missing-coach", 404), /Coach website unavailable/);
  const basic = await verifyHtml("/coach/minimal-coach");
  assert.match(basic, /Minimal test profile/);
  assert.match(basic, /noindex, nofollow/);
  assert.doesNotMatch(basic, /<section[^>]+id="(?:offers|contact|results)"|javascript:alert/);
  check("permanent alias redirect, generic 404 and sparse/noindex layout");

  const complete = await verifyHtml("/coach/complete-coach");
  assert.match(complete, /Client progress after 12 weeks/);
  assert.match(complete, /loading="lazy"/);
  assert.match(complete, /weekly check-ins helped me follow the plan/);
  assert.match(complete, /<meta property="og:image" content="https:\/\/www.wingsapp.fit\/coach\/media\//);
  assert.doesNotMatch(complete, /<script id=fixture-injection>|href="javascript:/);
  const image = await fetchPage("/coach/media/" + asset);
  assert.equal(image.status, 200);
  assert.equal(image.headers.get("content-type"), "image/jpeg");
  noCache(image);
  assert.deepEqual(Buffer.from(await image.arrayBuffer()), jpeg);
  check("approved transformation, testimonial, OG image and escaped coach-authored content");

  await verifyHtml("/coach/preview", 404);
  assert.equal((await fetchPage("/coach/preview/media/" + previewAsset)).status, 404);
  const exchange = (origin = web) => fetchPage("/coach/preview/session", { method: "POST",
    headers: { Origin: origin, "Content-Type": "application/json" }, body: JSON.stringify({ grant }) });
  assert.equal((await exchange("https://unrelated.example")).status, 404);
  const cookieResponse = await exchange();
  assert.equal(cookieResponse.status, 204);
  noCache(cookieResponse);
  const cookie = cookieResponse.headers.get("set-cookie");
  assert.ok(cookie?.includes("HttpOnly") && cookie.includes("SameSite=strict") && cookie.includes("Path=/coach/preview"));
  assert.equal((await exchange()).status, 404);
  const cookieHeaders = { Cookie: cookie.split(";")[0] };
  const privateHtml = await verifyHtml("/coach/preview", 200, { headers: cookieHeaders });
  assert.match(privateHtml, /Private revision fixture/);
  assert.doesNotMatch(privateHtml, new RegExp(session));
  assert.equal((await fetchPage("/coach/preview/media/" + previewAsset, { headers: cookieHeaders })).status, 200);
  previewName = "Expired preview fixture";
  previewActive = false;
  await verifyHtml("/coach/preview", 404, { headers: cookieHeaders });
  assert.doesNotMatch(await verifyHtml("/coach/local-coach"), /Private revision fixture/);
  check("private preview with single exchange, scoped cookie, no-store and independent draft");

  let sitemap = await verifyHtml("/sitemap.xml");
  assert.match(sitemap, /wingsapp.fit\/coach\/local-coach/);
  assert.match(sitemap, /wingsapp.fit\/pricing/);
  assert.doesNotMatch(sitemap, /old-address|minimal-coach|preview/);
  scopes.delete(proof.slug);
  assert.equal((await fetchPage("/coach/media/" + asset)).status, 404);
  await verifyHtml("/coach/complete-coach", 404);
  scopes.delete(live.slug);
  redirect = await fetchPage("/coach/old-address");
  assert.equal(redirect.status, 404);
  sitemap = await verifyHtml("/sitemap.xml");
  assert.doesNotMatch(sitemap, /coach\/local-coach|coach\/complete-coach/);
  scopes.add(live.slug);
  assert.match(await verifyHtml("/coach/local-coach"), /Alex Marin/);
  check("page, redirect, media and sitemap revocation plus republication on the next request");

  const home = await fetchPage("/");
  assert.equal(home.status, 200);
  assert.match(await home.text(), /id="demo"/);
  assert.equal((await fetchPage("/pricing")).status, 200);
  assert.equal((await fetchPage("/privacy-policy")).status, 200);
  check("existing homepage demo, pricing and legal route still resolve");

  if (process.argv.includes("--serve")) {
    scopes.add(proof.slug);
    consumed = false;
    previewActive = true;
    previewName = "Private revision fixture";
    console.log("Loopback fixture remains available. Press Ctrl+C to stop it.");
    await once(child, "exit");
  }
} catch (error) {
  console.error(log);
  throw error;
} finally {
  cleanup();
}

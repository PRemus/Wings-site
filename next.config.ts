import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    const utilities = [
      "/api/:path*",
      "/trainer/:path*",
      "/billing/:path*",
      "/login",
      "/reset-password",
      "/confirm",
    ].flatMap(source => [source, `/:locale(en|ro|it|de|fr|es)${source}`]).map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }));
    const coachCache = [
      { key: "Cache-Control", value: "private, no-store, max-age=0, must-revalidate" },
      { key: "CDN-Cache-Control", value: "no-store" },
      { key: "Vercel-CDN-Cache-Control", value: "no-store" },
    ];
    return [
      ...utilities,
      { source: "/join/:path*", headers: [
        ...coachCache,
        { key: "X-Robots-Tag", value: "noindex, nofollow" },
        { key: "Referrer-Policy", value: "no-referrer" },
        { key: "X-Frame-Options", value: "DENY" },
      ] },
      { source: "/coaching/:path*", headers: [...coachCache,
        { key: "X-Robots-Tag", value: "noindex, nofollow" },
        { key: "Referrer-Policy", value: "no-referrer" },
        { key: "X-Frame-Options", value: "DENY" },
      ] },
      { source: "/coach/:path*", headers: coachCache },
      { source: "/coach/:slug/apply", headers: [
        { key: "X-Robots-Tag", value: "noindex, nofollow" },
        { key: "Referrer-Policy", value: "no-referrer" },
        { key: "X-Frame-Options", value: "DENY" },
      ] },
      { source: "/coaches/:path*", headers: coachCache },
      { source: "/sitemap.xml", headers: coachCache },
      { source: "/coach/preview/:path*", headers: [
        { key: "X-Robots-Tag", value: "noindex, nofollow" },
        { key: "Referrer-Policy", value: "no-referrer" },
        { key: "X-Frame-Options", value: "DENY" },
      ] },
    ];
  },
  async redirects() {
    return [
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/terms", destination: "/terms-of-service", permanent: true },
    ];
  },
};

export default nextConfig;

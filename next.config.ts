import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      "/api/:path*",
      "/trainer/:path*",
      "/billing/:path*",
      "/login",
      "/reset-password",
      "/confirm",
    ].map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }));
  },
  async redirects() {
    return [
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/terms", destination: "/terms-of-service", permanent: true },
    ];
  },
};

export default nextConfig;

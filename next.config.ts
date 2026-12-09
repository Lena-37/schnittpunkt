import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  // PostHog über die eigene Adresse (EU Cloud). Die Reihenfolge ist wichtig: erst die
  // genauen Pfade, dann der Rest. Der Browser spricht so nur mit der eigenen Seite.
  async rewrites() {
    return [
      { source: "/_pt/static/:path*", destination: "https://eu-assets.i.posthog.com/static/:path*" },
      { source: "/_pt/array/:path*", destination: "https://eu-assets.i.posthog.com/array/:path*" },
      { source: "/_pt/:path*", destination: "https://eu.i.posthog.com/:path*" },
    ];
  },
  // PostHog-Adressen enden auf "/"; ohne das wird jede Anfrage einmal umgeleitet.
  skipTrailingSlashRedirect: true,
};

export default nextConfig;

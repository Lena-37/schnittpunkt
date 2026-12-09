import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Alles, was später hinter dem Login liegt, und die Technik-Pfade
      disallow: ["/admin", "/app", "/api", "/_pt"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

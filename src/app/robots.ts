import type { MetadataRoute } from "next";
import { SITE_URL } from "@/shared/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // /api/ holds only the booking and contact form handlers, which have
        // nothing to index. Search Console's 404 report also lists
        // /api/v2/otto-* URLs left over from an old SearchAtlas OTTO script;
        // keeping crawlers out of /api/ stops that crawl budget going to waste.
        disallow: "/api/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

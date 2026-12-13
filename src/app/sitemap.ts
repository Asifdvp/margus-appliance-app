import type { MetadataRoute } from "next";
import { SERVICES } from "@/content/services";
import { blogPosts } from "@/content/blog";
import { RECENT_JOBS } from "@/content/recent-jobs";
import { brands } from "@/content/brands";
import { SERVICE_AREA_HIGHLIGHTS } from "@/content/service-area-highlights";
import { SITE_URL as BASE_URL } from "@/shared/lib/seo";

// lastModified must be the date of the page's last *significant* change —
// its own copy, headings, structured data or links in the body. Google only
// uses lastmod when it stays verifiably accurate, so a build-time
// `new Date()` on every entry (the bug this replaced) or a bump for a
// header/footer/template tweak teaches it to ignore the field site-wide.
// Entries with no known content date leave lastModified out.

// Pages without a content file of their own. Bump an entry when that page's
// own content changes; leave it for template-wide changes. 2026-12-13:
// contact and brands hub rewritten; home and /jobs gained the new job cards;
// /blog the new guide and rewritten titles; /service-areas rewritten city
// snippets; /services a new intro; /sitemap links to the new pages.
const STATIC_UPDATED: Record<string, string> = {
  "/": "2026-12-13",
  "/services": "2026-12-13",
  "/contact": "2026-12-13",
  "/blog": "2026-12-13",
  "/jobs": "2026-12-13",
  "/service-areas": "2026-12-13",
  "/brands": "2026-12-13",
  "/sitemap": "2026-12-13",
};

const ddmmyyyyToISO = (d: string) => d.split(".").reverse().join("-");
const latest = (...dates: (string | undefined)[]) =>
  dates.filter((d): d is string => !!d).sort().pop();

// Hubs that list guides or jobs change whenever a new one is published, so
// their date can never be older than the newest item they show.
const newestPost = latest(...blogPosts.map((p) => ddmmyyyyToISO(p.date)));
const newestJob = latest(
  ...RECENT_JOBS.map((j) => j.updated ?? (j.date ? ddmmyyyyToISO(j.date) : undefined)),
);
const HUB_ITEMS: Record<string, (string | undefined)[]> = {
  "/blog": [newestPost],
  "/jobs": [newestJob],
  "/sitemap": [newestPost, newestJob],
};

function staticEntry(
  path: string,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
  priority: number,
): MetadataRoute.Sitemap[number] {
  const date = latest(STATIC_UPDATED[path], ...(HUB_ITEMS[path] ?? []));
  return {
    url: `${BASE_URL}${path}`,
    ...(date ? { lastModified: new Date(date) } : {}),
    changeFrequency,
    priority,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    staticEntry("/", "weekly", 1.0),
    staticEntry("/about", "monthly", 0.8),
    staticEntry("/services", "weekly", 0.9),
    staticEntry("/contact", "monthly", 0.7),
    staticEntry("/blog", "weekly", 0.8),
    staticEntry("/jobs", "weekly", 0.7),
    staticEntry("/service-areas", "monthly", 0.8),
    staticEntry("/brands", "monthly", 0.5),
    staticEntry("/privacy-policy", "yearly", 0.2),
    staticEntry("/terms-of-service", "yearly", 0.2),
    staticEntry("/sitemap", "monthly", 0.3),
  ];

  const servicePages: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${BASE_URL}/services/${service.id}`,
    ...(service.updated ? { lastModified: new Date(service.updated) } : {}),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.updated
      ? new Date(post.updated)
      : new Date(post.date.split(".").reverse().join("-")),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  const jobPages: MetadataRoute.Sitemap = RECENT_JOBS.map((job) => ({
    url: `${BASE_URL}/jobs/${job.slug}`,
    ...(job.updated
      ? { lastModified: new Date(job.updated) }
      : job.date
        ? { lastModified: new Date(job.date.split(".").reverse().join("-")) }
        : {}),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  // Only brands with authored detail content have a page — see the
  // matching `dynamicParams = false` guard in brands/[slug]/page.tsx.
  const brandPages: MetadataRoute.Sitemap = brands
    .filter((b) => b.intro)
    .map((brand) => ({
      url: `${BASE_URL}/brands/${brand.id}`,
      ...(brand.updated ? { lastModified: new Date(brand.updated) } : {}),
      changeFrequency: "monthly",
      priority: 0.6,
    }));

  const cityPages: MetadataRoute.Sitemap = SERVICE_AREA_HIGHLIGHTS.map((city) => ({
    url: `${BASE_URL}/service-areas/${city.slug}`,
    ...(city.updated ? { lastModified: new Date(city.updated) } : {}),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...servicePages, ...blogPages, ...jobPages, ...brandPages, ...cityPages];
}

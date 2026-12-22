import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.margusappliancerepair.com" }],
        destination: "https://margusappliancerepair.com/:path*",
        permanent: true,
      },
      // GSC reported Googlebot still requesting this old URL (404). The
      // job's id is "job-4" but its route is built from its slug, so
      // /jobs/job-4 never resolved. Send it to the job's real current URL.
      {
        source: "/jobs/job-4",
        destination: "/jobs/oven-repair-parma",
        permanent: true,
      },
      // The job photos were served as .jpg before they moved to .webp, and
      // Googlebot has been re-requesting the old paths every few days ever
      // since - GSC's 404 report lists ~70 such hits over 90 days, against a
      // discovery budget of roughly 1.5 requests a day. That is crawl spent
      // on nothing while service pages sit in "Discovered - not crawled".
      // Point the old paths at the real file: the waste stops and the photos
      // can return to Google Images. Every job directory has a cover.webp,
      // so this never redirects into another 404.
      {
        source: "/images/recent-jobs/:job/cover.jpg",
        destination: "/images/recent-jobs/:job/cover.webp",
        permanent: true,
      },
      // GSC's 404 report lists these brand URLs. Amana has no page planned,
      // so it goes to the brand hub for good.
      {
        source: "/brands/amana",
        destination: "/brands",
        permanent: true,
      },
      // Wolf and Sub-Zero are one company, and Wolf is covered on the
      // Sub-Zero page. (/brands/kenmore, also in the 404 report, now has its
      // own page.)
      {
        source: "/brands/wolf",
        destination: "/brands/sub-zero",
        permanent: true,
      },
      // Google knew these four service URLs from October but never crawled
      // them (GSC "Discovered - currently not indexed", last crawl: none),
      // while every page added since mid-December was indexed within days.
      // Dryer moved first as a test: the new URL was crawled and indexed the
      // day it went live, while the three left behind stayed uncrawled. The
      // other three followed. Copy unchanged; only the address moved.
      {
        source: "/services/dryer-repair",
        destination: "/services/dryer-repair-service",
        permanent: true,
      },
      {
        source: "/services/stove-repair",
        destination: "/services/stove-repair-service",
        permanent: true,
      },
      {
        source: "/services/dishwasher-repair",
        destination: "/services/dishwasher-repair-service",
        permanent: true,
      },
      {
        source: "/services/ice-maker-repair",
        destination: "/services/ice-maker-repair-service",
        permanent: true,
      },
    ];
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },

  allowedDevOrigins: ["192.168.83.112", "192.168.83.107"],
  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },
};

export default nextConfig;

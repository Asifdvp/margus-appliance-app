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

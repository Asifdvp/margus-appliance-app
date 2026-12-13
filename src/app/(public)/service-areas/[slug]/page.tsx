import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/shared/ui/PageHero";
import { Breadcrumbs } from "@/shared/ui/Breadcrumbs";
import { CityPageContent } from "@/sections/service-areas/CityPageContent";
import { FAQ } from "@/sections/shared/FAQ";
import { Blogs } from "@/sections/shared/Blogs";
import { CTABanner } from "@/sections/shared/CTABanner";
import { SERVICE_AREA_FAQS } from "@/content/service-areas";
import { SERVICE_AREA_HIGHLIGHTS } from "@/content/service-area-highlights";
import { canonicalUrl, SITE_URL } from "@/shared/lib/seo";
import { milesBetweenCities, milesFromParma } from "@/shared/lib/geo";

type Props = { params: Promise<{ slug: string }> };

// Only cities with real, authored content (a highlight blurb, usually backed
// by an actual completed job) get a page — the rest stay on the single
// /service-areas list instead of becoming thin, duplicate-content pages.
export const dynamicParams = false;

export function generateStaticParams() {
  // A city page without coordinates in ALL_SERVICE_AREAS fails silently: its
  // "miles from our Parma shop" line disappears and the distance-sorted
  // nearby-cities block treats it as infinitely far, on its own page and on
  // every other. North Olmsted shipped that way unnoticed. Fail the build.
  const missing = SERVICE_AREA_HIGHLIGHTS.filter(
    (c) => milesFromParma(c.name) === null,
  ).map((c) => c.name);
  if (missing.length) {
    throw new Error(
      `No coordinates in ALL_SERVICE_AREAS for: ${missing.join(", ")}. ` +
        `Add them to src/content/service-areas.ts.`,
    );
  }

  return SERVICE_AREA_HIGHLIGHTS.map((city) => ({ slug: city.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const city = SERVICE_AREA_HIGHLIGHTS.find((c) => c.slug === slug);
  if (!city) return {};

  const title =
    city.metaTitle ?? `Appliance Repair in ${city.name}, OH | Same-Day Service`;
  const description =
    city.metaDescription ??
    `Same-day appliance repair in ${city.name}, Ohio. Certified technicians, honest upfront pricing, and a 180-day parts & labor warranty. Call (216) 304-0665.`;

  return {
    // absolute: the root layout's "%s | Margus Appliance" template added 19
    // characters, pushing this to 70 — Google truncates around 55-60, so the
    // end of every city title was never shown.
    title: { absolute: title },
    description,
    openGraph: {
      title,
      description,
      url: canonicalUrl(`/service-areas/${slug}`),
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `Appliance repair in ${city.name}, Ohio`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@margusappliance",
      title,
      description,
    },
    alternates: { canonical: canonicalUrl(`/service-areas/${slug}`) },
  };
}

export default async function CityServiceAreaPage({ params }: Props) {
  const { slug } = await params;
  const city = SERVICE_AREA_HIGHLIGHTS.find((c) => c.slug === slug);
  if (!city) notFound();

  // Genuinely nearest six, not the first six in the array. The old slice()
  // put the same six cities on every page, which left nine city pages with no
  // inbound links from their siblings — and made the "Nearby Cities" heading
  // false (Akron showed as "nearby" on the Westlake page, 30 miles away).
  // Cities missing coordinates sort last rather than being dropped.
  const nearbyCities = SERVICE_AREA_HIGHLIGHTS.filter((c) => c.slug !== slug)
    .map((c) => ({ c, miles: milesBetweenCities(city.name, c.name) ?? Infinity }))
    .sort((a, b) => a.miles - b.miles)
    .slice(0, 6)
    .map((x) => x.c);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Margus Appliance Repair",
    url: canonicalUrl(`/service-areas/${slug}`),
    provider: { "@id": "https://margusappliancerepair.com/#organization" },
    description: `Certified appliance repair serving ${city.name}, Ohio — same-day service, honest upfront pricing, 180-day parts & labor warranty.`,
    areaServed: { "@type": "City", name: city.name },
    serviceType: "Appliance Repair",
  };

  // Only this city's own questions go into the schema. The two shared ones
  // (travel fee, city not listed) are identical on all fifteen city pages and
  // already sit in the /service-areas hub's FAQPage, so repeating them here
  // would publish the same FAQ fifteen times.
  const faqSchema = city.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: city.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }
    : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: `${SITE_URL}/service-areas` },
      {
        "@type": "ListItem",
        position: 3,
        name: `${city.name} Appliance Repair`,
        item: canonicalUrl(`/service-areas/${slug}`),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <PageHero
        src="/service-hero.webp"
        alt={`Appliance repair in ${city.name}, Ohio`}
        heading={`Appliance Repair in ${city.name}, Ohio`}
        eyebrow="Same-Day Service"
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Service Areas", href: "/service-areas" },
          { label: city.name },
        ]}
      />
      <CityPageContent city={city} nearbyCities={nearbyCities} />
      <FAQ
        items={[...(city.faqs ?? []), ...SERVICE_AREA_FAQS]}
        heading={`${city.name} Appliance Repair Questions`}
      />
      <Blogs serviceId={city.serviceFocus} />
      <CTABanner />
    </>
  );
}

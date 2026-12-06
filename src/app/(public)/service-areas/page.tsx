import type { Metadata } from "next";
import { PageHero } from "@/shared/ui/PageHero";
import { Breadcrumbs } from "@/shared/ui/Breadcrumbs";
import { ServiceAreasSection } from "@/sections/service-areas/ServiceAreasSection";
import { ServiceAreaHighlights } from "@/sections/service-areas/ServiceAreaHighlights";
import { FAQ } from "@/sections/shared/FAQ";
import { Blogs } from "@/sections/shared/Blogs";
import { CTABanner } from "@/sections/shared/CTABanner";
import { ALL_SERVICE_AREAS, SERVICE_AREA_HUB_FAQS } from "@/content/service-areas";
import { canonicalUrl } from "@/shared/lib/seo";

const serviceAreaFaqs = SERVICE_AREA_HUB_FAQS;

export const metadata: Metadata = {
  // "appliance repair near me" is the second most-searched term that finds
  // this business on Google Maps (361 searches). The old title ran to 70
  // characters and was cut before it finished naming the cities anyway.
  title: { absolute: "Appliance Repair Near Cleveland, OH | 58 Cities We Serve" },
  description:
    "Margus Appliance serves Cleveland, Parma, Akron, Strongsville, Westlake, and 50+ surrounding cities. Same-day repair, certified technicians.",
  openGraph: {
    title: "Appliance Repair Service Areas | Margus Appliance",
    description:
      "Same-day appliance repair in Cleveland, Parma, Akron, Strongsville, Westlake, and 50+ surrounding cities.",
    url: canonicalUrl("/service-areas"),
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Margus Appliance service areas around Cleveland, Ohio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@margusappliance",
    title: "Appliance Repair Service Areas | Margus Appliance",
    description:
      "Same-day appliance repair in Cleveland, Parma, Akron, and 50+ surrounding cities.",
  },
  alternates: {
    canonical: canonicalUrl("/service-areas"),
  },
};

const serviceAreasSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Margus Appliance Repair",
  url: "https://margusappliancerepair.com/service-areas",
  provider: { "@id": "https://margusappliancerepair.com/#organization" },
  description:
    "Certified appliance repair company serving Cleveland and 57+ cities across Northeast Ohio.",
  areaServed: ALL_SERVICE_AREAS.map((area) => ({
    "@type": "City",
    name: area.name,
  })),
  serviceType: "Appliance Repair",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://margusappliancerepair.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Service Areas",
      item: "https://margusappliancerepair.com/service-areas",
    },
  ],
};

const areasListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: ALL_SERVICE_AREAS.map((area, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: area.name,
  })),
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: serviceAreaFaqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function ServiceAreasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceAreasSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(areasListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PageHero
        src="/service-hero.webp"
        alt="Appliance repair service areas in Cleveland and Parma"
        heading="Appliance Repair Service Areas Near Cleveland"
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Service Areas" }]} />
      <ServiceAreasSection />
      <ServiceAreaHighlights />
      <FAQ items={serviceAreaFaqs} heading="Service Area Questions" />
      <Blogs />
      <CTABanner />
    </>
  );
}

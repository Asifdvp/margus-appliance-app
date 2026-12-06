import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES } from "@/content/services";
import { ServiceDetail } from "@/sections/services/ServiceDetail";
import { canonicalUrl } from "@/shared/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

// Unknown slugs must 404 from disk, not trigger an on-demand render that runs
// the root layout's SerpApi call first.
export const dynamicParams = false;

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);
  if (!service) return {};
  const title =
    service.metaTitle ?? `${service.title} in Cleveland & Parma`;
  const description = service.metaDescription ?? service.description;
  return {
    // absolute: the root layout template added " | Margus Appliance" (19
    // chars), pushing every service title to 68-73 — past Google's ~60 cutoff.
    title: { absolute: title },
    description,
    openGraph: {
      title,
      description,
      url: canonicalUrl(`/services/${service.id}`),
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${service.title} — Margus Appliance`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@margusappliance",
      title,
      description,
    },
    alternates: {
      canonical: canonicalUrl(`/services/${service.id}`),
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);
  if (!service) notFound();

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: `https://margusappliancerepair.com/services/${service.id}`,
    provider: { "@id": "https://margusappliancerepair.com/#organization" },
    areaServed: [
      { "@type": "City", name: "Cleveland" },
      { "@type": "City", name: "Parma" },
      { "@type": "City", name: "Strongsville" },
      { "@type": "City", name: "Westlake" },
      { "@type": "City", name: "Brunswick" },
      { "@type": "City", name: "Berea" },
    ],
    serviceType: service.title,
  };

  const faqSchema = service.faqs && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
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
        name: "Services",
        item: "https://margusappliancerepair.com/services",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `https://margusappliancerepair.com/services/${service.id}`,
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
      <ServiceDetail service={service} />
    </>
  );
}

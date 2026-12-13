import type { Metadata } from "next";
import { PageHero } from "@/shared/ui/PageHero";
import { ContactSection } from "@/sections/contact/ContactSection";
import { ContactDetails } from "@/sections/contact/ContactDetails";
import { canonicalUrl } from "@/shared/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Contact Us — Book Same-Day Appliance Repair in Cleveland" },
  description:
    "Contact Margus Appliance for same-day appliance repair in Cleveland, Parma, and surrounding areas. Call (216) 304-0665 or send a message — we respond fast.",
  openGraph: {
    title: "Contact Margus Appliance — Same-Day Appliance Repair",
    description:
      "Get in touch with Margus Appliance for fast, reliable appliance repair in Cleveland & Parma. Call or send a message.",
    url: canonicalUrl("/contact"),
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Contact Margus Appliance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@margusappliance",
    title: "Contact Margus Appliance — Same-Day Appliance Repair",
    description:
      "Book same-day appliance repair in Cleveland & Parma. Call or message us.",
  },
  alternates: {
    canonical: canonicalUrl("/contact"),
  },
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Margus Appliance",
  url: "https://margusappliancerepair.com/contact",
  description:
    "Contact page for Margus Appliance — certified appliance repair in Cleveland, Parma, and surrounding areas.",
  // Points at the LocalBusiness defined once in app/layout.tsx (phone, address, hours).
  mainEntity: { "@id": "https://margusappliancerepair.com/#organization" },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <PageHero
        src="/service-hero.webp"
        alt="Contact Margus Appliance for appliance repair services"
        heading="Contact Margus Appliance Repair"
      />
      <ContactSection />
      <ContactDetails />
    </>
  );
}

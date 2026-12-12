import type { Metadata } from "next";
import { Manrope, Work_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/shared/components/Navbar";
import { Footer } from "@/shared/components/Footer";
import { Emergency } from "@/shared/components/Emergency";
import { MobileStickyCTA } from "@/shared/components/MobileStickyCTA";
import { BookingModalProvider } from "@/shared/components/book";
import { ADDRESS, CONTACT_INFO } from "@/constants";
import { SITE_URL } from "@/shared/lib/seo";
import { getRatingSummary } from "@/shared/lib/googleReviews";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
});

export async function generateMetadata(): Promise<Metadata> {
  const { rating, reviewCount } = await getRatingSummary();
  const description = `Same-day appliance repair in Cleveland & Parma, OH — ${rating.toFixed(1)}★ (${reviewCount} Google reviews). Honest, upfront pricing. 180-day warranty. Call (216) 304-0665.`;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      template: "%s | Margus Appliance",
      default: "Appliance Repair Cleveland & Parma, OH | Margus",
    },
    description,
    openGraph: {
      siteName: "Margus Appliance",
      type: "website",
      locale: "en_US",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "Margus Appliance — Expert Appliance Repair in Cleveland & Parma",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@margusappliance",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  };
}

function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": "https://margusappliancerepair.com/#organization",
    name: "Margus Appliance Repair",
    legalName: "Margus Global LLC",
    url: "https://margusappliancerepair.com",
    logo: "https://margusappliancerepair.com/logo.webp",
    image: "https://margusappliancerepair.com/og-image.png",
    telephone: CONTACT_INFO.phone,
    email: CONTACT_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "6520 Broadview Rd",
      addressLocality: "Parma",
      addressRegion: "OH",
      postalCode: "44134",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 41.387389,
      longitude: -81.685062,
    },
    hasMap: ADDRESS.mapsHref,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
        ],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    description:
      "Certified appliance repair services in Cleveland, Parma, and surrounding areas. Same-day service with transparent pricing and a 180-day parts & labor warranty.",
    areaServed: [
      "Cleveland", "Parma", "Akron", "Lakewood", "Euclid", "Strongsville",
      "Cleveland Heights", "North Ridgeville", "Westlake", "North Royalton",
      "Avon Lake", "Avon", "Willoughby", "Solon", "Hudson", "South Euclid",
      "Rocky River", "Broadview Heights", "Twinsburg", "Brook Park", "Berea",
      "Aurora", "Fairview Park", "Bay Village", "Brecksville", "Beachwood",
      "Lyndhurst", "Wickliffe", "Macedonia", "Brooklyn", "Richmond Heights",
      "Columbia Station", "Sheffield Lake", "Olmsted Falls", "Hinckley",
      "Independence", "Elyria", "Cuyahoga Falls", "Brunswick", "Stow",
      "North Olmsted", "Garfield Heights", "Medina", "Wadsworth",
      "Maple Heights", "Tallmadge", "Streetsboro", "Eastlake", "Bedford",
      "Shaker Heights", "Kirtland", "Mentor", "Chagrin Falls", "Richfield",
      "Fairlawn", "Sagamore Hills", "Gates Mills",
    ].map((name) => ({ "@type": "City", name })),
    serviceType: "Appliance Repair",
    priceRange: "$$",
    sameAs: [
      "https://www.facebook.com/share/19699YsqAt/?mibextid=wwXIfr",
      "https://www.instagram.com/margusappliancerepair",
      "https://share.google/PdsmvDTZFQKkUaDI9",
      "https://www.yelp.com/biz/margus-appliance-repair-parma",
      "https://www.mapquest.com/us/ohio/margus-appliance-repair-776434435",
      "https://margus-appliance-repair.wheree.com/",
      "https://local.yahoo.com/info-238521836-margus-appliance-repair-parma/",
    ],
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = buildOrganizationSchema();

  return (
    <html lang="en" className={`h-full antialiased ${manrope.variable} ${workSans.variable}`}>
      <body className="min-h-full flex flex-col">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-DFS4YRDR0T"
          strategy="afterInteractive"
        />
        {/* Calls are the main way customers book, but GA4 never saw them.
            The click listener below catches every tel: link on the site
            (header, emergency bar, sticky mobile button, page bodies) and
            sends "phone_call_click". Mark it as a key event in GA4
            (Admin -> Events) so calls count as conversions. */}
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-DFS4YRDR0T');
            document.addEventListener('click', function (e) {
              var t = e.target;
              var a = t && t.closest ? t.closest('a[href^="tel:"]') : null;
              if (!a) return;
              gtag('event', 'phone_call_click', { link_url: a.getAttribute('href') });
            });
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <BookingModalProvider>
          <Emergency />
          <Navbar />
          {/* Every page's content sits in one <main> landmark (only the home
              page had one). flex-col keeps children laid out exactly as they
              were when they sat directly in <body>. */}
          <main id="main-content" className="flex flex-col">
            {children}
          </main>
          <Footer />
          <MobileStickyCTA />
        </BookingModalProvider>
      </body>
    </html>
  );
}

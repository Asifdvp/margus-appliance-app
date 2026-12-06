import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPostBySlug } from "@/content/blog";
import { BlogDetailHero } from "@/sections/blog/BlogDetailHero";
import { BlogDetailContent } from "@/sections/blog/BlogDetailContent";
import { BlogRelatedService } from "@/sections/blog/BlogRelatedService";
import { BlogDetailRelated } from "@/sections/blog/BlogDetailRelated";
import { FAQ } from "@/sections/shared/FAQ";
import { CTABanner } from "@/sections/shared/CTABanner";
import { Breadcrumbs } from "@/shared/ui/Breadcrumbs";
import { canonicalUrl } from "@/shared/lib/seo";

type Props = { params: Promise<{ slug: string }> };

function toISODate(dateStr: string): string {
  // Converts "DD.MM.YYYY" → "YYYY-MM-DDT00:00:00Z"
  const [day, month, year] = dateStr.split(".");
  return `${year}-${month}-${day}T00:00:00Z`;
}

// Without this, an unknown slug triggers a full on-demand render — which runs
// the root layout, and therefore its SerpApi call — before reaching notFound().
// Googlebot sends a lot of 404s here. /brands and /service-areas already set it.
export const dynamicParams = false;

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  const title = post.metaTitle ?? post.title;
  const description = post.metaDescription ?? post.excerpt ?? post.title;
  const ogImage = post.coverImage ?? "/images/blogs/blog.webp";

  return {
    // absolute: post titles are already long; the root template pushed them
    // past Google's ~60-character cutoff.
    title: { absolute: title },
    description,
    openGraph: {
      title,
      description,
      url: canonicalUrl(`/blog/${slug}`),
      type: "article",
      publishedTime: toISODate(post.date),
      images: [{ url: ogImage, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@margusappliance",
      title,
      description,
    },
    alternates: {
      canonical: canonicalUrl(`/blog/${slug}`),
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt ?? post.title,
    datePublished: toISODate(post.date),
    dateModified: post.updated
      ? `${post.updated}T00:00:00Z`
      : toISODate(post.date),
    url: `https://margusappliancerepair.com/blog/${slug}`,
    image: post.coverImage
      ? `https://margusappliancerepair.com${post.coverImage}`
      : "https://margusappliancerepair.com/images/blogs/blog.webp",
    author: { "@id": "https://margusappliancerepair.com/#organization" },
    publisher: { "@id": "https://margusappliancerepair.com/#organization" },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://margusappliancerepair.com/blog/${slug}`,
    },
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
        name: "Blog",
        item: "https://margusappliancerepair.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `https://margusappliancerepair.com/blog/${slug}`,
      },
    ],
  };

  const faqSchema = post.faqs && post.faqs.length > 0 && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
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
      <BlogDetailHero post={post} />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />
      <BlogDetailContent post={post} />
      {post.relatedServiceId && (
        <BlogRelatedService serviceId={post.relatedServiceId} />
      )}
      {post.faqs && post.faqs.length > 0 && (
        <FAQ items={post.faqs} heading="Frequently Asked Questions" />
      )}
      <BlogDetailRelated currentSlug={slug} />
      <CTABanner />
    </>
  );
}

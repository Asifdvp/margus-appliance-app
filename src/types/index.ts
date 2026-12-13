export type Service = {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: string;
  detailImage?: string;
  heroTitle?: string;
  metaTitle?: string;
  metaDescription?: string;
  badges?: string[];
  intro?: string[];
  preProblemsSections?: BlogSection[];
  commonProblems?: string[];
  commonProblemsNote?: string;
  sections?: BlogSection[];
  brandsText?: string;
  whyChoosePoints?: string[];
  closingHeading?: string;
  closingText?: string[];
  faqs?: FaqItem[];
  /**
   * ISO date this page's content was last genuinely rewritten, used as the
   * sitemap's lastmod. Only set it when the body copy actually changed — a
   * build-time date on every page is the fake freshness signal the sitemap
   * comment warns about.
   */
  updated?: string;
};
export type Step = {
  id: string;
  title: string;
  description: string;
};

export type BlogSection = {
  heading?: string;
  paragraphs: string[];
  list?: string[];
  note?: string;
  /** Trailing links, for sections that hand a topic off to the page that owns it. */
  links?: { href: string; label: string }[];
};

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  date: string;
  coverImage?: string;
  excerpt?: string;
  category?: string;
  metaTitle?: string;
  metaDescription?: string;
  content?: BlogSection[];
  faqs?: FaqItem[];
  /** Service id (from SERVICES) to link as a contextual CTA below the article. */
  relatedServiceId?: string;
  /**
   * ISO date this post's body copy was last genuinely rewritten. Drives the
   * sitemap's lastmod, the BlogPosting `dateModified`, and the visible
   * "Updated" line — all three, or the signal contradicts itself. Only set it
   * when the copy actually changed. Never bump `date` instead: that is the
   * displayed publish date and it also drives related-post ordering.
   */
  updated?: string;
};

export type Brand = {
  id: string;
  name: string;
  logo: string;
  website?: string;
  description?: string;
  heroTitle?: string;
  metaTitle?: string;
  metaDescription?: string;
  badges?: string[];
  intro?: string[];
  preProblemsSections?: BlogSection[];
  commonProblemsIntro?: string;
  commonProblems?: string[];
  commonProblemsNote?: string;
  sections?: BlogSection[];
  closingHeading?: string;
  closingText?: string[];
  faqs?: FaqItem[];
  /**
   * ISO date this brand page's content was last genuinely rewritten, used as
   * the sitemap's lastmod. Same rule as Service.updated: set it only when the
   * body copy actually changed.
   */
  updated?: string;
};

export type NavLink = {
  label: string;
  href: string;
};

export type RecentJob = {
  id: string;
  /** SEO-friendly URL slug, e.g. "washer-repair-cleveland-heights". Used for /jobs/{slug}. */
  slug: string;
  image: string;
  alt: string;
  service?: string;
  location?: string;
  date?: string;
  problem?: string;
  /**
   * ISO date this job page was published or its own content last changed in
   * a way a reader would notice (copy, headings, links in the body). Takes
   * precedence over `date` for the sitemap lastmod and sets the Article
   * `dateModified`. Leave it alone for template, header or footer changes.
   */
  updated?: string;
  /** Brand id (e.g. "sub-zero") — cross-linked to /brands/{id} only if that brand has a detail page. */
  brand?: string;
  heroTitle?: string;
  badges?: string[];
  metaTitle?: string;
  metaDescription?: string;
  intro?: string[];
  diagnosis?: string;
  repairAction?: string;
  result?: string;
  /** Lead-in sentence before the "Learn more about our services" link. Defaults to "Need the same kind of repair?" */
  learnMoreIntro?: string;
  /** Overrides the trailing ", or see our {brand} page" clause with custom text linking to /brands instead. */
  learnMoreSuffixText?: string;
  commonProblems?: string[];
  whyChooseHeading?: string;
  whyChoosePoints?: string[];
  closingHeading?: string;
  closingText?: string[];
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type Testimonial = {
  id: string;
  text: string;
  name: string;
  location: string;
  image?: string;
  date?: string;
};

export type GoogleReview = {
  id: string;
  author: string;
  authorPhoto?: string;
  rating: number;
  text: string;
  relativeDate: string;
};

export type GoogleBusinessData = {
  rating: number;
  reviewCount: number;
  reviews: GoogleReview[];
};

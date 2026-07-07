/**
 * CMS-ready content model (build spec Section 7).
 *
 * These interfaces are the eventual Sanity/Contentful schema surface. Every
 * content type carries a slug, SEO fields, a status field, and image alt text.
 */

export type PublishStatus = 'draft' | 'review' | 'published' | 'archived';

export interface Seo {
  title: string;
  description: string;
  /** Absolute or path-relative canonical. Falls back to the page URL. */
  canonical?: string;
  ogImage?: ImageRef;
  noindex?: boolean;
}

export interface ImageRef {
  /** Path under /public or a CMS asset URL. */
  src: string;
  /** Required — accessibility (Section 7). Empty string only for decorative. */
  alt: string;
  width?: number;
  height?: number;
  /** True where the asset is a labelled placeholder, not a real product shot. */
  placeholder?: boolean;
}

export interface SiteSettings {
  name: string;
  tagline: string;
  defaultSeo: Seo;
}

export interface Service {
  slug: string;
  index: string; // "01", "02" … — editorial numbering, not a card
  title: string;
  eyebrow: string;
  summary: string; // one-line, used on the services index only
  intro: string[]; // full intro, owned by the service page (no reuse elsewhere)
  capabilities: { title: string; body: string }[];
  outcomes: string[];
  proofPoints: string[]; // real, from LinkedIn activity (Section 2)
  relatedIndustries: string[]; // industry slugs
  relatedCaseStudies: string[]; // case study slugs
  faqs: Faq[];
  seo: Seo;
  status: PublishStatus;
}

export interface Industry {
  slug: string;
  letter: string; // "A", "B" … — distinct from service numbering
  title: string;
  summary: string;
  challenges: string[];
  approach: string[];
  relevantServices: string[]; // service slugs
  relatedCaseStudies: string[];
  seo: Seo;
  status: PublishStatus;
}

export interface CaseStudy {
  slug: string;
  theme: string;
  title: string;
  clientType: string; // placeholder until client confirms real names
  metricHeadline: { value: string; label: string }[];
  challenge: string;
  operationalContext: string;
  solutionArchitecture: string[];
  stack: string[];
  timeline: { phase: string; detail: string }[];
  beforeAfter: { before: string; after: string }[];
  gallery: ImageRef[];
  testimonial?: Testimonial;
  relatedService: string;
  isPlaceholder: boolean; // true only for seeded drafts; published entries are false
  seo: Seo;
  status: PublishStatus;
}

export interface ModuleAccelerator {
  slug: string;
  index: string;
  name: string;
  odooVersions?: string[];
  summary: string;
  detail: string[];
  capabilities: string[];
  status: PublishStatus;
  liveNote?: string; // e.g. legacy subdomain products — flag for client
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  bio: string;
  photo: ImageRef;
  /** Client permission to publish this person's name and role publicly. */
  publishApproved: boolean;
  linkedin?: string;
}

export interface Office {
  id: string;
  city: string;
  region: string;
  country: string;
  addressLines: string[];
  status: 'confirmed' | 'unverified' | 'conflicting';
}

export interface Article {
  slug: string;
  title: string;
  dek: string; // standfirst / deck
  date: string; // ISO
  readingTime: string;
  author: string;
  tags: string[];
  body: ArticleBlock[];
  seo: Seo;
  status: PublishStatus;
}

export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'callout'; text: string };

export interface Testimonial {
  quote: string;
  attribution: string;
  role?: string;
  company?: string;
  /** Publish ONLY when true. Unverified testimonials never render as fact. */
  verified: boolean;
  note?: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface LegalDocument {
  slug: string;
  title: string;
  updated: string; // ISO
  body: ArticleBlock[];
  seo: Seo;
  status: PublishStatus;
}

import type { Metadata } from 'next';
import { SITE_URL, company, offices } from './site-config';
import type { Seo } from './types';

/** Build Next Metadata from a content Seo object + a canonical path. */
export function buildMetadata(seo: Seo, path: string): Metadata {
  const url = seo.canonical ?? `${SITE_URL}${path}`;
  const ogImage = seo.ogImage?.src ?? `/api/og?title=${encodeURIComponent(seo.title)}`;
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: url },
    robots: seo.noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: seo.title,
      description: seo.description,
      url,
      siteName: company.name,
      type: 'website',
      images: [{ url: ogImage, width: 1200, height: 630, alt: seo.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [ogImage],
    },
  };
}

/** Organization + ProfessionalService JSON-LD for the site root. */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: company.name,
    legalName: company.legalName.value,
    url: SITE_URL,
    description: company.description,
    foundingDate: String(company.founded.value),
    sameAs: [company.social.linkedin],
    areaServed: ['US', 'IN', 'Global'],
    knowsAbout: [
      'Odoo ERP',
      'Salesforce',
      'MERN stack development',
      'System integration',
      'Data migration',
      'Mobile app development',
    ],
  };
}

/** LocalBusiness JSON-LD per office (Section 7). */
export function officeJsonLd() {
  return offices
    .filter((o) => o.addressLines.length > 0) // only emit for offices with a confirmed-enough address
    .map((o) => ({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: `${company.name} — ${o.city}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: o.addressLines.join(', '),
        addressLocality: o.city,
        addressRegion: o.region,
        addressCountry: o.country,
      },
    }));
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: `${SITE_URL}${t.path}`,
    })),
  };
}

export function articleJsonLd(a: {
  title: string;
  description: string;
  date: string;
  author: string;
  slug: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    author: { '@type': 'Organization', name: a.author },
    publisher: { '@type': 'Organization', name: company.name },
    mainEntityOfPage: `${SITE_URL}/insights/${a.slug}`,
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

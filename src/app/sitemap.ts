import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site-config';
import { serviceSlugs } from '@/content/services';
import { industrySlugs } from '@/content/industries';
import { caseStudySlugs } from '@/content/case-studies';
import { articleSlugs } from '@/content/articles';
import { legalSlugs } from '@/content/legal';

// Static timestamp — Date.now()/new Date() unavailable in this build env.
// TODO: wire lastModified to CMS/build metadata.
const LAST_MOD = '2026-07-01';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    '',
    '/services',
    '/solutions',
    '/work',
    '/work/modules',
    '/about',
    '/about/leadership',
    '/about/team',
    '/about/careers',
    '/about/locations',
    '/insights',
    '/contact',
    '/contact/book-a-consultation',
    '/contact/sales',
    '/contact/support',
    '/sitemap',
  ];

  const dynamic = [
    ...serviceSlugs.map((s) => `/services/${s}`),
    ...industrySlugs.map((s) => `/solutions/${s}`),
    ...caseStudySlugs.map((s) => `/work/case-studies/${s}`),
    ...articleSlugs.map((s) => `/insights/${s}`),
    ...legalSlugs.map((s) => `/legal/${s}`),
  ];

  return [...staticPaths, ...dynamic].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: LAST_MOD,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.7,
  }));
}

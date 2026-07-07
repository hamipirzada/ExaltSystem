import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { ArticleIndex, CTAStrip } from '@/components/blocks';
import { sortedArticles } from '@/content/articles';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Insights — ERP, Migration & Integration Notes | GoExalt System',
    description:
      'Practical short-form notes on Odoo migration, over-customization, payment-gateway moves, Odoo–Salesforce integration, mobile apps, and choosing a support partner.',
  },
  '/insights',
);

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
        ]}
        eyebrow="Insights"
        title="Field notes from the work"
        lede="Short, specific pieces on the decisions that actually make ERP and integration projects succeed or fail. Written by the people doing the work."
      />
      <Section tone="cloud">
        <ArticleIndex items={sortedArticles} />
      </Section>
      <CTAStrip title="Facing one of these decisions right now?" body="We're happy to talk it through, no strings." />
    </>
  );
}

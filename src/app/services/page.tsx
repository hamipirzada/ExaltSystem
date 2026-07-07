import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { ServicesIndex, CTAStrip } from '@/components/blocks';
import { services } from '@/content/services';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Services — Odoo, Salesforce, Web, Mobile, Data & Integration | GoExalt System',
    description:
      'Seven delivery disciplines under one methodology: Odoo ERP, Salesforce, MERN web apps, mobile, data & AI, integration & migration, and support & staffing.',
  },
  '/services',
);

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]}
        eyebrow="Services"
        title="What we build, migrate, integrate, and keep running"
        lede="Seven disciplines, run by people who do them full-time and share one delivery method. Start anywhere — most engagements touch more than one."
      />
      <Section tone="cloud">
        <ServicesIndex services={services} />
      </Section>
      <CTAStrip
        title="Not sure which discipline your problem sits in?"
        body="That's usually a sign it spans a few. Let's map it together."
        cta="Book a consultation"
      />
    </>
  );
}

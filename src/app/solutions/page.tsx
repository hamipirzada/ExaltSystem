import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { IndustryList, CTAStrip } from '@/components/blocks';
import { industries } from '@/content/industries';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Solutions by Industry | GoExalt System',
    description:
      'How our Odoo, Salesforce, and custom-systems work applies across real estate, manufacturing, retail & wholesale, education, healthcare, and hospitality & non-profits.',
  },
  '/solutions',
);

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Solutions', path: '/solutions' },
        ]}
        eyebrow="Solutions"
        title="The same platforms, shaped to your operation"
        lede="Odoo and Salesforce behave very differently depending on what a business actually does each day. These are the industries where we know that difference well."
      />
      <Section tone="cloud">
        <IndustryList industries={industries} />
      </Section>
      <CTAStrip title="Work in an industry not listed here?" body="The method travels. Tell us how your operation runs." cta="Start a conversation" />
    </>
  );
}

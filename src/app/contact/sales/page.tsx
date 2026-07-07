import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { ContactForm } from '@/components/ContactForm';
import { company } from '@/lib/site-config';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Sales Enquiries | GoExalt System',
    description: 'Scoping a project, pricing, or a proposal? Reach the GoExalt System sales team.',
  },
  '/contact/sales',
);

export default function SalesContactPage() {
  return (
    <>
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
          { name: 'Sales', path: '/contact/sales' },
        ]}
        eyebrow="Sales"
        title="Scoping something concrete"
        lede="Pricing, a proposal, or a project you already have a shape for. Give us the outline and we'll come back with next steps."
      />
      <Section tone="cloud">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm intent="sales" />
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <p className="eyebrow">Direct</p>
            <a href={`mailto:${company.email.sales}`} className="mt-2 block text-lg text-ink underline decoration-signal underline-offset-4">
              {company.email.sales}
            </a>
          </aside>
        </div>
      </Section>
    </>
  );
}

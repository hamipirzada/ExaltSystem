import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { ContactForm } from '@/components/ContactForm';
import { company } from '@/lib/site-config';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Support | GoExalt System',
    description:
      'Existing engagement or a system that needs attention? Reach GoExalt System support for Odoo, Salesforce, and custom systems.',
  },
  '/contact/support',
);

export default function SupportContactPage() {
  return (
    <>
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
          { name: 'Support', path: '/contact/support' },
        ]}
        eyebrow="Support"
        title="Something needs attention"
        lede="Whether we built the system or inherited it, tell us what's happening and how urgent it is. We'll pick it up quickly."
      />
      <Section tone="cloud">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm intent="support" />
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <p className="eyebrow">Direct</p>
            <a href={`mailto:${company.email.support}`} className="mt-2 block text-lg text-ink underline decoration-signal underline-offset-4">
              {company.email.support}
            </a>
            <p className="mt-6 text-sm text-slate">
              For clients on a support retainer, use your dedicated channel for fastest response.
            </p>
          </aside>
        </div>
      </Section>
    </>
  );
}

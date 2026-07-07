import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { ContactForm } from '@/components/ContactForm';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Book a Consultation | GoExalt System',
    description:
      'Book a focused, no-pitch conversation about your operation and where Odoo, Salesforce, or custom systems could help.',
  },
  '/contact/book-a-consultation',
);

export default function BookConsultationPage() {
  return (
    <>
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
          { name: 'Book a consultation', path: '/contact/book-a-consultation' },
        ]}
        eyebrow="Book a consultation"
        title="Bring us a real problem"
        lede="The most useful first conversation is a specific one. Tell us what your systems are getting in the way of — we'll come back with how we'd approach it."
      />
      <Section tone="cloud">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm intent="consultation" />
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <p className="eyebrow">What to expect</p>
            <ul className="mt-4 space-y-4 text-slate">
              {[
                'A reply within one business day.',
                'A first call focused on your operation, not a slide deck.',
                'An honest read on whether we\'re the right fit.',
              ].map((t, i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                  {t}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>
    </>
  );
}

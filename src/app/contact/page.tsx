import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { company, offices } from '@/lib/site-config';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Contact | GoExalt System',
    description:
      'Book a consultation, reach sales, or contact support. Get in touch with GoExalt System about Odoo, Salesforce, and custom systems work.',
  },
  '/contact',
);

const routes = [
  {
    href: '/contact/book-a-consultation',
    label: 'Book a consultation',
    body: 'A specific conversation about your operation and where systems are getting in the way. Best first step.',
  },
  {
    href: '/contact/sales',
    label: 'Sales',
    body: 'Scoping a project, pricing, or a proposal? Start here.',
  },
  {
    href: '/contact/support',
    label: 'Support',
    body: 'An existing engagement or a system that needs attention.',
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
        eyebrow="Contact"
        title="Start where it fits"
        lede="Three ways in, depending on what you need. All of them reach real people."
      />
      <Section tone="cloud">
        <ol className="border-t border-line-light">
          {routes.map((r, i) => (
            <li key={r.href} className="border-b border-line-light">
              <Link href={r.href} className="group grid grid-cols-12 items-baseline gap-4 py-8">
                <span className="col-span-2 font-serif text-2xl text-slate">{String(i + 1).padStart(2, '0')}</span>
                <div className="col-span-10 md:col-span-4">
                  <h2 className="row-underline inline text-2xl font-semibold text-ink group-hover:text-signal">
                    {r.label}
                  </h2>
                </div>
                <p className="col-span-12 mt-2 text-slate md:col-span-6 md:mt-0">{r.body}</p>
              </Link>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          <div>
            <p className="eyebrow">Sales</p>
            <a href={`mailto:${company.email.sales}`} className="mt-2 block text-ink underline decoration-signal underline-offset-4">
              {company.email.sales}
            </a>
          </div>
          <div>
            <p className="eyebrow">Support</p>
            <a href={`mailto:${company.email.support}`} className="mt-2 block text-ink underline decoration-signal underline-offset-4">
              {company.email.support}
            </a>
          </div>
          <div>
            <p className="eyebrow">Locations</p>
            <p className="mt-2 text-ink">{offices.map((o) => o.city).join(' · ')}</p>
          </div>
        </div>
      </Section>
    </>
  );
}

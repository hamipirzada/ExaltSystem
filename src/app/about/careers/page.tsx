import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { Section, SectionHeader } from '@/components/Section';
import { CTAStrip } from '@/components/blocks';
import { company } from '@/lib/site-config';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Careers | GoExalt System',
    description:
      'Work on real ERP, Salesforce, and full-stack systems with a senior team and one clear delivery method. Open roles and how we hire.',
  },
  '/about/careers',
);

export default function CareersPage() {
  return (
    <>
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
          { name: 'Careers', path: '/about/careers' },
        ]}
        eyebrow="Careers"
        title="Do the kind of work that shows up in a case study"
        lede="We hire people who would rather get a migration exactly right than ship something flashy that breaks at the next upgrade."
      />

      <Section tone="cloud">
        <SectionHeader eyebrow="What it's like" title="How we work" />
        <ul className="mt-8 space-y-5">
          {[
            'Small senior teams — you own real scope, not a slice of a ticket queue.',
            'One delivery method across disciplines, so you learn how the whole system fits together.',
            'Configuration and clean code valued over heroics and overrides.',
            'Direct contact with the operation you are building for.',
          ].map((p, i) => (
            <li key={i} className="flex gap-4 border-b border-line-light pb-5 text-lg text-ink-90">
              <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
              {p}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="stone">
        <SectionHeader eyebrow="Open roles" title="Where we're hiring" />
        <p className="mt-6 max-w-2xl text-slate">
          Current openings are being finalised. In the meantime we always want to hear from strong Odoo functional
          consultants, Salesforce developers, and MERN engineers.
          {/* TODO: wire to real ATS / roles feed. */}
        </p>
        <ul className="mt-8 divide-y divide-line-light border-y border-line-light">
          {[
            ['Odoo Functional Consultant', 'India / Remote'],
            ['Salesforce Developer & Administrator', 'India / US'],
            ['MERN Stack Developer', 'India / Remote'],
          ].map(([role, loc]) => (
            <li key={role} className="flex items-baseline justify-between gap-6 py-5">
              <span className="text-lg font-semibold text-ink">{role}</span>
              <span className="text-sm uppercase tracking-wide text-slate">{loc} · Expressions of interest</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-slate">
          Introduce yourself at{' '}
          <a href={`mailto:${company.email.careers}`} className="font-semibold text-ink underline decoration-signal underline-offset-4">
            {company.email.careers}
          </a>
          .
        </p>
      </Section>

      <CTAStrip title="Think you'd fit?" body="Tell us what you've built and what you'd rather never build again." href={`mailto:${company.email.careers}`} cta="Get in touch" />
    </>
  );
}

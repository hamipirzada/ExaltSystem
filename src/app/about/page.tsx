import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { Section, SectionHeader } from '@/components/Section';
import { CTAStrip } from '@/components/blocks';
import { ArrowLink } from '@/components/ui';
import { company } from '@/lib/site-config';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'About GoExalt System — Company & Operating Model',
    description:
      'A specialist systems integrator built around one idea: an ERP or CRM is an operations project first. Our operating model, approach, and where we work.',
  },
  '/about',
);

/**
 * About/Company — owns the full company story. The homepage hero references
 * positioning only and does not restate this (Section 0, rule 2).
 */
export default function AboutPage() {
  return (
    <>
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
        eyebrow="About"
        title="A systems firm that starts with the operation, not the software"
        serif
      />

      <Section tone="cloud">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="measure text-xl leading-relaxed text-ink-90">
              GoExalt System exists because most ERP and CRM disappointment traces back to the same mistake: treating a
              platform rollout as a software installation instead of a decision about how a business will run. We work the
              other way around — the process comes first, and the configuration follows it.
            </p>
            <p className="measure mt-6 text-xl leading-relaxed text-ink-90">
              That discipline is what lets us do the harder, less glamorous work well: rescuing an over-customized Odoo
              instance, migrating years of transactions without breaking a single balance, or taking over an environment
              someone else built and making it calm again.
            </p>
          </div>
          <aside className="lg:col-span-4">
            <dl className="space-y-6 border-l border-line-light pl-8">
              <div>
                <dt className="eyebrow">Team</dt>
                <dd className="mt-1 text-lg text-ink">{company.headcount.value} specialists</dd>
              </div>
              <div>
                <dt className="eyebrow">Founded</dt>
                <dd className="mt-1 text-lg text-ink">{company.founded.value}</dd>
              </div>
              <div>
                <dt className="eyebrow">Headquarters</dt>
                <dd className="mt-1 text-lg text-ink">Ellicott City, Maryland</dd>
              </div>
              <div>
                <dt className="eyebrow">Delivery</dt>
                <dd className="mt-1 text-lg text-ink">India &amp; United States</dd>
                <dd className="mt-1">
                  <ArrowLink href="/about/locations">See locations</ArrowLink>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </Section>

      <Section tone="stone">
        <SectionHeader eyebrow="Operating model" title="How we're set up to work" />
        <ol className="mt-10 border-t border-line-light">
          {[
            ['Senior by default', 'You work with the people who scope the project, not a bench that rotates after the sale.'],
            ['One method across disciplines', 'Odoo, Salesforce, web, and mobile all run through the same six-phase delivery so the pieces integrate.'],
            ['Configuration over code', 'We prefer configuration and tightly-scoped modules to invasive overrides, so your system stays upgradeable.'],
            ['Reconciliation-led', 'Risky work — migrations, integrations, cutovers — is planned backwards from what must balance.'],
          ].map(([title, body], i) => (
            <li key={i} className="grid gap-4 border-b border-line-light py-8 md:grid-cols-12 md:gap-8">
              <div className="flex items-baseline gap-4 md:col-span-5">
                <span className="font-serif text-2xl text-slate">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-xl font-semibold text-ink">{title}</h3>
              </div>
              <p className="text-slate md:col-span-7">{body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="cloud">
        <div className="flex flex-wrap gap-x-10 gap-y-4">
          <ArrowLink href="/about/leadership">Leadership</ArrowLink>
          <ArrowLink href="/about/team">Team</ArrowLink>
          <ArrowLink href="/about/careers">Careers</ArrowLink>
          <ArrowLink href="/about/locations">Locations</ArrowLink>
        </div>
      </Section>

      <CTAStrip title="Prefer to judge us by the work?" body="Bring a real problem to the first conversation." />
    </>
  );
}

import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { TeamList, CTAStrip } from '@/components/blocks';
import { team } from '@/content/team';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Team | GoExalt System',
    description:
      'The functional consultants, developers, and engineers who deliver GoExalt System engagements — Odoo, Salesforce, MERN, and infrastructure.',
  },
  '/about/team',
);

export default function TeamPage() {
  return (
    <>
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
          { name: 'Team', path: '/about/team' },
        ]}
        eyebrow="Team"
        title="The specialists on your project"
        lede="Functional consultants, full-stack and Salesforce developers, and infrastructure engineers — the same people across the life of an engagement."
      />
      <Section tone="cloud">
        <TeamList people={team} />
      </Section>
      <CTAStrip title="Like how this team is put together?" body="We're always glad to talk to people who care about the same things." href="/about/careers" cta="See careers" />
    </>
  );
}

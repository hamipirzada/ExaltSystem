import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { TeamList, CTAStrip } from '@/components/blocks';
import { leadership } from '@/content/team';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Leadership | GoExalt System',
    description: 'The people accountable for delivery and operations at GoExalt System.',
  },
  '/about/leadership',
);

export default function LeadershipPage() {
  return (
    <>
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
          { name: 'Leadership', path: '/about/leadership' },
        ]}
        eyebrow="Leadership"
        title="Accountable for the work"
        lede="The people who own delivery and operations — and who stay involved from scope through support."
      />
      <Section tone="cloud">
        <TeamList people={leadership} />
      </Section>
      <CTAStrip title="Want to talk to someone senior?" body="You will — from the first conversation." />
    </>
  );
}

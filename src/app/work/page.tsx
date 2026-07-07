import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { Section, SectionHeader } from '@/components/Section';
import { CaseStudyIndex, CTAStrip } from '@/components/blocks';
import { ArrowLink } from '@/components/ui';
import { caseStudies } from '@/content/case-studies';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Work — Case Studies & Accelerators | GoExalt System',
    description:
      'Selected Odoo, integration, and custom-systems projects, plus the modules and accelerators we build from. Case detail is being confirmed with clients.',
  },
  '/work',
);

export default function WorkPage() {
  return (
    <>
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
        ]}
        eyebrow="Work"
        title="Projects, and the accelerators behind them"
        lede="A view of the problems we take on, told through what changed. For the reusable modules we ship, see accelerators."
      />
      <Section tone="cloud">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader eyebrow="Case studies" title="Told through what changed" />
          <ArrowLink href="/work/modules">Modules & accelerators</ArrowLink>
        </div>
        <div className="mt-10">
          <CaseStudyIndex items={caseStudies} />
        </div>
      </Section>
      <CTAStrip title="Recognise your own project in one of these?" body="Let's talk about yours." />
    </>
  );
}

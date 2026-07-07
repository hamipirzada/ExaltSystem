import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/PageHeader';
import { Section, SectionHeader } from '@/components/Section';
import { RelatedLinks, CTAStrip } from '@/components/blocks';
import { getIndustry, industrySlugs } from '@/content/industries';
import { getService } from '@/content/services';
import { getCaseStudy } from '@/content/case-studies';
import { buildMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return industrySlugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const industry = getIndustry(params.slug);
  if (!industry) return {};
  return buildMetadata(industry.seo, `/solutions/${industry.slug}`);
}

export default function IndustryPage({ params }: { params: { slug: string } }) {
  const industry = getIndustry(params.slug);
  if (!industry) notFound();

  const serviceLinks = industry.relevantServices
    .map((slug) => getService(slug))
    .filter(Boolean)
    .map((s) => ({ label: s!.title, href: `/services/${s!.slug}` }));
  const caseLinks = industry.relatedCaseStudies
    .map((slug) => getCaseStudy(slug))
    .filter(Boolean)
    .map((c) => ({ label: c!.theme, href: `/work/case-studies/${c!.slug}` }));

  return (
    <>
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Solutions', path: '/solutions' },
          { name: industry.title, path: `/solutions/${industry.slug}` },
        ]}
        eyebrow={`Solutions · ${industry.letter}`}
        title={industry.title}
        lede={industry.summary}
      />

      <Section tone="cloud">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeader eyebrow="What gets in the way" title="The challenges we see" />
            <ul className="mt-8 space-y-5">
              {industry.challenges.map((c, i) => (
                <li key={i} className="flex gap-4 border-b border-line-light pb-5 text-lg text-ink-90">
                  <span className="font-serif text-xl text-signal">{String(i + 1).padStart(2, '0')}</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeader eyebrow="How we approach it" title="What we do about it" />
            <ul className="mt-8 space-y-5">
              {industry.approach.map((a, i) => (
                <li key={i} className="flex gap-4 border-b border-line-light pb-5 text-lg text-ink-90">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="stone">
        <div className="grid gap-12 md:grid-cols-2">
          <RelatedLinks title="Relevant services" links={serviceLinks} />
          {caseLinks.length > 0 && <RelatedLinks title="Related work" links={caseLinks} />}
        </div>
      </Section>

      <CTAStrip title={`Running ${industry.title.toLowerCase()} on systems that fight you?`} body="Let's talk about how it should work instead." />
    </>
  );
}

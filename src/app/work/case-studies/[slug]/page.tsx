import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/PageHeader';
import { Section, SectionHeader } from '@/components/Section';
import { MetricsStrip, Timeline, TestimonialBlock, CTAStrip, RelatedLinks } from '@/components/blocks';
import { ScreenshotGallery } from '@/components/ScreenshotGallery';
import { Tag } from '@/components/ui';
import { getCaseStudy, caseStudySlugs } from '@/content/case-studies';
import { getService } from '@/content/services';
import { buildMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const cs = getCaseStudy(params.slug);
  if (!cs) return {};
  return buildMetadata(cs.seo, `/work/case-studies/${cs.slug}`);
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const cs = getCaseStudy(params.slug);
  if (!cs) notFound();
  const service = getService(cs.relatedService);

  return (
    <>
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
          { name: cs.theme, path: `/work/case-studies/${cs.slug}` },
        ]}
        eyebrow={cs.theme}
        title={cs.title}
      />

      {/* Metrics */}
      <Section tone="ink">
        <MetricsStrip metrics={cs.metricHeadline} dark />
        <p className="mt-6 text-xs text-cloud/50">{cs.clientType}</p>
      </Section>

      {/* Challenge + context */}
      <Section tone="cloud">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeader eyebrow="Challenge" title="The problem" />
            <p className="mt-6 text-xl leading-relaxed text-ink-90 measure">{cs.challenge}</p>
          </div>
          <div>
            <SectionHeader eyebrow="Context" title="Operational reality" />
            <p className="mt-6 text-xl leading-relaxed text-ink-90 measure">{cs.operationalContext}</p>
          </div>
        </div>
      </Section>

      {/* Solution architecture + stack */}
      <Section tone="stone">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader eyebrow="Solution" title="What we built" />
            <ol className="mt-8 border-t border-line-light">
              {cs.solutionArchitecture.map((s, i) => (
                <li key={i} className="flex gap-4 border-b border-line-light py-5 text-lg text-ink-90">
                  <span className="font-serif text-xl text-signal">{String(i + 1).padStart(2, '0')}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="eyebrow">Stack & modules</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {cs.stack.map((s) => (
                <li key={s}>
                  <Tag>{s}</Tag>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Timeline + before/after */}
      <Section tone="cloud">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeader eyebrow="Timeline" title="How it ran" />
            <div className="mt-8">
              <Timeline steps={cs.timeline.map((t) => ({ title: t.phase, detail: t.detail }))} />
            </div>
          </div>
          <div>
            <SectionHeader eyebrow="Before / after" title="What changed" />
            <ul className="mt-8 divide-y divide-line-light border-y border-line-light">
              {cs.beforeAfter.map((b, i) => (
                <li key={i} className="grid gap-3 py-6 sm:grid-cols-2 sm:gap-8">
                  <p className="text-slate line-through decoration-signal/50">{b.before}</p>
                  <p className="font-medium text-ink">{b.after}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Gallery */}
      <Section tone="ink">
        <SectionHeader eyebrow="Screens" title="A look inside" dark />
        <div className="mt-10 max-w-4xl">
          <ScreenshotGallery images={cs.gallery} />
        </div>
      </Section>

      {/* Testimonial — only renders if verified */}
      {cs.testimonial?.verified && (
        <Section tone="stone">
          <TestimonialBlock testimonial={cs.testimonial} />
        </Section>
      )}

      {service && (
        <Section tone="cloud">
          <RelatedLinks
            title="The discipline behind this"
            links={[{ label: service.title, href: `/services/${service.slug}` }]}
          />
        </Section>
      )}

      <CTAStrip title="Have a similar project?" body="Tell us where your operation is losing time, and we'll scope it." cta="Discuss a similar project" />
    </>
  );
}

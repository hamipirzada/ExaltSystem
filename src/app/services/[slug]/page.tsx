import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/PageHeader';
import { Section, SectionHeader } from '@/components/Section';
import { Timeline, RelatedLinks, CTAStrip } from '@/components/blocks';
import { FAQ } from '@/components/FAQ';
import { JsonLd } from '@/components/JsonLd';
import { getService, serviceSlugs, services } from '@/content/services';
import { getIndustry } from '@/content/industries';
import { getCaseStudy } from '@/content/case-studies';
import { buildMetadata, faqJsonLd } from '@/lib/seo';

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getService(params.slug);
  if (!service) return {};
  return buildMetadata(service.seo, `/services/${service.slug}`);
}

const delivery = [
  { title: 'Discover', detail: 'Map the operation and agree what must be true at the end.' },
  { title: 'Solution design', detail: 'Configuration vs. custom, and the system of record for each entity.' },
  { title: 'Build', detail: 'Configure and develop against documented process maps.' },
  { title: 'Integration', detail: 'Connect surrounding systems with reconciliation and failure handling.' },
  { title: 'UAT & training', detail: 'Validate against the reconciliation targets; train the operators.' },
  { title: 'Go-live & support', detail: 'Staged cutover, then steady improvement.' },
];

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) notFound();

  const industryLinks = service.relatedIndustries
    .map((slug) => getIndustry(slug))
    .filter(Boolean)
    .map((i) => ({ label: i!.title, href: `/solutions/${i!.slug}` }));
  const caseLinks = service.relatedCaseStudies
    .map((slug) => getCaseStudy(slug))
    .filter(Boolean)
    .map((c) => ({ label: c!.theme, href: `/work/case-studies/${c!.slug}` }));

  // Sibling services for cross-linking (no repeated copy — links only).
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      {service.faqs.length > 0 && <JsonLd data={faqJsonLd(service.faqs)} />}

      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
        eyebrow={`${service.index} · ${service.eyebrow}`}
        title={service.title}
      />

      {/* Intro — owned by this page */}
      <Section tone="cloud">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {service.intro.map((p, i) => (
              <p
                key={i}
                className={`measure text-xl leading-relaxed text-ink-90 ${i > 0 ? 'mt-6' : ''}`}
              >
                {p}
              </p>
            ))}
          </div>
          <div className="lg:col-span-4">
            <p className="eyebrow">Outcomes</p>
            <ul className="mt-4 space-y-3">
              {service.outcomes.map((o, i) => (
                <li key={i} className="flex gap-3 text-slate">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Capabilities — alternating editorial rows, not cards */}
      <Section tone="stone">
        <SectionHeader eyebrow="Capabilities" title="What this covers" />
        <ol className="mt-10 border-t border-line-light">
          {service.capabilities.map((c, i) => (
            <li key={i} className="grid gap-4 border-b border-line-light py-8 md:grid-cols-12 md:gap-8">
              <div className="flex items-baseline gap-4 md:col-span-5">
                <span className="font-serif text-2xl text-slate">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-xl font-semibold text-ink">{c.title}</h3>
              </div>
              <p className="text-slate md:col-span-7">{c.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Proof points */}
      <Section tone="ink">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Evidence"
              title="Real work behind this"
              lede="Proof points drawn from delivered projects. Detailed case studies are being confirmed with clients."
              dark
            />
          </div>
          <ul className="lg:col-span-7">
            {service.proofPoints.map((p, i) => (
              <li key={i} className="flex gap-4 border-t border-line-dark py-5 first:border-t-0 first:pt-0 text-cloud/80">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Delivery method */}
      <Section tone="cloud">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="How we deliver"
              title="The same six phases, every time"
              lede="The method is what keeps a build upgradeable and a migration reversible."
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Timeline steps={delivery} />
          </div>
        </div>
      </Section>

      {/* FAQs */}
      {service.faqs.length > 0 && (
        <Section tone="stone">
          <SectionHeader eyebrow="Questions" title="Common questions" />
          <div className="mt-10 max-w-3xl">
            <FAQ items={service.faqs} />
          </div>
        </Section>
      )}

      {/* Cross-links */}
      <Section tone="cloud">
        <div className="grid gap-12 md:grid-cols-2">
          <RelatedLinks title="Where we apply it" links={industryLinks} />
          {caseLinks.length > 0 && <RelatedLinks title="Related work" links={caseLinks} />}
        </div>
        <div className="mt-12 border-t border-line-light pt-8">
          <RelatedLinks
            title="Other services"
            links={others.map((s) => ({ label: s.title, href: `/services/${s.slug}` }))}
          />
        </div>
      </Section>

      <CTAStrip
        title={`Have an ${service.title} project in mind?`}
        body="Tell us the operational problem, not the software wish-list. We'll take it from there."
      />
    </>
  );
}

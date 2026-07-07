import { Hero } from '@/components/Hero';
import { Section, SectionHeader } from '@/components/Section';
import {
  ProofBar,
  ServicesIndex,
  IndustryList,
  CaseStudyIndex,
  Timeline,
  ArticleIndex,
  CTAStrip,
} from '@/components/blocks';
import { RotatingTestimonial } from '@/components/RotatingTestimonial';
import { ArrowLink } from '@/components/ui';
import { services } from '@/content/services';
import { industries } from '@/content/industries';
import { caseStudies } from '@/content/case-studies';
import { modules } from '@/content/modules';
import { sortedArticles } from '@/content/articles';
import { leadership, team } from '@/content/team';
import { verifiedTestimonials } from '@/content/testimonials';
import { trustedClients } from '@/content/clients';
import { company } from '@/lib/site-config';
import Link from 'next/link';

/**
 * Homepage — persuasion sequence per Section 4:
 * Hero → Proof → Services → Industries → Case studies → Modules → Delivery →
 * Team snapshot → Insights → CTA. Copy here is unique to the homepage; deeper
 * pages own their full descriptions (Section 0, rule 2).
 */
const delivery = [
  { title: 'Discover', detail: 'Map the real operation before touching software.' },
  { title: 'Solution design', detail: 'Decide configuration vs. custom, and the system of record.' },
  { title: 'Configuration / development', detail: 'Build against documented process maps, not defaults.' },
  { title: 'Integration', detail: 'Connect the surrounding systems with reconciliation designed in.' },
  { title: 'UAT & training', detail: 'Validate against what must balance; train the people who run it.' },
  { title: 'Go-live & support', detail: 'A staged cutover, then steady improvement — not a handover cliff.' },
];

export default function HomePage() {
  const featured = caseStudies.slice(0, 3);
  const snapshotPeople = [...leadership, ...team].slice(0, 4);

  return (
    <>
      <Hero
        eyebrow="Odoo · Salesforce · Full-stack systems"
        title={
          <>
            ERP, CRM, and custom systems <span className="text-signal">engineered for real operations.</span>
          </>
        }
        subhead={company.description}
        image={{
          src: '/images/placeholder-screenshot.svg',
          alt: 'Illustrative ERP dashboard',
          placeholder: true,
        }}
      />

      <ProofBar items={[]} logos={trustedClients} />

      {/* Services architecture */}
      <Section tone="cloud">
        <SectionHeader
          eyebrow="What we do"
          title="Seven disciplines, one delivery model"
          lede="We are a systems integrator, not a feature shop. Each discipline below is run by people who do it full-time — and they share one methodology so the pieces fit together."
        />
        <div className="mt-12">
          <ServicesIndex services={services} />
        </div>
      </Section>

      {/* Industry solutions */}
      <Section tone="stone">
        <SectionHeader
          eyebrow="Where we apply it"
          title="Built for the operation you actually run"
          lede="The same platforms behave very differently across industries. We start from the operational reality of yours."
        />
        <div className="mt-12">
          <IndustryList industries={industries} />
        </div>
      </Section>

      {/* Featured case studies */}
      <Section tone="cloud">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader eyebrow="Selected work" title="Projects, told through what changed" />
          <ArrowLink href="/work">All work</ArrowLink>
        </div>
        <div className="mt-10">
          <CaseStudyIndex items={featured} />
        </div>
      </Section>

      {/* Testimonial */}
      {verifiedTestimonials.length > 0 && (
        <Section tone="stone">
          <RotatingTestimonial testimonials={verifiedTestimonials} />
        </Section>
      )}

      {/* Modules & accelerators */}
      <Section tone="ink">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader
              eyebrow="Accelerators"
              title="Shipped modules we start from"
              lede="Where we have already solved a problem, you inherit the head start."
              dark
            />
            <div className="mt-8">
              <ArrowLink href="/work/modules" tone="light">
                All modules & accelerators
              </ArrowLink>
            </div>
          </div>
          <ul className="lg:col-span-8">
            {modules.slice(0, 4).map((m) => (
              <li key={m.slug} className="border-t border-line-dark py-6 first:border-t-0 first:pt-0">
                <div className="flex items-baseline gap-6">
                  <span className="font-serif text-2xl text-slate-light">{m.index}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-cloud">
                      {m.name}
                      {m.odooVersions && (
                        <span className="ml-3 text-xs font-normal uppercase tracking-widest text-slate-light">
                          Odoo {m.odooVersions.join('/')}
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-cloud/60">{m.summary}</p>
                  </div>
                </div>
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
              title="A method that keeps the core upgradeable"
              lede="Every engagement runs through the same six phases. The point of the method is that the risky moments are short, planned, and reversible."
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Timeline steps={delivery} />
          </div>
        </div>
      </Section>

      {/* Team snapshot */}
      <Section tone="stone">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Who you work with"
              title="Specialists, not a rotating bench"
              lede="A small senior team of functional consultants, developers, and engineers — the same people from discovery through support."
            />
            <div className="mt-8">
              <ArrowLink href="/about/team">Meet the team</ArrowLink>
            </div>
          </div>
          <ul className="lg:col-span-7">
            {snapshotPeople.map((p) => (
              <li key={p.slug} className="flex items-baseline justify-between gap-6 border-t border-line-light py-5 first:border-t-0 first:pt-0">
                <span className="text-lg font-semibold text-ink">{p.name}</span>
                <span className="text-right text-sm uppercase tracking-wide text-slate">{p.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Insights preview */}
      <Section tone="cloud">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader eyebrow="Insights" title="Field notes from the work" />
          <ArrowLink href="/insights">All insights</ArrowLink>
        </div>
        <div className="mt-10">
          <ArticleIndex items={sortedArticles.slice(0, 4)} />
        </div>
      </Section>

      <CTAStrip
        title="Tell us what your systems are getting in the way of."
        body="A short, specific conversation about your operation — no pitch deck."
      />
    </>
  );
}

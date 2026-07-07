import Link from 'next/link';
import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import { CountUp } from './CountUp';
import { ArrowLink } from './ui';
import { LogoMarquee } from './LogoMarquee';
import type { TrustedClient } from '@/content/clients';
import type { Article, CaseStudy, Industry, Service, TeamMember, Testimonial } from '@/lib/types';

/* ------------------------------------------------------------------ *
 * Proof / trust bar — an inline text strip, not a row of boxed tiles.
 * Optionally carries a second row of client logos in the same band so all
 * homepage trust signals live in one cohesive section (no repeated blocks).
 * ------------------------------------------------------------------ */
export function ProofBar({ items, logos }: { items: string[]; logos?: TrustedClient[] }) {
  const hasItems = items.length > 0;
  const hasLogos = !!logos && logos.length > 0;
  if (!hasItems && !hasLogos) return null;
  return (
    <div className="border-y border-line-light bg-stone">
      <div className="shell">
        {hasItems && (
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 py-5 text-sm text-slate">
            {items.map((item, i) => (
              <span key={i} className="flex items-center gap-8">
                {i > 0 && <span aria-hidden className="text-line-light">/</span>}
                <span>{item}</span>
              </span>
            ))}
          </div>
        )}
        {hasLogos && (
          <div className={hasItems ? 'border-t border-line-light py-6' : 'py-8'}>
            <LogoMarquee logos={logos!} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Services index — numbered editorial list ("01 Odoo ERP"), no cards.
 * ------------------------------------------------------------------ */
export function ServicesIndex({ services, summarised = true }: { services: Service[]; summarised?: boolean }) {
  return (
    <ol className="border-t border-line-light">
      {services.map((s) => (
        <li key={s.slug} className="border-b border-line-light">
          <Reveal>
            <Link
              href={`/services/${s.slug}`}
              className="group grid grid-cols-12 items-baseline gap-4 py-8 transition-colors md:py-10"
            >
              <span className="col-span-2 font-serif text-2xl text-slate md:text-3xl">{s.index}</span>
              <div className="col-span-10 md:col-span-6">
                <h3 className="row-underline inline text-2xl font-semibold text-ink group-hover:text-signal md:text-3xl">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm uppercase tracking-wide text-slate">{s.eyebrow}</p>
              </div>
              {summarised && (
                <p className="col-span-12 mt-2 text-slate md:col-span-4 md:mt-0 md:text-right md:text-sm">
                  {s.summary}
                </p>
              )}
            </Link>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ *
 * Industry list — lettered rows (A–F), visibly distinct from services.
 * ------------------------------------------------------------------ */
export function IndustryList({ industries }: { industries: Industry[] }) {
  return (
    <ul className="grid gap-px bg-line-light md:grid-cols-2">
      {industries.map((i) => (
        <li key={i.slug} className="bg-cloud">
          <Reveal>
            <Link href={`/solutions/${i.slug}`} className="group flex items-start gap-6 p-8 md:p-10">
              <span className="font-serif text-4xl leading-none text-signal">{i.letter}</span>
              <div>
                <h3 className="row-underline inline text-xl font-semibold text-ink group-hover:text-signal">
                  {i.title}
                </h3>
                <p className="mt-2 text-slate">{i.summary}</p>
              </div>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ *
 * Case study index — large single-column entries, hairline-separated,
 * each with a key metric in editorial type. Not a thumbnail grid.
 * ------------------------------------------------------------------ */
export function CaseStudyIndex({ items }: { items: CaseStudy[] }) {
  return (
    <ol className="border-t border-line-light">
      {items.map((c) => (
        <li key={c.slug} className="border-b border-line-light">
          <Reveal>
            <Link
              href={`/work/case-studies/${c.slug}`}
              className="group grid gap-6 py-12 md:grid-cols-12 md:gap-10"
            >
              <div className="md:col-span-8">
                <p className="eyebrow">{c.theme}</p>
                <h3 className="row-underline mt-4 inline text-2xl font-semibold text-ink group-hover:text-signal md:text-3xl">
                  {c.title}
                </h3>
                <p className="mt-4 max-w-2xl text-slate">{c.challenge}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-signal">
                  Read the case study
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
              <div className="md:col-span-4 md:border-l md:border-line-light md:pl-8">
                {c.metricHeadline.slice(0, 1).map((m, i) => (
                  <div key={i}>
                    <CountUp value={m.value} className="font-serif text-5xl text-signal" />
                    <p className="mt-2 text-sm text-slate">{m.label}</p>
                  </div>
                ))}
              </div>
            </Link>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ *
 * Delivery timeline — connected vertical sequence, not steps-in-boxes.
 * ------------------------------------------------------------------ */
export function Timeline({
  steps,
  dark = false,
}: {
  steps: { title: string; detail: string }[];
  dark?: boolean;
}) {
  return (
    <ol className="relative">
      <span
        aria-hidden
        className={`absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px ${dark ? 'bg-line-dark' : 'bg-line-light'}`}
      />
      {steps.map((s, i) => (
        <li key={i} className="relative grid grid-cols-[auto_1fr] gap-x-6 pb-10 last:pb-0">
          <span
            className={`relative z-10 mt-1.5 h-3.5 w-3.5 rounded-full border-2 ${
              dark ? 'border-signal bg-ink' : 'border-signal bg-cloud'
            }`}
            aria-hidden
          />
          <div>
            <p className={`text-2xs font-semibold uppercase tracking-widest ${dark ? 'text-slate-light' : 'text-slate'}`}>
              Step {String(i + 1).padStart(2, '0')}
            </p>
            <h3 className={`mt-1 text-xl font-semibold ${dark ? 'text-cloud' : 'text-ink'}`}>{s.title}</h3>
            <p className={`mt-1 ${dark ? 'text-cloud/60' : 'text-slate'}`}>{s.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ *
 * Metrics strip — large count-up numbers in serif, inline, not boxed.
 * ------------------------------------------------------------------ */
export function MetricsStrip({
  metrics,
  dark = false,
}: {
  metrics: { value: string; label: string }[];
  dark?: boolean;
}) {
  const cols =
    metrics.length >= 4 ? 'lg:grid-cols-4' : metrics.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2';
  return (
    <dl className={`grid gap-8 sm:grid-cols-2 ${cols}`}>
      {metrics.map((m, i) => (
        <div key={i} className={i > 0 ? `sm:border-l sm:pl-8 ${dark ? 'sm:border-line-dark' : 'sm:border-line-light'}` : ''}>
          <dt className="sr-only">{m.label}</dt>
          <CountUp value={m.value} className={`font-serif text-5xl md:text-6xl ${dark ? 'text-cloud' : 'text-ink'}`} />
          <dd className={`mt-3 text-sm ${dark ? 'text-cloud/60' : 'text-slate'}`}>{m.label}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ------------------------------------------------------------------ *
 * Testimonial — single large full-width quote. Verified content only;
 * renders nothing if the quote is not verified.
 * ------------------------------------------------------------------ */
export function TestimonialBlock({ testimonial }: { testimonial?: Testimonial }) {
  if (!testimonial || !testimonial.verified) return null;
  return (
    <figure className="mx-auto max-w-4xl text-center">
      <blockquote className="font-serif text-3xl leading-snug text-ink md:text-4xl">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-8 text-sm text-slate">
        <span className="font-semibold text-ink">{testimonial.attribution}</span>
        {testimonial.role && <> · {testimonial.role}</>}
        {testimonial.company && <>, {testimonial.company}</>}
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ *
 * Team list — running list / alternating rows, not headshot tiles.
 * (Photos are placeholders; see team content notes.)
 * ------------------------------------------------------------------ */
export function TeamList({ people }: { people: TeamMember[] }) {
  return (
    <ul className="divide-y divide-line-light border-y border-line-light">
      {people.map((p) => (
        <li key={p.slug} className="grid gap-2 py-6 md:grid-cols-12 md:items-baseline md:gap-6">
          <p className="text-lg font-semibold text-ink md:col-span-3">{p.name}</p>
          <p className="text-sm uppercase tracking-wide text-signal md:col-span-4">{p.role}</p>
          <p className="text-slate md:col-span-5">{p.bio}</p>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ *
 * Article index — magazine-style text rows, not thumbnail cards.
 * ------------------------------------------------------------------ */
export function ArticleIndex({ items }: { items: Article[] }) {
  return (
    <ol className="border-t border-line-light">
      {items.map((a) => (
        <li key={a.slug} className="border-b border-line-light">
          <Reveal>
            <Link href={`/insights/${a.slug}`} className="group grid gap-2 py-8 md:grid-cols-12 md:gap-6">
              <div className="text-sm text-slate md:col-span-3">
                <time dateTime={a.date}>
                  {new Date(a.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                </time>
                <span className="mx-2" aria-hidden>·</span>
                {a.readingTime}
              </div>
              <div className="md:col-span-9">
                <h3 className="row-underline inline text-xl font-semibold text-ink group-hover:text-signal md:text-2xl">
                  {a.title}
                </h3>
                <p className="mt-2 max-w-2xl text-slate">{a.dek}</p>
              </div>
            </Link>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ *
 * CTA strip — full-width band.
 * ------------------------------------------------------------------ */
export function CTAStrip({
  title,
  body,
  href = '/contact/book-a-consultation',
  cta = 'Book a consultation',
}: {
  title: ReactNode;
  body?: string;
  href?: string;
  cta?: string;
}) {
  return (
    <section className="bg-signal">
      <div className="shell flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl leading-tight text-white md:text-4xl">{title}</h2>
          {body && <p className="mt-3 text-white/80">{body}</p>}
        </div>
        <Link
          href={href}
          className="inline-flex shrink-0 items-center gap-2 bg-white px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-cloud"
        >
          {cta}
          <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Related links row — used to cross-link services ↔ industries ↔ work.
 * ------------------------------------------------------------------ */
export function RelatedLinks({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  if (!links.length) return null;
  return (
    <div>
      <p className="eyebrow">{title}</p>
      <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <ArrowLink href={l.href}>{l.label}</ArrowLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

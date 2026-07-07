import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { services } from '@/content/services';
import { industries } from '@/content/industries';
import { caseStudies } from '@/content/case-studies';
import { sortedArticles } from '@/content/articles';
import { legalDocuments } from '@/content/legal';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata(
  { title: 'Sitemap | GoExalt System', description: 'A human-readable index of every page on the GoExalt System website.' },
  '/sitemap',
);

function Group({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="eyebrow">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-slate transition-colors hover:text-signal">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HtmlSitemapPage() {
  return (
    <>
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Sitemap', path: '/sitemap' },
        ]}
        eyebrow="Sitemap"
        title="Everything, in one place"
      />
      <Section tone="cloud">
        <div className="grid gap-12 md:grid-cols-3">
          <Group
            title="Main"
            links={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: 'Solutions', href: '/solutions' },
              { label: 'Work', href: '/work' },
              { label: 'Modules & Accelerators', href: '/work/modules' },
              { label: 'About', href: '/about' },
              { label: 'Leadership', href: '/about/leadership' },
              { label: 'Team', href: '/about/team' },
              { label: 'Careers', href: '/about/careers' },
              { label: 'Locations', href: '/about/locations' },
              { label: 'Insights', href: '/insights' },
              { label: 'Contact', href: '/contact' },
              { label: 'Book a consultation', href: '/contact/book-a-consultation' },
              { label: 'Sales', href: '/contact/sales' },
              { label: 'Support', href: '/contact/support' },
            ]}
          />
          <Group title="Services" links={services.map((s) => ({ label: s.title, href: `/services/${s.slug}` }))} />
          <Group title="Solutions" links={industries.map((i) => ({ label: i.title, href: `/solutions/${i.slug}` }))} />
          <Group title="Case studies" links={caseStudies.map((c) => ({ label: c.theme, href: `/work/case-studies/${c.slug}` }))} />
          <Group title="Insights" links={sortedArticles.map((a) => ({ label: a.title, href: `/insights/${a.slug}` }))} />
          <Group title="Legal" links={legalDocuments.map((d) => ({ label: d.title, href: `/legal/${d.slug}` }))} />
        </div>
      </Section>
    </>
  );
}

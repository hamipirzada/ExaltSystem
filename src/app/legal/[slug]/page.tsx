import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { ProseBody } from '@/components/ProseBody';
import { getLegalDocument, legalSlugs } from '@/content/legal';
import { buildMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return legalSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const doc = getLegalDocument(params.slug);
  if (!doc) return {};
  return buildMetadata(doc.seo, `/legal/${doc.slug}`);
}

export default function LegalPage({ params }: { params: { slug: string } }) {
  const doc = getLegalDocument(params.slug);
  if (!doc) notFound();
  return (
    <>
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Legal', path: '/legal/privacy-policy' },
          { name: doc.title, path: `/legal/${doc.slug}` },
        ]}
        eyebrow="Legal"
        title={doc.title}
        lede={`Last updated ${new Date(doc.updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}. Template copy — pending legal review.`}
      />
      <Section tone="cloud">
        <ProseBody blocks={doc.body} />
      </Section>
    </>
  );
}

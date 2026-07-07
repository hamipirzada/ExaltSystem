import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { CTAStrip } from '@/components/blocks';
import { OfficeList } from '@/components/OfficeList';
import { JsonLd } from '@/components/JsonLd';
import { offices } from '@/lib/site-config';
import { buildMetadata, officeJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Locations | GoExalt System',
    description:
      'GoExalt System is headquartered in Ellicott City, Maryland, with a delivery center in Pune, India.',
  },
  '/about/locations',
);

/**
 * Locations — the Ellicott City, Maryland HQ and the Pune, India delivery center.
 */
export default function LocationsPage() {
  const jsonLd = officeJsonLd();
  return (
    <>
      {jsonLd.length > 0 && <JsonLd data={jsonLd} />}
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
          { name: 'Locations', path: '/about/locations' },
        ]}
        eyebrow="Locations"
        title="Where the work happens"
        lede="Headquartered in Ellicott City, Maryland, with our delivery center in Pune, India — so clients get a US point of contact and a full delivery team behind it."
      />
      <Section tone="cloud">
        <OfficeList offices={offices} />
      </Section>
      <CTAStrip title="Prefer to meet?" body="We're glad to arrange time in person or online." />
    </>
  );
}

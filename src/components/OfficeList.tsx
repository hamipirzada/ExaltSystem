import type { Office } from '@/lib/site-config';

const kindLabel: Record<Office['kind'], string> = {
  'delivery-hq': 'Delivery Center',
  'registered-hq': 'Headquarters',
  'sales-office': 'Sales Office',
};

/** Office list — address blocks as text, hairline-separated, not location tiles. */
export function OfficeList({ offices }: { offices: Office[] }) {
  return (
    <ul className="divide-y divide-line-light border-y border-line-light">
      {offices.map((o) => (
        <li key={o.id} className="grid gap-4 py-8 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-4">
            <p className="eyebrow">{kindLabel[o.kind]}</p>
            <p className="mt-2 text-xl font-semibold text-ink">
              {o.city}, {o.country}
            </p>
          </div>
          <div className="text-slate md:col-span-8">
            <address className="not-italic">
              {o.addressLines.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
              <div>
                {o.region}
                {o.region && ', '}
                {o.country}
              </div>
            </address>
          </div>
        </li>
      ))}
    </ul>
  );
}

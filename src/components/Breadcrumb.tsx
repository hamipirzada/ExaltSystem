import Link from 'next/link';
import { JsonLd } from './JsonLd';
import { breadcrumbJsonLd } from '@/lib/seo';

export function Breadcrumb({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <nav aria-label="Breadcrumb" className="text-xs text-slate">
        <ol className="flex flex-wrap items-center gap-2">
          {trail.map((t, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={t.path} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className="text-ink">
                    {t.name}
                  </span>
                ) : (
                  <Link href={t.path} className="transition-colors hover:text-signal">
                    {t.name}
                  </Link>
                )}
                {!last && <span aria-hidden>/</span>}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

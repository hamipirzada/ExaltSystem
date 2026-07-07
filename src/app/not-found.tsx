import Link from 'next/link';
import { ButtonLink } from '@/components/ui';

export default function NotFound() {
  return (
    <div className="shell flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-serif text-5xl leading-tight text-ink md:text-6xl">
        This page has moved on.
      </h1>
      <p className="mt-5 max-w-md text-lg text-slate">
        The page you were after isn&apos;t here. It may have been renamed, or the link may be out of date.
      </p>
      <div className="mt-9 flex flex-wrap gap-4">
        <ButtonLink href="/">Back home</ButtonLink>
        <ButtonLink href="/sitemap" variant="secondary">
          View sitemap
        </ButtonLink>
      </div>
    </div>
  );
}

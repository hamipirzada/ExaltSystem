import Link from 'next/link';
import type { ReactNode } from 'react';

/**
 * Small shared UI atoms. Buttons are flat (no elevation) to stay editorial.
 */
export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className = '',
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'reverse';
  className?: string;
}) {
  const base =
    'inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold transition-colors duration-300 ease-editorial focus-visible:outline-signal';
  const styles: Record<string, string> = {
    primary: 'bg-signal text-white hover:bg-signal-deep',
    secondary: 'border border-line-light text-ink hover:border-ink hover:bg-ink hover:text-cloud',
    ghost: 'text-ink hover:text-signal',
    reverse: 'bg-cloud text-ink hover:bg-white',
  };
  return (
    <Link href={href} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </Link>
  );
}

/** Inline text arrow that nudges on hover (no box). */
export function ArrowLink({
  href,
  children,
  className = '',
  tone = 'dark',
}: {
  href: string;
  children: ReactNode;
  className?: string;
  /** dark = ink text for light backgrounds; light = cloud text for dark sections. */
  tone?: 'dark' | 'light';
}) {
  const color =
    tone === 'light' ? 'text-cloud hover:text-signal-soft' : 'text-ink hover:text-signal';
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${color} ${className}`}
    >
      {children}
      <span
        aria-hidden
        className="transition-transform duration-300 ease-editorial group-hover:translate-x-1"
      >
        →
      </span>
    </Link>
  );
}

/** Inline tag/label — text with a leading marker, not a boxed chip (Section 8). */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate">
      <span aria-hidden className="h-1 w-1 rounded-full bg-signal" />
      {children}
    </span>
  );
}

/** Left-rule callout block (allowed; a full box is banned — Section 8). */
export function Callout({ children }: { children: ReactNode }) {
  return <div className="callout my-8 text-lg leading-relaxed">{children}</div>;
}

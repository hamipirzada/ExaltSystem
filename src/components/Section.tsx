import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

type Tone = 'cloud' | 'stone' | 'ink' | 'graphite';

const toneClass: Record<Tone, string> = {
  cloud: 'bg-cloud text-ink',
  stone: 'bg-stone text-ink',
  ink: 'bg-ink text-cloud',
  graphite: 'bg-graphite text-cloud',
};

/**
 * A full-width section band. Alternate tones down a page to give the scroll
 * rhythm (Section 3). Dark tones flip the hairline colour automatically.
 */
export function Section({
  children,
  tone = 'cloud',
  className = '',
  id,
  as: Tag = 'section',
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  id?: string;
  as?: 'section' | 'div';
}) {
  const dark = tone === 'ink' || tone === 'graphite';
  return (
    <Tag id={id} className={`${toneClass[tone]} ${dark ? 'is-dark' : ''} ${className}`}>
      <div className="shell py-section">{children}</div>
    </Tag>
  );
}

/** Eyebrow + heading + optional lede, with an optional serif statement style. */
export function SectionHeader({
  eyebrow,
  title,
  lede,
  serif = false,
  align = 'left',
  dark = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  serif?: boolean;
  align?: 'left' | 'center';
  dark?: boolean;
}) {
  return (
    <header className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && (
        <p className={`eyebrow ${dark ? 'text-slate-light' : ''}`}>
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-4 ${
          serif
            ? 'font-serif text-4xl font-normal leading-tight md:text-5xl'
            : 'text-3xl font-semibold md:text-4xl'
        }`}
      >
        {title}
      </h2>
      {lede && (
        <p className={`mt-5 text-lg leading-relaxed measure ${dark ? 'text-cloud/70' : 'text-slate'}`}>
          {lede}
        </p>
      )}
    </header>
  );
}

export { Reveal };

import Image from 'next/image';
import type { TrustedClient } from '@/content/clients';

/**
 * Trusted-by logo marquee. Plain images in a row — no bordered/background tiles
 * (Section 8, no-cards rule). Greyscale + reduced opacity at rest, full colour on
 * hover. Motion, pause-on-hover, and reduced-motion behaviour are handled in CSS
 * (see globals.css .marquee) so there is no client-side JS or hydration branch.
 *
 * The logo set is rendered twice; the CSS translates the track by -50% for a
 * seamless loop. The second copy is aria-hidden and marked `.marquee__dup` so it
 * collapses to a single static row under prefers-reduced-motion.
 */
export function LogoMarquee({ logos }: { logos: TrustedClient[] }) {
  const sequence = [...logos, ...logos];
  return (
    <div className="marquee" role="group" aria-label="Trusted by">
      <ul className="marquee__track">
        {sequence.map((c, i) => {
          const isDup = i >= logos.length;
          return (
            <li
              key={`${c.name}-${i}`}
              className={`marquee__item${isDup ? ' marquee__dup' : ''}`}
              aria-hidden={isDup || undefined}
            >
              <Image
                src={c.logo}
                alt={isDup ? '' : c.name}
                width={c.width}
                height={c.height}
                className="h-8 w-auto object-contain opacity-60 grayscale transition duration-300 ease-editorial hover:opacity-100 hover:grayscale-0 md:h-9"
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

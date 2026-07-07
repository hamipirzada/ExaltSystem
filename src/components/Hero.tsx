import { Reveal } from './Reveal';
import { ButtonLink } from './ui';
import { BrowserFrame } from './Media';
import type { ImageRef } from '@/lib/types';

/**
 * Homepage hero — split composition: headline/subhead one side, product-dashboard
 * crop the other (Section 4). No stock photography; a labelled placeholder shot.
 */
export function Hero({
  eyebrow,
  title,
  subhead,
  image,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subhead: string;
  image: ImageRef;
}) {
  return (
    <section className="border-b border-line-light bg-cloud">
      <div className="shell grid items-center gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate">{subhead}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href="/contact/book-a-consultation">Book a consultation</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                Explore services
              </ButtonLink>
            </div>
          </Reveal>
        </div>
        <div className="lg:col-span-6">
          <Reveal delay={0.1}>
            <BrowserFrame image={image} priority caption="Illustrative product dashboard." />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

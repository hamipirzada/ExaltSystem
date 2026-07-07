import Image from 'next/image';
import type { ImageRef } from '@/lib/types';

/**
 * Product screenshot inside clean browser chrome (Section 3). Placeholder assets
 * are labelled so they can never be mistaken for a real product shot.
 */
export function BrowserFrame({
  image,
  caption,
  priority = false,
}: {
  image: ImageRef;
  caption?: string;
  priority?: boolean;
}) {
  return (
    <figure className="overflow-hidden bg-graphite">
      <div className="flex items-center gap-2 border-b border-line-dark px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-signal" aria-hidden />
        <span className="h-2.5 w-2.5 rounded-full bg-slate" aria-hidden />
        <span className="h-2.5 w-2.5 rounded-full bg-slate" aria-hidden />
        {image.placeholder && (
          <span className="ml-3 text-2xs uppercase tracking-widest text-slate-light">
            Placeholder
          </span>
        )}
      </div>
      <div className="relative aspect-[16/10] w-full">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 60vw"
          className="object-cover"
        />
      </div>
      {caption && (
        <figcaption className="border-t border-line-dark px-4 py-3 text-xs text-cloud/50">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** A plain framed image (no browser chrome). */
export function Frame({ image, priority = false }: { image: ImageRef; priority?: boolean }) {
  return (
    <div className="relative aspect-[3/2] w-full overflow-hidden bg-graphite">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
      {image.placeholder && (
        <span className="absolute left-3 top-3 bg-ink/70 px-2 py-1 text-2xs uppercase tracking-widest text-cloud/70">
          Placeholder
        </span>
      )}
    </div>
  );
}

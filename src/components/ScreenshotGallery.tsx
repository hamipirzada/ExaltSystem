'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { ImageRef } from '@/lib/types';

/**
 * Sequence of framed screenshots with a lightbox (Section 8) — full-bleed single
 * images in sequence, not a thumbnail grid. Esc/arrows/overlay-click close/navigate.
 */
export function ScreenshotGallery({ images }: { images: ImageRef[] }) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') setActive((a) => (a === null ? null : (a + 1) % images.length));
      if (e.key === 'ArrowLeft') setActive((a) => (a === null ? null : (a - 1 + images.length) % images.length));
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active, images.length]);

  if (!images.length) return null;

  return (
    <div className="space-y-6">
      {images.map((img, i) => (
        <button
          key={i}
          type="button"
          onClick={() => setActive(i)}
          className="group relative block aspect-[16/10] w-full overflow-hidden bg-graphite"
          aria-label={`View larger: ${img.alt}`}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="(max-width: 768px) 100vw, 70vw"
            className="object-cover transition-opacity duration-300 group-hover:opacity-90"
          />
          {img.placeholder && (
            <span className="absolute left-3 top-3 bg-ink/70 px-2 py-1 text-2xs uppercase tracking-widest text-cloud/70">
              Placeholder
            </span>
          )}
        </button>
      ))}

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot viewer"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/90 p-6"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            className="absolute right-6 top-6 text-2xl text-cloud"
            aria-label="Close"
            onClick={() => setActive(null)}
          >
            ×
          </button>
          <div className="relative max-h-[85vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={images[active].src}
              alt={images[active].alt}
              width={images[active].width ?? 1200}
              height={images[active].height ?? 750}
              className="h-auto w-full object-contain"
            />
            <p className="mt-3 text-center text-sm text-cloud/60">{images[active].alt}</p>
          </div>
        </div>
      )}
    </div>
  );
}

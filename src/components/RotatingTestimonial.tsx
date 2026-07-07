'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { Testimonial } from '@/lib/types';

/**
 * Single large rotating quote block (spec Section 8) — full width, no boxes.
 * Renders verified testimonials only. Auto-advances slowly; pauses on hover/focus.
 * Under prefers-reduced-motion it shows the first quote statically (no rotation,
 * no fade). Dots let keyboard users move between quotes.
 */
export function RotatingTestimonial({ testimonials }: { testimonials: Testimonial[] }) {
  const items = testimonials.filter((t) => t.verified);
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused || items.length <= 1) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), 7000);
    return () => clearInterval(id);
  }, [reduce, paused, items.length]);

  if (items.length === 0) return null;
  const active = items[Math.min(index, items.length - 1)];

  return (
    <div
      className="mx-auto max-w-4xl text-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.figure
          key={active.attribution + active.company}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <blockquote className="font-serif text-3xl leading-snug text-ink md:text-4xl">
            &ldquo;{active.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-8 text-sm text-slate">
            <span className="font-semibold text-ink">{active.attribution}</span>
            {active.role && <> · {active.role}</>}
            {active.company && <>, {active.company}</>}
          </figcaption>
        </motion.figure>
      </AnimatePresence>

      {items.length > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2.5">
          {items.map((t, i) => (
            <button
              key={t.attribution + t.company}
              type="button"
              aria-label={`Show testimonial from ${t.attribution}${t.company ? `, ${t.company}` : ''}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => setIndex(i)}
              className={`h-2 w-2 rounded-full transition-colors ${
                i === index ? 'bg-signal' : 'bg-ink/20 hover:bg-ink/40'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

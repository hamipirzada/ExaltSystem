'use client';

import { useState } from 'react';
import type { Faq } from '@/lib/types';

/** Accordion FAQ. Hairline-separated rows, no boxes. Keyboard + aria wired. */
export function FAQ({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  if (!items.length) return null;
  return (
    <dl className="divide-y divide-line-light border-y border-line-light">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <dt>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-btn-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="text-lg font-medium text-ink">{item.question}</span>
                <span
                  aria-hidden
                  className={`shrink-0 text-signal transition-transform duration-300 ease-editorial ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                >
                  +
                </span>
              </button>
            </dt>
            <dd
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-btn-${i}`}
              hidden={!isOpen}
              className="pb-6 pr-10 text-base leading-relaxed text-slate measure"
            >
              {item.answer}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

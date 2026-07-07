'use client';

import { useId, useState, type ReactNode } from 'react';

interface Tab {
  label: string;
  content: ReactNode;
}

/** Tabbed content block (Section 8). Roving-focus tablist with aria wiring. */
export function Tabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  return (
    <div>
      <div role="tablist" aria-label="Content tabs" className="flex flex-wrap gap-x-8 gap-y-2 border-b border-line-light">
        {tabs.map((t, i) => {
          const selected = i === active;
          return (
            <button
              key={i}
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${base}-panel-${i}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') setActive((i + 1) % tabs.length);
                if (e.key === 'ArrowLeft') setActive((i - 1 + tabs.length) % tabs.length);
              }}
              className={`-mb-px border-b-2 pb-3 text-sm font-semibold transition-colors ${
                selected ? 'border-signal text-ink' : 'border-transparent text-slate hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {tabs.map((t, i) => (
        <div
          key={i}
          role="tabpanel"
          id={`${base}-panel-${i}`}
          aria-labelledby={`${base}-tab-${i}`}
          hidden={i !== active}
          className="pt-8"
        >
          {t.content}
        </div>
      ))}
    </div>
  );
}

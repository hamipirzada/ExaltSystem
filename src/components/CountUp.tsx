'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Animated metric count-up. Only numeric-leading values animate; anything else
 * (e.g. "MIGS→MPGS", "Live") renders as static text. Respects reduced-motion.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const match = value.match(/^(\D*)(\d[\d,.]*)(.*)$/);
  const target = match ? parseFloat(match[2].replace(/,/g, '')) : null;
  const prefix = match?.[1] ?? '';
  const suffix = match?.[3] ?? '';
  const [display, setDisplay] = useState(target !== null && !reduce ? 0 : target);

  useEffect(() => {
    if (target === null || reduce) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const duration = 1100;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(eased * target));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, reduce]);

  if (target === null) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display?.toLocaleString()}
      {suffix}
    </span>
  );
}

import type { ArticleBlock } from '@/lib/types';

/** Renders the ArticleBlock[] model used by articles and legal docs. */
export function ProseBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="measure">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'h2':
            return (
              <h2 key={i} className="mt-12 text-2xl font-semibold text-ink">
                {block.text}
              </h2>
            );
          case 'h3':
            return (
              <h3 key={i} className="mt-8 text-xl font-semibold text-ink">
                {block.text}
              </h3>
            );
          case 'p':
            return (
              <p key={i} className="mt-5 text-lg leading-relaxed text-ink-90">
                {block.text}
              </p>
            );
          case 'ul':
            return (
              <ul key={i} className="mt-5 space-y-2.5 pl-1">
                {block.items.map((it, j) => (
                  <li key={j} className="flex gap-3 text-lg leading-relaxed text-ink-90">
                    <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                    {it}
                  </li>
                ))}
              </ul>
            );
          case 'ol':
            return (
              <ol key={i} className="mt-5 space-y-2.5">
                {block.items.map((it, j) => (
                  <li key={j} className="flex gap-4 text-lg leading-relaxed text-ink-90">
                    <span className="font-serif text-xl text-signal">{j + 1}</span>
                    {it}
                  </li>
                ))}
              </ol>
            );
          case 'quote':
            return (
              <blockquote key={i} className="my-10 border-l-2 border-signal pl-6 font-serif text-2xl leading-snug text-ink">
                {block.text}
                {block.cite && <cite className="mt-3 block text-sm not-italic text-slate">— {block.cite}</cite>}
              </blockquote>
            );
          case 'callout':
            return (
              <div key={i} className="callout my-8 text-lg leading-relaxed">
                {block.text}
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

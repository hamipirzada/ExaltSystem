import { Breadcrumb } from './Breadcrumb';
import { Reveal } from './Reveal';

/** Interior page header: breadcrumb + eyebrow + title + optional lede. */
export function PageHeader({
  trail,
  eyebrow,
  title,
  lede,
  serif = false,
}: {
  trail: { name: string; path: string }[];
  eyebrow?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  serif?: boolean;
}) {
  return (
    <div className="border-b border-line-light bg-cloud">
      <div className="shell py-12 md:py-16">
        <Breadcrumb trail={trail} />
        <Reveal>
          {eyebrow && <p className="eyebrow mt-8">{eyebrow}</p>}
          <h1
            className={`mt-4 max-w-4xl ${
              serif
                ? 'font-serif text-4xl font-normal leading-tight md:text-6xl'
                : 'text-4xl font-semibold tracking-tight md:text-5xl'
            }`}
          >
            {title}
          </h1>
          {lede && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate">{lede}</p>}
        </Reveal>
      </div>
    </div>
  );
}

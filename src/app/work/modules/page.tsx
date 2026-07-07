import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { CTAStrip } from '@/components/blocks';
import { Tag } from '@/components/ui';
import { modules } from '@/content/modules';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Modules & Accelerators | GoExalt System',
    description:
      'Shipped Odoo modules and accelerators — Inventory Portal, POS Auto Invoice, Property Management, Odoo Mobile Apps — plus the Exalt School and Exalt Gym products.',
  },
  '/work/modules',
);

export default function ModulesPage() {
  return (
    <>
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
          { name: 'Modules & Accelerators', path: '/work/modules' },
        ]}
        eyebrow="Accelerators"
        title="Modules we've already shipped"
        lede="Where we have solved a problem before, you start from the solution. These are the reusable modules, accelerators, and products behind our Odoo work."
      />
      <Section tone="cloud">
        <ol className="border-t border-line-light">
          {modules.map((m) => (
            <li key={m.slug} className="border-b border-line-light py-10">
              <div className="grid gap-6 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-3xl text-slate">{m.index}</span>
                    <div>
                      <h2 className="text-2xl font-semibold text-ink">{m.name}</h2>
                      {m.odooVersions && (
                        <p className="mt-1 text-xs uppercase tracking-widest text-slate">
                          Odoo {m.odooVersions.join(' / ')}
                        </p>
                      )}
                    </div>
                  </div>
                  {m.liveNote && (
                    <p className="mt-4 border-l-2 border-signal pl-3 text-xs text-slate">{m.liveNote}</p>
                  )}
                </div>
                <div className="md:col-span-8">
                  {m.detail.map((d, i) => (
                    <p key={i} className={`text-lg text-ink-90 ${i > 0 ? 'mt-3' : ''}`}>
                      {d}
                    </p>
                  ))}
                  <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                    {m.capabilities.map((c) => (
                      <li key={c}>
                        <Tag>{c}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <CTAStrip title="Want one of these adapted to your operation?" body="Most start as an accelerator and get shaped to fit." cta="Talk to us" />
    </>
  );
}

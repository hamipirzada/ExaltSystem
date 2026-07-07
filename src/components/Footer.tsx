import Link from 'next/link';
import { company, offices } from '@/lib/site-config';
import { services } from '@/content/services';
import { industries } from '@/content/industries';
import { Wordmark } from './LogoMark';

/** Rich footer (Section 8) — editorial columns, hairline dividers, no boxes. */
export function Footer() {
  const year = 2026; // static — Date.now() unavailable in build env. // TODO: wire to build date.
  return (
    <footer className="bg-ink text-cloud">
      <div className="shell py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Wordmark variant="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cloud/60">
              {company.description}
            </p>
          </div>

          <nav className="md:col-span-2" aria-label="Services">
            <h2 className="eyebrow text-slate-light">Services</h2>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-sm text-cloud/70 transition-colors hover:text-signal-soft"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="md:col-span-2" aria-label="Solutions">
            <h2 className="eyebrow text-slate-light">Solutions</h2>
            <ul className="mt-4 space-y-2.5">
              {industries.map((i) => (
                <li key={i.slug}>
                  <Link
                    href={`/solutions/${i.slug}`}
                    className="text-sm text-cloud/70 transition-colors hover:text-signal-soft"
                  >
                    {i.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="md:col-span-2" aria-label="Company">
            <h2 className="eyebrow text-slate-light">Company</h2>
            <ul className="mt-4 space-y-2.5">
              {[
                ['About', '/about'],
                ['Leadership', '/about/leadership'],
                ['Team', '/about/team'],
                ['Careers', '/about/careers'],
                ['Locations', '/about/locations'],
                ['Work', '/work'],
                ['Insights', '/insights'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-cloud/70 transition-colors hover:text-signal-soft"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="md:col-span-2" aria-label="Contact">
            <h2 className="eyebrow text-slate-light">Contact</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-cloud/70">
              <li>
                <Link href="/contact/book-a-consultation" className="hover:text-signal-soft">
                  Book a consultation
                </Link>
              </li>
              <li>
                <Link href="/contact/sales" className="hover:text-signal-soft">
                  Sales
                </Link>
              </li>
              <li>
                <Link href="/contact/support" className="hover:text-signal-soft">
                  Support
                </Link>
              </li>
              <li className="pt-2 text-cloud/50">
                {offices.map((o) => o.city).join(' · ')}
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line-dark pt-6 text-xs text-cloud/50 md:flex-row md:items-center md:justify-between">
          <p>© {year} {company.legalName.value}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {[
              ['Privacy', '/legal/privacy-policy'],
              ['Terms', '/legal/terms-of-use'],
              ['Cookies', '/legal/cookie-policy'],
              ['Accessibility', '/legal/accessibility-statement'],
              ['Sitemap', '/sitemap'],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-signal-soft">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav } from '@/lib/site-config';
import { Wordmark } from './LogoMark';
import { ButtonLink } from './ui';

/**
 * Navbar + mobile command-bar-style menu (Section 8). Serves both browsers
 * (full nav) and high-intent buyers (persistent "Book a consultation" CTA).
 */
export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu on route change and lock scroll while open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? 'border-line-light bg-cloud/85 backdrop-blur' : 'border-transparent bg-cloud'
      }`}
    >
      <nav className="shell flex h-16 items-center justify-between" aria-label="Primary">
        <Link href="/" aria-label="GoExalt System — home">
          <Wordmark />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {nav.primary.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`text-sm font-medium transition-colors hover:text-signal ${
                  isActive(item.href) ? 'text-signal' : 'text-ink-90'
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <ButtonLink href="/contact/book-a-consultation">Book a consultation</ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-6" aria-hidden>
            <span
              className={`absolute left-0 block h-0.5 w-6 bg-ink transition-transform duration-300 ${
                open ? 'top-1.5 rotate-45' : 'top-0'
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 block h-0.5 w-6 bg-ink transition-opacity duration-300 ${
                open ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-6 bg-ink transition-transform duration-300 ${
                open ? 'top-1.5 -rotate-45' : 'top-3'
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile command-bar menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-line-light bg-cloud lg:hidden"
      >
        <ul className="shell flex flex-col divide-y divide-line-light py-2">
          {nav.primary.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className="flex items-center justify-between py-4 text-lg font-medium"
              >
                {item.label}
                <span aria-hidden className="text-slate">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="shell pb-6 pt-2">
          <ButtonLink href="/contact/book-a-consultation" className="w-full">
            Book a consultation
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}

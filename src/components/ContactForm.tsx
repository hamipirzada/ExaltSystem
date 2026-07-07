'use client';

import { useState } from 'react';
import { ButtonLink } from './ui';

type Intent = 'consultation' | 'sales' | 'support';

/**
 * Contact form (Section 8). Client-side validation, labelled fields, live-region
 * status for screen readers. Submits to a stub handler — wire to CRM/email before
 * launch (Section 12). Includes a honeypot for spam protection.
 */
export function ContactForm({ intent = 'consultation' }: { intent?: Intent }) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    // Honeypot — real users never fill this.
    if (data.get('company_url')) return;

    const next: Record<string, string> = {};
    if (!String(data.get('name') ?? '').trim()) next.name = 'Please enter your name.';
    const email = String(data.get('email') ?? '').trim();
    if (!email) next.email = 'Please enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please enter a valid email.';
    if (!String(data.get('message') ?? '').trim()) next.message = 'Please tell us a little about your needs.';
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus('submitting');
    try {
      // TODO: wire to CRM/email endpoint before launch.
      await new Promise((r) => setTimeout(r, 600));
      setStatus('done');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'done') {
    return (
      <div role="status" className="border-l-2 border-teal py-6 pl-6">
        <p className="text-xl font-medium text-ink">Thank you — your message is on its way.</p>
        <p className="mt-2 text-slate">
          We&apos;ll be in touch shortly. For anything urgent, reach us on the details listed on this page.
        </p>
      </div>
    );
  }

  const field = 'w-full border-b border-line-light bg-transparent py-3 text-ink placeholder:text-slate-light focus:border-signal focus:outline-none';
  const labelCls = 'block text-sm font-medium text-ink';

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      <input type="hidden" name="intent" value={intent} />
      {/* Honeypot */}
      <div aria-hidden className="absolute left-[-9999px]">
        <label>
          Company URL
          <input name="company_url" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelCls}>Name</label>
          <input
            id="name" name="name" type="text" autoComplete="name"
            aria-invalid={!!errors.name} aria-describedby={errors.name ? 'err-name' : undefined}
            className={field}
          />
          {errors.name && <p id="err-name" className="mt-2 text-sm text-signal">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className={labelCls}>Email</label>
          <input
            id="email" name="email" type="email" autoComplete="email"
            aria-invalid={!!errors.email} aria-describedby={errors.email ? 'err-email' : undefined}
            className={field}
          />
          {errors.email && <p id="err-email" className="mt-2 text-sm text-signal">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="company" className={labelCls}>Company</label>
          <input id="company" name="company" type="text" autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor="topic" className={labelCls}>What&apos;s this about?</label>
          <select id="topic" name="topic" className={field} defaultValue="">
            <option value="" disabled>Select an area</option>
            <option>Odoo ERP</option>
            <option>Salesforce</option>
            <option>Web / mobile apps</option>
            <option>Integration or migration</option>
            <option>Support or staffing</option>
            <option>Something else</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelCls}>How can we help?</label>
        <textarea
          id="message" name="message" rows={5}
          aria-invalid={!!errors.message} aria-describedby={errors.message ? 'err-message' : undefined}
          className={`${field} resize-none`}
        />
        {errors.message && <p id="err-message" className="mt-2 text-sm text-signal">{errors.message}</p>}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-2 bg-signal px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-signal-deep disabled:opacity-60"
        >
          {status === 'submitting' ? 'Sending…' : 'Send message'}
        </button>
        <p className="text-xs text-slate">
          We reply to genuine enquiries within one business day.
        </p>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {status === 'submitting' ? 'Submitting your message' : ''}
      </p>
      {status === 'error' && (
        <p role="alert" className="text-sm text-signal">
          Something went wrong. Please try again or email us directly.
        </p>
      )}
    </form>
  );
}

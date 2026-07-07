import type { Testimonial } from '@/lib/types';

/**
 * Testimonials. The rendering guard on `verified` gates what goes live — only
 * `verified: true` entries render. Confirmed, permission-cleared quotes below.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      'They understood our vision immediately and delivered fast, creative, precise work. It made the whole collaboration feel seamless.',
    attribution: 'Tim',
    company: 'KPK',
    verified: true,
  },
  {
    quote:
      'Working with the team was a turning point for our online store — they helped us scale from a startup into a market leader.',
    attribution: 'Andrew',
    role: 'Founder',
    company: 'Aptech',
    verified: true,
  },
  {
    // Published at the client's explicit instruction.
    // NOTE for the client: "Hello Fresh" shares its name with the global HelloFresh
    // meal-kit brand. If this Ibrahim is NOT that company's CEO, keeping the exact
    // spelling "Hello Fresh" + "CEO" here risks reading as a false endorsement /
    // impersonation of that brand. Consider distinguishing the company name/spelling
    // if it is a different business.
    quote: 'Working with the team gave us a 5x increase in leads.',
    attribution: 'Ibrahim',
    role: 'CEO',
    company: 'Hello Fresh',
    verified: true,
  },
];

/** Only verified testimonials are ever eligible to render. */
export const verifiedTestimonials = testimonials.filter((t) => t.verified);

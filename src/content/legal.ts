import type { LegalDocument } from '@/lib/types';

/**
 * Legal templates (spec Section 4 / 10). These are TEMPLATE copy and require
 * legal review before launch (Section 11). Company facts read from site-config.
 * // TODO: legal review of all four documents before publishing.
 */
export const legalDocuments: LegalDocument[] = [
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    updated: '2026-07-01',
    body: [
      { type: 'callout', text: 'Template — requires legal review and confirmation of data-processing details before launch.' },
      { type: 'p', text: 'This Privacy Policy explains how GoExalt System collects, uses, and protects information you provide through this website and in the course of an engagement.' },
      { type: 'h2', text: 'Information we collect' },
      { type: 'p', text: 'We collect information you submit through contact and consultation forms — such as your name, email, company, and message — and standard technical data such as IP address and browser type collected for security and analytics.' },
      { type: 'h2', text: 'How we use it' },
      { type: 'ul', items: [
        'To respond to enquiries and deliver requested services.',
        'To operate, secure, and improve this website.',
        'To meet legal and contractual obligations.',
      ] },
      { type: 'h2', text: 'Your rights' },
      { type: 'p', text: 'Depending on your jurisdiction, you may have rights to access, correct, or delete your personal data. Contact us to exercise these rights.' },
      { type: 'h2', text: 'Contact' },
      { type: 'p', text: 'For privacy questions, contact us using the details on our Contact page.' },
    ],
    seo: { title: 'Privacy Policy | GoExalt System', description: 'How GoExalt System collects, uses, and protects your information.', noindex: false },
    status: 'draft',
  },
  {
    slug: 'terms-of-use',
    title: 'Terms of Use',
    updated: '2026-07-01',
    body: [
      { type: 'callout', text: 'Template — requires legal review before launch.' },
      { type: 'p', text: 'By using this website you agree to these Terms of Use. If you do not agree, please do not use the site.' },
      { type: 'h2', text: 'Use of the site' },
      { type: 'p', text: 'This site is provided for information about GoExalt System and its services. You may not use it in any way that is unlawful or that could damage, disable, or impair the site.' },
      { type: 'h2', text: 'Intellectual property' },
      { type: 'p', text: 'Content on this site is owned by or licensed to GoExalt System and may not be reproduced without permission.' },
      { type: 'h2', text: 'No warranty' },
      { type: 'p', text: 'The site is provided "as is." We make no warranties about its accuracy or availability and are not liable for any loss arising from its use, to the extent permitted by law.' },
    ],
    seo: { title: 'Terms of Use | GoExalt System', description: 'The terms governing use of the GoExalt System website.' },
    status: 'draft',
  },
  {
    slug: 'cookie-policy',
    title: 'Cookie Policy',
    updated: '2026-07-01',
    body: [
      { type: 'callout', text: 'Template — confirm the actual cookies/analytics in use before launch.' },
      { type: 'p', text: 'This Cookie Policy explains how GoExalt System uses cookies and similar technologies on this website.' },
      { type: 'h2', text: 'What cookies we use' },
      { type: 'ul', items: [
        'Essential cookies required for the site to function.',
        'Analytics cookies to understand how the site is used (only with consent where required).',
      ] },
      { type: 'h2', text: 'Managing cookies' },
      { type: 'p', text: 'You can control cookies through your browser settings and, where shown, through the cookie-consent control on this site.' },
    ],
    seo: { title: 'Cookie Policy | GoExalt System', description: 'How GoExalt System uses cookies and similar technologies.' },
    status: 'draft',
  },
  {
    slug: 'accessibility-statement',
    title: 'Accessibility Statement',
    updated: '2026-07-01',
    body: [
      { type: 'callout', text: 'Template — confirm conformance level and testing details before launch.' },
      { type: 'p', text: 'GoExalt System is committed to making this website accessible. We aim to conform to WCAG 2.2 Level AA.' },
      { type: 'h2', text: 'Measures we take' },
      { type: 'ul', items: [
        'Semantic HTML, landmarks, and a logical heading structure.',
        'Keyboard navigation with visible focus states and a skip link.',
        'Support for reduced-motion preferences.',
        'Colour-contrast targets tested against WCAG AA.',
      ] },
      { type: 'h2', text: 'Feedback' },
      { type: 'p', text: 'If you encounter an accessibility barrier on this site, please contact us so we can address it.' },
    ],
    seo: { title: 'Accessibility Statement | GoExalt System', description: 'Our commitment to WCAG 2.2 AA accessibility on this website.' },
    status: 'draft',
  },
];

export const getLegalDocument = (slug: string) => legalDocuments.find((d) => d.slug === slug);
export const legalSlugs = legalDocuments.map((d) => d.slug);

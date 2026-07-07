/**
 * SINGLE SOURCE OF TRUTH for company facts.
 *
 * Corporate facts below are client-confirmed and safe to render directly.
 * The only remaining open item is the primary phone number (see `company.phone`),
 * which stays a placeholder until supplied.
 */

export type FactStatus = 'confirmed' | 'unverified' | 'conflicting';

export interface UnverifiedFact<T> {
  value: T;
  status: FactStatus;
  note?: string;
}

export const company = {
  name: 'GoExalt System',
  legalName: {
    value: 'GoExalt System LLP',
    status: 'confirmed',
  } as UnverifiedFact<string>,

  founded: {
    value: 2019,
    status: 'confirmed',
  } as UnverifiedFact<number | null>,

  headcount: {
    value: '11–50',
    status: 'confirmed',
  } as UnverifiedFact<string>,

  tagline: 'ERP, CRM, and custom systems engineered for real operations.',
  description:
    'Specialist systems integrator for Odoo ERP, Salesforce, and full-stack business software — implementation, migration, integration, and long-run support.',

  email: {
    sales: 'sales@goexaltsystem.com',
    support: 'support@goexaltsystem.com',
    careers: 'careers@goexaltsystem.com',
  },
  // The one remaining open fact — awaiting the client's primary phone number.
  phone: {
    value: '', // TODO: confirm with client — primary phone (only remaining open item)
    status: 'unverified',
  } as UnverifiedFact<string>,

  social: {
    linkedin: 'https://www.linkedin.com/company/goexalt-system',
  },
} as const;

/**
 * Offices — confirmed. Ellicott City, Maryland is the registered HQ; Pune, India
 * is the delivery center. Both are real, named offices.
 */
export interface Office {
  id: string;
  kind: 'delivery-hq' | 'registered-hq' | 'sales-office';
  label: string;
  city: string;
  region: string;
  country: string;
  addressLines: string[];
  status: FactStatus;
  note?: string;
}

export const offices: Office[] = [
  {
    id: 'maryland',
    kind: 'registered-hq',
    label: 'Headquarters',
    city: 'Ellicott City',
    region: 'Maryland',
    country: 'United States',
    addressLines: ['2624 Mckenzie Rd'],
    status: 'confirmed',
  },
  {
    id: 'pune',
    kind: 'delivery-hq',
    label: 'Delivery Center',
    city: 'Pune',
    region: 'Maharashtra',
    country: 'India',
    addressLines: [], // street address not yet supplied — city-level shown; asset follow-up only
    status: 'confirmed',
  },
];

export const nav = {
  primary: [
    { label: 'Services', href: '/services' },
    { label: 'Solutions', href: '/solutions' },
    { label: 'Work', href: '/work' },
    { label: 'About', href: '/about' },
    { label: 'Insights', href: '/insights' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;

export const SITE_URL = 'https://www.goexaltsystem.com';

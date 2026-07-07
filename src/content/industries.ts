import type { Industry } from '@/lib/types';

/**
 * Six industries (spec Section 4). Lettered (A–F) so the solutions index reads
 * visibly differently from the numbered services index (Section 8).
 * Copy is distinct from the services copy — no restatement (Section 0, rule 2).
 */
export const industries: Industry[] = [
  {
    slug: 'real-estate',
    letter: 'A',
    title: 'Real Estate',
    summary: 'Listings, pipeline, and contracts running off one record.',
    challenges: [
      'Property, enquiry, and contract data spread across spreadsheets and inboxes',
      'Listings on the website drifting out of sync with the internal pipeline',
      'Follow-ups that depend on someone remembering to send them',
    ],
    approach: [
      'A single property record that drives both the public listing and the internal CRM pipeline',
      'Contract and document handling attached to the property and the deal',
      'Automated follow-up sequences tied to pipeline stage',
    ],
    relevantServices: ['odoo-erp', 'mern-web-apps', 'mobile-apps'],
    relatedCaseStudies: ['property-management-odoo19'],
    seo: {
      title: 'ERP & Systems for Real Estate | GoExalt System',
      description:
        'Property listings, CRM pipeline, contracts, and automated follow-ups running off one record — Odoo-based property management systems.',
    },
    status: 'published',
  },
  {
    slug: 'manufacturing',
    letter: 'B',
    title: 'Manufacturing',
    summary: 'Shop floor, inventory, and cost tied together in real time.',
    challenges: [
      'Production reality diverging from what the system says is in stock',
      'Costing that only becomes clear after the period closes',
      'Operators working off paper because the ERP is desk-bound',
    ],
    approach: [
      'Manufacturing, inventory, and accounting configured to reconcile continuously, not monthly',
      'Mobile capture on the floor so stock moves are recorded as they happen',
      'Role-based dashboards for supervisors and operators on the same live data',
    ],
    relevantServices: ['odoo-erp', 'mobile-apps', 'data-ai'],
    relatedCaseStudies: ['odoo-mobile-app'],
    seo: {
      title: 'Manufacturing ERP & Shop-Floor Systems | GoExalt System',
      description:
        'Odoo manufacturing, inventory, and costing configured to reconcile in real time, with mobile shop-floor capture and role-based dashboards.',
    },
    status: 'published',
  },
  {
    slug: 'retail-wholesale',
    letter: 'C',
    title: 'Retail & Wholesale',
    summary: 'POS, stock, and payments that agree with each other.',
    challenges: [
      'Point of sale, e-commerce, and back-office stock telling different stories',
      'Manual invoicing lagging behind sales at the counter',
      'Payment gateways nearing end-of-life with no migration plan',
    ],
    approach: [
      'POS, inventory, and accounting unified so a sale updates stock and the ledger at once',
      'Accelerators such as POS Auto Invoice to close the gap between sale and invoice',
      'Payment-gateway migration planned ahead of sunset dates',
    ],
    relevantServices: ['odoo-erp', 'integrations-migration', 'salesforce'],
    relatedCaseStudies: ['payment-gateway-migration', 'inventory-portal-rollout'],
    seo: {
      title: 'Retail & Wholesale ERP, POS & Payments | GoExalt System',
      description:
        'Unified POS, inventory, and accounting for retail and wholesale — POS Auto Invoice, stock visibility portals, and payment-gateway migration.',
    },
    status: 'published',
  },
  {
    slug: 'education',
    letter: 'D',
    title: 'Education',
    summary: 'Administration systems built for schools, not adapted to them.',
    challenges: [
      'Attendance, fees, payroll, and transport managed in disconnected tools',
      'Parent and staff communication running through ad-hoc channels',
      'Reporting that requires manual assembly every term',
    ],
    approach: [
      'A management platform covering the administrative surface a school actually runs on',
      'Modules across attendance, fees, payroll, library, transport, and communication',
      'Reporting assembled from live data rather than rekeyed each period',
    ],
    relevantServices: ['odoo-erp', 'mern-web-apps', 'support-staffing'],
    relatedCaseStudies: [],
    seo: {
      title: 'School & Education Management Systems | GoExalt System',
      description:
        'Education administration platforms covering attendance, fees, payroll, transport, library, and communication — built for how schools run.',
    },
    status: 'published',
  },
  {
    slug: 'healthcare',
    letter: 'E',
    title: 'Healthcare',
    summary: 'Operational systems with access control taken seriously.',
    challenges: [
      'Sensitive records requiring genuine role-based access, not shared logins',
      'Scheduling, billing, and inventory living in separate systems',
      'Reporting demands that change with regulation',
    ],
    approach: [
      'Role-based access designed alongside the workflow so people see only what they should',
      'Operational modules — scheduling, billing, inventory — on a common data model',
      'Reporting that can flex as requirements change',
    ],
    relevantServices: ['odoo-erp', 'salesforce', 'data-ai'],
    relatedCaseStudies: [],
    seo: {
      title: 'Healthcare Operations & ERP Systems | GoExalt System',
      description:
        'Operational healthcare systems with genuine role-based access, unified scheduling, billing, and inventory, and reporting that flexes with regulation.',
    },
    status: 'published',
  },
  {
    slug: 'hospitality-nonprofit',
    letter: 'F',
    title: 'Hospitality & Non-profits',
    summary: 'Lean operations and clean books for mission-led teams.',
    challenges: [
      'Small teams stretched across booking, billing, and donor or guest relations',
      'Manual reconciliation eating time that should go to the mission',
      'Systems that assume a larger operations team than exists',
    ],
    approach: [
      'Right-sized configuration that fits a lean team rather than assuming a big one',
      'Booking, billing, and relationship management on a single reconciled system',
      'Support retainers so a small team is not left to maintain it alone',
    ],
    relevantServices: ['odoo-erp', 'salesforce', 'support-staffing'],
    relatedCaseStudies: [],
    seo: {
      title: 'Systems for Hospitality & Non-profits | GoExalt System',
      description:
        'Right-sized ERP and CRM for lean hospitality and non-profit teams — booking, billing, and relationship management on one reconciled system.',
    },
    status: 'published',
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
export const industrySlugs = industries.map((i) => i.slug);

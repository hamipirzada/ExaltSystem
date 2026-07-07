import type { ModuleAccelerator } from '@/lib/types';

/**
 * Modules & accelerators (spec Section 4 / 2). Real shipped products.
 * Exalt School and Exalt Gym are active products, live on their subdomains.
 */
export const modules: ModuleAccelerator[] = [
  {
    slug: 'inventory-portal',
    index: '01',
    name: 'Inventory Portal',
    odooVersions: ['17', '18', '19'],
    summary: 'Portal users see live stock for chosen products — no backend access.',
    detail: [
      'Gives portal users visibility of live stock without any seat in the Odoo backend.',
      'Product visibility is admin-controlled per user, so each customer sees only what they should.',
    ],
    capabilities: [
      'Live stock visibility for portal users',
      'Admin-controlled product visibility per user',
      'No backend access required',
      'Available for Odoo 17, 18, and 19',
    ],
    status: 'published',
  },
  {
    slug: 'pos-auto-invoice',
    index: '02',
    name: 'POS Auto Invoice',
    summary: 'Closes the gap between a counter sale and its invoice automatically.',
    detail: [
      'A shipped accelerator that automates invoicing off point-of-sale activity so billing keeps pace with the counter.',
    ],
    capabilities: [
      'Automatic invoicing from POS activity',
      'Reduces manual invoice entry',
      'Keeps sales and accounting aligned',
    ],
    status: 'published',
  },
  {
    slug: 'property-management',
    index: '03',
    name: 'Property Management',
    odooVersions: ['19'],
    summary: 'Listings, CRM pipeline, contracts, and follow-ups on one record.',
    detail: [
      'A property management build on Odoo 19: website listings, a CRM pipeline, contracts, and automated follow-ups working off a single property record.',
    ],
    capabilities: [
      'Property listings published to the website',
      'CRM pipeline for enquiries and deals',
      'Contract handling',
      'Automated stage-based follow-ups',
    ],
    status: 'published',
  },
  {
    slug: 'odoo-mobile-apps',
    index: '04',
    name: 'Odoo Mobile Apps',
    summary: 'Android/iOS apps integrated with Odoo over JSON-RPC/REST.',
    detail: [
      'Custom Android and iOS apps integrated directly with Odoo, with role-based dashboards across CRM, sales, inventory, HR, and attendance, and multiple hosting options.',
    ],
    capabilities: [
      'JSON-RPC / REST integration with live Odoo data',
      'Role-based dashboards',
      'CRM, sales, inventory, HR, and attendance support',
      'Multiple hosting options',
    ],
    status: 'published',
  },
  {
    slug: 'exalt-school',
    index: '05',
    name: 'Exalt School',
    summary: 'School management system — 30+ administrative modules.',
    detail: [
      'A school management system covering 30+ modules including attendance, payroll, fees, security, library, transport, budget, bulk data, and communication.',
      'Currently live at school.exaltsystem.com as a product surface.',
    ],
    capabilities: [
      'Attendance, fees, and payroll',
      'Library, transport, and security',
      'Budget, bulk data, and communication',
    ],
    status: 'published',
    liveNote: 'Live at school.exaltsystem.com',
  },
  {
    slug: 'exalt-gym',
    index: '06',
    name: 'Exalt Gym',
    summary: 'Gym and member management — admin and member interfaces.',
    detail: [
      'A gym and member management system with both admin and member-facing interfaces.',
      'Currently live at blaze.exaltsystem.com as a product surface.',
    ],
    capabilities: ['Member management', 'Admin interface', 'Member-facing interface'],
    status: 'published',
    liveNote: 'Live at blaze.exaltsystem.com',
  },
];

export const getModule = (slug: string) => modules.find((m) => m.slug === slug);

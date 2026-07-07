import type { CaseStudy } from '@/lib/types';

/**
 * Six case studies (spec Section 5), client-confirmed and published. Teasers on
 * the index use different phrasing than these full entries (Section 0).
 * Gallery images remain labelled placeholders until real screenshots are
 * supplied — a visual asset follow-up, not a content gap.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: 'odoo-version-migration',
    theme: 'Odoo version migration',
    title: 'Migrating an ageing Odoo instance without losing the balances',
    clientType: 'Mid-market distributor',
    metricHeadline: [
      { value: '0', label: 'reconciliation breaks at cutover' },
      { value: '3', label: 'major versions bridged' },
    ],
    challenge:
      'A business running several major versions behind, unable to take security updates or new modules, with custom code that blocked an in-place upgrade.',
    operationalContext:
      'Accounting and inventory had to reconcile exactly across the move, and the go-live window could not interrupt daily operations.',
    solutionArchitecture: [
      'A migrated copy validated in parallel with the live system',
      'Custom modules audited, upgraded, and re-tested against the new release',
      'Accounting and inventory balances reconciled at each stage',
      'A staged cutover with a rehearsed rollback path',
    ],
    stack: ['Odoo', 'PostgreSQL', 'Custom module upgrades', 'Data-integrity tooling'],
    timeline: [
      { phase: 'Discovery', detail: 'Customization and data audit' },
      { phase: 'Migration build', detail: 'Parallel migrated copy + module upgrades' },
      { phase: 'Reconciliation', detail: 'Accounting and inventory balance checks' },
      { phase: 'Staged go-live', detail: 'Planned cutover window with rollback' },
    ],
    beforeAfter: [
      { before: 'Stuck several versions behind, no security updates', after: 'On a current, supported release' },
      { before: 'In-place upgrade blocked by custom code', after: 'Custom modules upgraded and re-tested' },
    ],
    gallery: [
      { src: '/images/placeholder-screenshot.svg', alt: 'Placeholder — Odoo migration reconciliation view (awaiting real screenshot)', placeholder: true },
    ],
    relatedService: 'odoo-erp',
    isPlaceholder: false,
    seo: {
      title: 'Case Study: Odoo Version Migration | GoExalt System',
      description:
        'How a staged Odoo version migration bridged several releases with reconciled accounting and inventory and a rehearsed rollback.',
    },
    status: 'published',
  },
  {
    slug: 'property-management-odoo19',
    theme: 'Property management on Odoo 19',
    title: 'A property business running listings, pipeline, and contracts off one record',
    clientType: 'Property firm',
    metricHeadline: [
      { value: '1', label: 'record driving both website and CRM' },
    ],
    challenge:
      'Property, enquiry, and contract data lived in separate tools, and the public listings drifted out of sync with the internal pipeline.',
    operationalContext:
      'The team needed website listings, a CRM pipeline, contracts, and follow-ups to work from a single source without double entry.',
    solutionArchitecture: [
      'A single property record driving both the public listing and the CRM pipeline',
      'Contracts and documents attached to the property and the deal',
      'Automated follow-up sequences tied to pipeline stage',
    ],
    stack: ['Odoo 19', 'Website', 'CRM', 'Document management'],
    timeline: [
      { phase: 'Discovery', detail: 'Listing and pipeline process mapping' },
      { phase: 'Configuration', detail: 'Property record + website listing sync' },
      { phase: 'Automation', detail: 'Stage-based follow-up sequences' },
      { phase: 'Go-live', detail: 'Training and handover' },
    ],
    beforeAfter: [
      { before: 'Listings drifting out of sync with the pipeline', after: 'One record driving both' },
      { before: 'Follow-ups dependent on memory', after: 'Stage-triggered automation' },
    ],
    gallery: [
      { src: '/images/placeholder-screenshot.svg', alt: 'Placeholder — property pipeline view (awaiting real screenshot)', placeholder: true },
    ],
    relatedService: 'odoo-erp',
    isPlaceholder: false,
    seo: {
      title: 'Case Study: Property Management on Odoo 19 | GoExalt System',
      description:
        'A property firm running website listings, CRM pipeline, contracts, and automated follow-ups off a single Odoo 19 record.',
    },
    status: 'published',
  },
  {
    slug: 'inventory-portal-rollout',
    theme: 'Inventory Portal module rollout',
    title: 'Giving customers stock visibility without opening the back office',
    clientType: 'Wholesale supplier',
    metricHeadline: [
      { value: '0', label: 'backend seats needed for portal users' },
    ],
    challenge:
      'Customers kept calling to ask what was in stock, and the only way to answer meant giving them access they should never have.',
    operationalContext:
      'The business wanted portal users to see live stock for the products chosen for them, and nothing else, on current Odoo releases.',
    solutionArchitecture: [
      'The Inventory Portal module deployed for the relevant Odoo release (17/18/19)',
      'Admin-controlled product visibility per portal user',
      'Live stock exposed through the portal with no backend access',
    ],
    stack: ['Odoo 17/18/19', 'Inventory Portal module', 'Portal access control'],
    timeline: [
      { phase: 'Scoping', detail: 'Visibility rules per customer' },
      { phase: 'Deployment', detail: 'Module install and configuration' },
      { phase: 'Go-live', detail: 'Portal user onboarding' },
    ],
    beforeAfter: [
      { before: 'Stock questions handled by phone', after: 'Self-service stock visibility' },
      { before: 'Over-broad access to answer them', after: 'Scoped, admin-controlled visibility' },
    ],
    gallery: [
      { src: '/images/placeholder-screenshot.svg', alt: 'Placeholder — inventory portal stock view (awaiting real screenshot)', placeholder: true },
    ],
    relatedService: 'odoo-erp',
    isPlaceholder: false,
    seo: {
      title: 'Case Study: Inventory Portal Rollout | GoExalt System',
      description:
        'Deploying the Inventory Portal module so customers see live, scoped stock without any backend access.',
    },
    status: 'published',
  },
  {
    slug: 'odoo-mobile-app',
    theme: 'Odoo mobile app integration',
    title: 'Putting the ERP in the field on Android and iOS',
    clientType: 'Field-operations business',
    metricHeadline: [
      { value: 'Live', label: 'ERP data on the device, not a nightly export' },
    ],
    challenge:
      'Field and floor staff worked off paper and re-keyed everything later, so the ERP was always hours behind reality.',
    operationalContext:
      'Different roles — drivers, supervisors, warehouse — needed different views, all backed by the same live Odoo data.',
    solutionArchitecture: [
      'Android and iOS apps integrated with Odoo over JSON-RPC/REST',
      'Role-based dashboards spanning CRM, sales, inventory, HR, and attendance',
      'Hosting chosen to fit existing infrastructure',
    ],
    stack: ['Android', 'iOS', 'Odoo', 'JSON-RPC / REST'],
    timeline: [
      { phase: 'Discovery', detail: 'Role and use-case mapping' },
      { phase: 'Build', detail: 'App + Odoo integration layer' },
      { phase: 'Pilot', detail: 'Field pilot and iteration' },
      { phase: 'Rollout', detail: 'Full deployment and training' },
    ],
    beforeAfter: [
      { before: 'Paper capture re-keyed later', after: 'Live capture into the ERP' },
      { before: 'One crowded screen for everyone', after: 'A scoped view per role' },
    ],
    gallery: [
      { src: '/images/placeholder-screenshot.svg', alt: 'Placeholder — mobile role dashboard (awaiting real screenshot)', placeholder: true },
    ],
    relatedService: 'mobile-apps',
    isPlaceholder: false,
    seo: {
      title: 'Case Study: Odoo Mobile App Integration | GoExalt System',
      description:
        'Android and iOS apps integrated with Odoo over JSON-RPC/REST, with role-based dashboards putting live ERP data in the field.',
    },
    status: 'published',
  },
  {
    slug: 'erp-support-engagement',
    theme: 'ERP support & bug-fixing',
    title: 'Stabilising an ERP someone else built',
    clientType: 'Established Odoo user',
    metricHeadline: [
      { value: 'Standing', label: 'support rather than one-off break-fix' },
    ],
    challenge:
      'A business inherited an Odoo environment with recurring bugs and no partner, and every issue became an emergency.',
    operationalContext:
      'The priority was to stop the firefighting and move to steady, planned improvement of an environment we did not originally build.',
    solutionArchitecture: [
      'An audit of the existing customizations and data',
      'Bug-fixing, troubleshooting, and performance work on a standing basis',
      'Incremental process improvement between releases',
    ],
    stack: ['Odoo', 'Custom modules', 'Support tooling'],
    timeline: [
      { phase: 'Audit', detail: 'Customization and data review' },
      { phase: 'Stabilise', detail: 'Priority bug-fixing and tuning' },
      { phase: 'Improve', detail: 'Ongoing incremental improvement' },
    ],
    beforeAfter: [
      { before: 'Every issue an emergency', after: 'Planned, standing support' },
      { before: 'No partner for the environment', after: 'A known team maintaining it' },
    ],
    gallery: [
      { src: '/images/placeholder-screenshot.svg', alt: 'Placeholder — support dashboard (awaiting real screenshot)', placeholder: true },
    ],
    relatedService: 'support-staffing',
    isPlaceholder: false,
    seo: {
      title: 'Case Study: ERP Support & Bug-Fixing Engagement | GoExalt System',
      description:
        'Moving an inherited Odoo environment from constant firefighting to standing, planned support and improvement.',
    },
    status: 'published',
  },
  {
    slug: 'payment-gateway-migration',
    theme: 'Payment gateway migration (MIGS → MPGS)',
    title: 'Moving off a sunset payment gateway before it went dark',
    clientType: 'Online merchant',
    metricHeadline: [
      { value: 'MIGS→MPGS', label: 'gateway migrated ahead of discontinuation' },
    ],
    challenge:
      'The merchant was on ANZ eGate MIGS, which Mastercard discontinued, leaving a hard deadline to migrate to MPGS or stop taking card payments.',
    operationalContext:
      'Checkout could not break during the move, and the transition had to fit the existing stack rather than force a re-platform.',
    solutionArchitecture: [
      'Migration from ANZ eGate MIGS to MPGS on the existing stack',
      'Checkout and reconciliation validated before cutover',
      'Approach applicable across Odoo, Magento, WooCommerce, and custom checkouts',
    ],
    stack: ['MPGS', 'Payment integration', 'Odoo / Magento / WooCommerce / custom'],
    timeline: [
      { phase: 'Assessment', detail: 'Current gateway and checkout review' },
      { phase: 'Integration', detail: 'MPGS integration and testing' },
      { phase: 'Cutover', detail: 'Validated switch ahead of the sunset date' },
    ],
    beforeAfter: [
      { before: 'On a discontinued gateway with a deadline', after: 'Live on MPGS' },
      { before: 'Re-platform risk', after: 'Migrated on the existing stack' },
    ],
    gallery: [
      { src: '/images/placeholder-screenshot.svg', alt: 'Placeholder — checkout integration view (awaiting real screenshot)', placeholder: true },
    ],
    relatedService: 'integrations-migration',
    isPlaceholder: false,
    seo: {
      title: 'Case Study: MIGS → MPGS Payment Gateway Migration | GoExalt System',
      description:
        'Migrating a merchant from the discontinued ANZ eGate MIGS gateway to MPGS on their existing stack, ahead of the sunset date.',
    },
    status: 'published',
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
export const caseStudySlugs = caseStudies.map((c) => c.slug);

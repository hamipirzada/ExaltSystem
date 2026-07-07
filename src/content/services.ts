import type { Service } from '@/lib/types';

/**
 * Seven services (spec Section 4). Copy here is owned by the service pages.
 * The homepage services section links to these and must NOT restate this copy
 * (Section 0, rule 2 — no repeated content).
 */
export const services: Service[] = [
  {
    slug: 'odoo-erp',
    index: '01',
    title: 'Odoo ERP',
    eyebrow: 'Implementation · Customization · Migration',
    summary: 'End-to-end Odoo — configured to how your operation actually runs.',
    intro: [
      'Odoo is only as good as the configuration decisions behind it. We treat an Odoo programme as an operations project first and a software project second: mapping the real flow of an order, a stock move, or a payroll run before touching a single module setting.',
      'Our work spans a fresh implementation, a rescue of an over-customized instance, a version migration off an ageing release, or a standing support arrangement for an environment someone else built. The common thread is that we keep the core clean — configuration and well-scoped custom modules over invasive overrides — so the system stays upgradeable.',
    ],
    capabilities: [
      {
        title: 'Implementation & configuration',
        body: 'Sales, purchase, inventory, accounting, manufacturing, HR, and attendance set up against documented process maps rather than defaults. Role-based access designed alongside the workflow, not bolted on after.',
      },
      {
        title: 'Custom modules',
        body: 'Purpose-built modules where the standard behaviour genuinely falls short — scoped tightly, versioned, and written to survive upgrades instead of blocking them.',
      },
      {
        title: 'Version migration',
        body: 'Database migration with data-integrity checks, custom-module upgrades, accounting and inventory reconciliation, performance tuning, and a staged go-live rather than a big-bang switch.',
      },
      {
        title: 'Integrations',
        body: 'Odoo connected to the systems around it — payment gateways, CRMs, e-commerce fronts, and third-party APIs — over REST/JSON-RPC with reconciliation and failure handling designed in.',
      },
      {
        title: 'Support & optimization',
        body: 'Bug-fixing, troubleshooting, upgrades, and process-improvement work on environments we did or did not originally build.',
      },
    ],
    outcomes: [
      'A core that stays upgradeable release to release',
      'Process maps and role design that match how work actually happens',
      'A staged migration path with reconciliation at each step',
    ],
    proofPoints: [
      'Odoo version migration with DB migration, data-integrity checks, and staged go-live',
      'Custom Odoo mobile apps (Android/iOS) over JSON-RPC/REST with role-based dashboards',
      'Inventory Portal and POS Auto Invoice accelerators shipped for Odoo 17/18/19',
      'Property management system delivered on Odoo 19',
    ],
    relatedIndustries: ['manufacturing', 'retail-wholesale', 'real-estate'],
    relatedCaseStudies: ['odoo-version-migration', 'property-management-odoo19', 'inventory-portal-rollout'],
    faqs: [
      {
        question: 'Do you work on Odoo instances you did not originally build?',
        answer:
          'Yes. A large share of our Odoo work is support, optimization, and migration on environments implemented by other partners or in-house teams. We start with an audit of the customizations and data before proposing changes.',
      },
      {
        question: 'Can you migrate us to a newer Odoo version without downtime?',
        answer:
          'We use a staged methodology — a migrated copy is validated in parallel, custom modules are upgraded and re-tested, and accounting and inventory balances are reconciled before a planned cutover window rather than an in-place big-bang upgrade.',
      },
      {
        question: 'Community or Enterprise edition?',
        answer:
          'Both. The right edition depends on the modules you need and your hosting and support preferences; we make that recommendation as part of the discovery phase rather than defaulting to one.',
      },
    ],
    seo: {
      title: 'Odoo ERP Implementation, Migration & Support | GoExalt System',
      description:
        'Specialist Odoo ERP — implementation, custom modules, version migration, integrations, and long-run support that keeps your core upgradeable.',
    },
    status: 'published',
  },
  {
    slug: 'salesforce',
    index: '02',
    title: 'Salesforce',
    eyebrow: 'Consulting · Customization · Integration',
    summary: 'Salesforce configured around a defined revenue and service process.',
    intro: [
      'Salesforce rewards teams that decide how they want to sell and serve before they configure. We help define that operating model, then build it — Sales, Service, and Marketing Cloud shaped to a real pipeline and a real support queue rather than a generic template.',
      'Where Salesforce needs to talk to an ERP, a billing system, or a marketing stack, we build the integration with the data ownership question settled first: which system is the record of truth for a customer, an order, a case.',
    ],
    capabilities: [
      { title: 'Consulting & process design', body: 'Pipeline stages, case lifecycles, and automation designed against how the revenue and service teams actually work.' },
      { title: 'Customization', body: 'Objects, flows, validation, and permission sets built to fit — kept within platform limits so the org stays maintainable.' },
      { title: 'Marketing & Service Cloud', body: 'Journey, campaign, and case-management configuration and ongoing support across Marketing and Service Cloud.' },
      { title: 'Integration', body: 'Salesforce connected cleanly to ERP and back-office systems with a defined system of record for each entity.' },
    ],
    outcomes: [
      'A single defined record of truth per customer entity',
      'Automation that matches the real sales and service lifecycle',
      'An org that stays within platform limits and stays maintainable',
    ],
    proofPoints: [
      'Salesforce Marketing and Service Cloud consulting and support',
      'Clean ERP↔CRM integration patterns with defined data ownership',
    ],
    relatedIndustries: ['retail-wholesale', 'healthcare', 'hospitality-nonprofit'],
    relatedCaseStudies: [],
    faqs: [
      {
        question: 'Can you integrate Salesforce with Odoo?',
        answer:
          'Yes — this is a common request. The work starts by deciding which system owns each entity (customer, order, invoice) so the sync direction and conflict rules are unambiguous before any connector is built. See our note on integrating the two cleanly under Insights.',
      },
    ],
    seo: {
      title: 'Salesforce Consulting, Customization & Integration | GoExalt System',
      description:
        'Salesforce Sales, Service, and Marketing Cloud consulting, customization, and clean ERP integration with a defined system of record.',
    },
    status: 'published',
  },
  {
    slug: 'mern-web-apps',
    index: '03',
    title: 'MERN & Web Apps',
    eyebrow: 'Architecture · Portals · Custom systems',
    summary: 'Custom web systems where an off-the-shelf product would fight you.',
    intro: [
      'Some business processes do not fit a packaged product. For those we build custom web applications on a MERN foundation — portals, internal tools, and customer-facing systems designed around a specific workflow and a specific data model.',
      'We favour boring, scalable architecture: clear service boundaries, a data model that reflects the domain, and interfaces that stay fast as the record count grows. The goal is a system a future team can extend without archaeology.',
    ],
    capabilities: [
      { title: 'Scalable architecture', body: 'Service boundaries and data models designed for the read/write patterns the business actually has.' },
      { title: 'Portals', body: 'Customer, partner, and supplier portals — often as a lighter surface over an ERP or internal system.' },
      { title: 'Custom business systems', body: 'Bespoke internal tooling where a workflow is too specific for a packaged product.' },
    ],
    outcomes: [
      'Interfaces that stay fast as data volume grows',
      'A domain-shaped data model a future team can extend',
      'A portal surface that exposes only what each user should see',
    ],
    proofPoints: [
      'Portal systems giving external users scoped visibility without backend access',
      'Property listing and CRM surfaces delivered on the web',
    ],
    relatedIndustries: ['real-estate', 'education', 'retail-wholesale'],
    relatedCaseStudies: ['inventory-portal-rollout', 'property-management-odoo19'],
    faqs: [],
    seo: {
      title: 'MERN Stack & Custom Web Application Development | GoExalt System',
      description:
        'Custom web systems and portals on a MERN foundation — scalable architecture and domain-shaped data models for processes that do not fit a packaged product.',
    },
    status: 'published',
  },
  {
    slug: 'mobile-apps',
    index: '04',
    title: 'Mobile Apps',
    eyebrow: 'Android · iOS · Odoo-integrated',
    summary: 'Field and customer apps that sit on top of your ERP, not beside it.',
    intro: [
      'A mobile app earns its place when the work happens away from a desk — a delivery, a site inspection, a shop floor, a stock count. We build Android and iOS apps that integrate directly with Odoo over JSON-RPC and REST, so the phone is a genuine window into the ERP rather than a disconnected second system.',
      'Role-based dashboards mean a driver, a manager, and a warehouse operator each see a purpose-built surface backed by the same live data. Multiple hosting options keep the deployment aligned with your infrastructure.',
    ],
    capabilities: [
      { title: 'Odoo-integrated apps', body: 'Direct JSON-RPC/REST integration so the app reads and writes live ERP data — CRM, sales, inventory, HR, and attendance.' },
      { title: 'Role-based dashboards', body: 'A distinct, scoped view per role rather than one crowded screen for everyone.' },
      { title: 'Field & customer use cases', body: 'Field-service capture, attendance, stock operations, and customer self-service surfaces.' },
      { title: 'Flexible hosting', body: 'Multiple hosting options to match your existing infrastructure and data-residency needs.' },
    ],
    outcomes: [
      'Live ERP data in the field, not a nightly export',
      'A scoped screen per role instead of one crowded interface',
      'A deployment that fits your existing hosting',
    ],
    proofPoints: [
      'Custom Odoo mobile apps (Android/iOS) integrated via JSON-RPC/REST',
      'Role-based access covering CRM, sales, inventory, HR, and attendance',
    ],
    relatedIndustries: ['manufacturing', 'retail-wholesale', 'real-estate'],
    relatedCaseStudies: ['odoo-mobile-app'],
    faqs: [
      {
        question: 'Native or cross-platform?',
        answer:
          'We build both Android and iOS and choose the framework — including Flutter for shared codebases — based on the device features and offline behaviour the use case needs. The integration layer to Odoo is the same either way.',
      },
    ],
    seo: {
      title: 'Odoo-Integrated Mobile App Development (Android/iOS) | GoExalt System',
      description:
        'Android and iOS apps integrated directly with Odoo over JSON-RPC/REST — role-based dashboards for field service, inventory, HR, and customer portals.',
    },
    status: 'published',
  },
  {
    slug: 'data-ai',
    index: '05',
    title: 'Data & AI',
    eyebrow: 'Analytics · Dashboards · Selective ML',
    summary: 'Reporting you can trust, before any model gets involved.',
    intro: [
      'Most reporting problems are data problems, not model problems. We start by getting the numbers to reconcile — clean sources, a defined metric layer, dashboards that a finance lead and an operations lead both agree with — and only then consider whether a machine-learning step adds anything.',
      'Where a genuine prediction or classification problem exists and the data supports it, we scope a narrow ML component with a clear measure of whether it is working. We do not attach AI framing to work that is really just good reporting.',
    ],
    capabilities: [
      { title: 'Analytics & reporting', body: 'A defined metric layer and reconciled sources so one number means one thing across the business.' },
      { title: 'Dashboards', body: 'Operational and executive dashboards built on live ERP/CRM data.' },
      { title: 'Selective AI/ML', body: 'A narrowly scoped model only where the problem and the data genuinely warrant one — with an honest success measure.' },
    ],
    outcomes: [
      'Reports that reconcile across finance and operations',
      'One agreed definition per metric',
      'ML applied only where it measurably helps',
    ],
    proofPoints: [
      'Reporting and dashboard work on live ERP data',
    ],
    relatedIndustries: ['manufacturing', 'retail-wholesale', 'healthcare'],
    relatedCaseStudies: [],
    faqs: [],
    seo: {
      title: 'Data Analytics, Dashboards & Selective AI/ML | GoExalt System',
      description:
        'Reconciled reporting and dashboards on live ERP/CRM data — with machine learning applied only where the problem and data genuinely warrant it.',
    },
    status: 'published',
  },
  {
    slug: 'integrations-migration',
    index: '06',
    title: 'Integrations & Migration',
    eyebrow: 'ERP/CRM integration · Data & payment migration',
    summary: 'Moving between systems without losing the balances or the history.',
    intro: [
      'The risk in any integration or migration is the same: data that used to reconcile suddenly does not. We plan this work backwards from the reconciliation — agreeing what must balance on the other side before moving anything, then proving it does at each stage.',
      'That covers ERP and CRM integrations, legacy-to-modern data migration, and specialist payment-gateway migrations such as the ANZ eGate MIGS to MPGS move Mastercard forced by discontinuing MIGS — relevant across Odoo, Magento, WooCommerce, and custom stacks.',
    ],
    capabilities: [
      { title: 'ERP & CRM integration', body: 'Connectors with a defined system of record, reconciliation, and failure handling — not fire-and-forget syncs.' },
      { title: 'Data migration', body: 'Legacy-to-modern moves with integrity checks and a staged, reversible cutover.' },
      { title: 'Payment gateway migration', body: 'ANZ eGate MIGS → MPGS and similar moves across Odoo, Magento, WooCommerce, and custom stacks.' },
    ],
    outcomes: [
      'Balances that reconcile on both sides of a move',
      'A staged, reversible cutover instead of a one-shot switch',
      'Payment flows migrated ahead of a gateway sunset date',
    ],
    proofPoints: [
      'ANZ eGate MIGS → MPGS payment gateway migration expertise',
      'Legacy-to-modern data migration with integrity checks',
    ],
    relatedIndustries: ['retail-wholesale', 'hospitality-nonprofit'],
    relatedCaseStudies: ['payment-gateway-migration', 'odoo-version-migration'],
    faqs: [
      {
        question: 'Why does the MIGS to MPGS migration matter now?',
        answer:
          'Mastercard discontinued the older MIGS gateway, so merchants still on ANZ eGate MIGS have to move to MPGS to keep taking card payments. We handle that transition across Odoo, Magento, WooCommerce, and custom checkouts — there is a full explainer under Insights.',
      },
    ],
    seo: {
      title: 'System Integration, Data & Payment Gateway Migration | GoExalt System',
      description:
        'ERP/CRM integration, legacy-to-modern data migration, and payment gateway migration (ANZ eGate MIGS → MPGS) planned backwards from reconciliation.',
    },
    status: 'published',
  },
  {
    slug: 'support-staffing',
    index: '07',
    title: 'Support & US Staffing',
    eyebrow: 'Retainers · Optimization · Augmentation',
    summary: 'A standing team for the systems you already run.',
    intro: [
      'Software does not stop needing attention after go-live. We run support retainers for Odoo, Salesforce, and custom systems — bug-fixing, troubleshooting, performance work, and steady process improvement — sized to the environment rather than a generic tier.',
      'For teams that need capacity rather than a project, we provide staff augmentation into US-based engagements: consultants and developers who work inside your team and your process for the duration you need them.',
    ],
    capabilities: [
      { title: 'Support retainers', body: 'Bug-fixing, troubleshooting, upgrades, and optimization on a standing basis.' },
      { title: 'Process improvement', body: 'Incremental workflow and configuration improvements between releases, not just break-fix.' },
      { title: 'US staffing & augmentation', body: 'Consultants and developers embedded into your team and process for a defined engagement.' },
    ],
    outcomes: [
      'A known team for the systems you depend on',
      'Improvement between releases, not just firefighting',
      'Capacity that scales with the engagement',
    ],
    proofPoints: [
      'ERP bug-fixing, troubleshooting, upgrades, and process-improvement support',
      'US staffing and augmentation',
    ],
    relatedIndustries: [],
    relatedCaseStudies: ['erp-support-engagement'],
    faqs: [],
    seo: {
      title: 'ERP/CRM Support Retainers & US Staff Augmentation | GoExalt System',
      description:
        'Standing support for Odoo, Salesforce, and custom systems — bug-fixing, optimization, and process improvement — plus US staff augmentation embedded in your team.',
    },
    status: 'published',
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const serviceSlugs = services.map((s) => s.slug);

import type { Article } from '@/lib/types';

/**
 * Six seeded insights (spec Section 6). Written as real short-form technical
 * content, not filler. Author is attributed to the firm until named authors are
 * approved. Distinct from service/case-study copy (Section 0, rule 2).
 */
export const articles: Article[] = [
  {
    slug: 'plan-an-odoo-version-migration',
    title: 'How to plan an Odoo version migration',
    dek: 'A migration succeeds or fails in the planning. Here is the sequence that keeps the balances intact.',
    date: '2026-05-12',
    readingTime: '6 min read',
    author: 'GoExalt System',
    tags: ['Odoo', 'Migration'],
    body: [
      { type: 'p', text: 'The temptation with an Odoo version migration is to treat it as a software upgrade — press the button, run the scripts, deal with what breaks. On anything but a near-vanilla instance, that ends badly. A migration is really a data project with an upgrade attached, and the order you do things in decides whether your accounting still reconciles on the other side.' },
      { type: 'h2', text: 'Start from what must reconcile' },
      { type: 'p', text: 'Before touching a script, write down what has to balance after the move: trial balance, open invoices, stock valuation, bank positions. These are your acceptance tests. Everything else in the plan exists to make those numbers match.' },
      { type: 'h2', text: 'Audit the customizations first' },
      { type: 'p', text: 'The single biggest determinant of migration effort is not the version gap — it is how much custom code sits on top. Inventory every custom module, every studio customization, every override. Decide per item whether it upgrades, gets rewritten, or gets retired because standard Odoo now covers it.' },
      { type: 'ol', items: [
        'List every custom module and its dependencies.',
        'Flag anything that overrides core behaviour rather than extending it.',
        'Decide upgrade / rewrite / retire for each before estimating.',
      ] },
      { type: 'h2', text: 'Migrate a copy in parallel' },
      { type: 'p', text: 'Never migrate in place. Stand up a migrated copy alongside the live system, and validate it while the business keeps running on the old version. This is where you catch the module that silently drops a field or the report that no longer ties out.' },
      { type: 'callout', text: 'Reconcile at every stage, not just at the end. A break is far cheaper to find one step after it happens than three steps later.' },
      { type: 'h2', text: 'Stage the go-live' },
      { type: 'p', text: 'Pick a cutover window, rehearse it, and have a rollback path you have actually tested. A staged go-live with a rehearsed rollback beats a big-bang switch every time — the point is that the risky moment is short, planned, and reversible.' },
      { type: 'h3', text: 'The short version' },
      { type: 'ul', items: [
        'Define what must reconcile — those are your tests.',
        'Audit customizations; that is where the effort lives.',
        'Migrate a copy in parallel and validate it live.',
        'Reconcile at each stage.',
        'Stage the cutover with a rehearsed rollback.',
      ] },
    ],
    seo: {
      title: 'How to Plan an Odoo Version Migration | GoExalt Insights',
      description:
        'A migration is a data project with an upgrade attached. The sequence — reconcile targets, customization audit, parallel copy, staged cutover — that keeps balances intact.',
    },
    status: 'published',
  },
  {
    slug: 'signs-your-odoo-is-over-customized',
    title: 'Signs your Odoo implementation is over-customized',
    dek: 'Customization is not free. Here is how to tell when it has started working against you.',
    date: '2026-04-28',
    readingTime: '5 min read',
    author: 'GoExalt System',
    tags: ['Odoo', 'Architecture'],
    body: [
      { type: 'p', text: 'Odoo is endlessly customizable, which is both its strength and the trap. Every override you add is a small debt that comes due at the next version migration. Past a certain point, customization stops serving the business and starts holding it hostage.' },
      { type: 'h2', text: 'The warning signs' },
      { type: 'ul', items: [
        'You cannot take a version upgrade without a major project.',
        'Nobody can fully explain why a particular override exists.',
        'Standard Odoo features are switched off because a custom flow replaced them.',
        'A simple change requires touching several bespoke modules.',
        'Your instance behaves differently enough that Odoo documentation no longer applies.',
      ] },
      { type: 'h2', text: 'Why it happens' },
      { type: 'p', text: 'Over-customization is rarely one bad decision. It is a hundred reasonable ones — each request handled by writing code because that was faster than redesigning the process. The cost is invisible until an upgrade forces you to carry every one of those decisions forward.' },
      { type: 'callout', text: 'A good test: could a new implementer understand your instance from standard Odoo knowledge plus a short document? If it takes weeks of archaeology, you are over-customized.' },
      { type: 'h2', text: 'What to do about it' },
      { type: 'p', text: 'The fix is not to rip everything out. It is to re-examine each customization against current standard Odoo — much of what needed code three versions ago is now configuration — and to prefer extending core behaviour over overriding it. The goal is an instance that stays upgradeable.' },
    ],
    seo: {
      title: 'Signs Your Odoo Implementation Is Over-Customized | GoExalt Insights',
      description:
        'Every override is a debt that comes due at the next migration. The warning signs of an over-customized Odoo instance and how to bring it back.',
    },
    status: 'published',
  },
  {
    slug: 'migrating-anz-egate-migs-to-mpgs',
    title: 'Migrating ANZ eGate MIGS to MPGS — what businesses need to know',
    dek: 'Mastercard discontinued MIGS. If you are still on ANZ eGate, you have a deadline.',
    date: '2026-04-10',
    readingTime: '5 min read',
    author: 'GoExalt System',
    tags: ['Payments', 'Migration'],
    body: [
      { type: 'p', text: 'Mastercard has discontinued the older MIGS gateway. If your checkout still runs on ANZ eGate MIGS, this is not a nice-to-have upgrade — it is a hard cutover to MPGS (Mastercard Payment Gateway Services) before card payments stop working.' },
      { type: 'h2', text: 'Who this affects' },
      { type: 'p', text: 'Any merchant integrated against ANZ eGate MIGS, regardless of platform. We see it most on Odoo, Magento, and WooCommerce stores, and on custom checkouts built years ago against the MIGS API.' },
      { type: 'h2', text: 'What actually changes' },
      { type: 'p', text: 'MPGS is a different API, not a drop-in credential swap. Session handling, the hosted payment flow, and callback/notification handling all differ. The reconciliation between what the gateway reports and what your system records has to be re-validated end to end.' },
      { type: 'ol', items: [
        'Assess the current MIGS integration and where it is wired into checkout.',
        'Build and test the MPGS integration in parallel.',
        'Validate checkout and reconciliation before switching.',
        'Cut over ahead of the discontinuation date, with the old path ready as fallback until the new one is proven.',
      ] },
      { type: 'callout', text: 'Do not leave this to the last week. Payment cutovers touch live revenue, and you want a validated fallback, not a scramble.' },
      { type: 'h2', text: 'The stack-specific part' },
      { type: 'p', text: 'On Odoo, Magento, and WooCommerce there may be a maintained MPGS connector to build on; on a custom checkout it is a direct integration. Either way the same discipline applies — prove the reconciliation before you trust the switch.' },
    ],
    seo: {
      title: 'Migrating ANZ eGate MIGS to MPGS | GoExalt Insights',
      description:
        'Mastercard discontinued MIGS. What the ANZ eGate MIGS → MPGS migration involves across Odoo, Magento, WooCommerce, and custom checkouts — and how to cut over safely.',
    },
    status: 'published',
  },
  {
    slug: 'when-to-build-a-mobile-app-on-odoo',
    title: 'When to build a mobile app on top of Odoo',
    dek: 'A mobile app is worth it when the work happens away from a desk — and not much before that.',
    date: '2026-03-22',
    readingTime: '4 min read',
    author: 'GoExalt System',
    tags: ['Mobile', 'Odoo'],
    body: [
      { type: 'p', text: 'Odoo already has a responsive web client, so a native mobile app has to earn its place. The question is not "would an app be nice" — it is "does the work happen somewhere the web client cannot reach?"' },
      { type: 'h2', text: 'Good reasons to build one' },
      { type: 'ul', items: [
        'The work is in the field — deliveries, inspections, the shop floor, stock counts.',
        'You need offline capture that syncs when a connection returns.',
        'Different roles need genuinely different, purpose-built screens.',
        'You need device features — camera, barcode, GPS — as part of the workflow.',
      ] },
      { type: 'h2', text: 'Weak reasons' },
      { type: 'p', text: 'Wanting an app "because everyone has one," or to give desk users a slightly nicer view of data they already see fine in the browser. If a role sits at a desk, the web client is usually the right answer.' },
      { type: 'h2', text: 'How the integration works' },
      { type: 'p', text: 'A well-built Odoo app is a thin, role-specific surface over live ERP data, integrated over JSON-RPC or REST. The app should not hold its own copy of the truth — it reads and writes the same records everyone else uses, so there is no second system to reconcile.' },
      { type: 'callout', text: 'Design per role, not per feature. A driver, a supervisor, and a warehouse operator should each open to a screen built for their job, not a shared menu of everything.' },
    ],
    seo: {
      title: 'When to Build a Mobile App on Top of Odoo | GoExalt Insights',
      description:
        'A native Odoo app earns its place when work happens away from a desk. The use cases that justify one, the ones that do not, and how the integration should work.',
    },
    status: 'published',
  },
  {
    slug: 'integrating-odoo-with-salesforce-cleanly',
    title: 'Integrating Odoo with Salesforce cleanly',
    dek: 'The connector is the easy part. Deciding who owns the customer is the hard part.',
    date: '2026-03-05',
    readingTime: '5 min read',
    author: 'GoExalt System',
    tags: ['Integration', 'Salesforce', 'Odoo'],
    body: [
      { type: 'p', text: 'Most Odoo–Salesforce integrations that go wrong were doomed before any code was written, because nobody decided which system owns each piece of data. Get that decision right and the connector is almost mechanical. Get it wrong and you build a machine for creating duplicate, conflicting records.' },
      { type: 'h2', text: 'Decide the system of record per entity' },
      { type: 'p', text: 'For every shared entity — customer, contact, product, order, invoice — one system is the record of truth and the other is a mirror. Salesforce usually owns the pre-sale relationship; Odoo usually owns the order, inventory, and invoice. Write this down before anything syncs.' },
      { type: 'ol', items: [
        'List every entity that exists in both systems.',
        'Name the owner for each — the side that can change it.',
        'Define the sync direction and what happens on conflict.',
      ] },
      { type: 'h2', text: 'Sync direction follows ownership' },
      { type: 'p', text: 'Once ownership is settled, direction is obvious. Owned-by-Salesforce data flows one way into Odoo as read-only; owned-by-Odoo data flows the other way. Bidirectional sync on the same field is where duplicates and overwrite wars come from — avoid it unless you have a real conflict-resolution rule.' },
      { type: 'callout', text: 'A clean integration has almost no bidirectional fields. If yours has many, ownership was never really decided.' },
      { type: 'h2', text: 'Build in reconciliation and failure handling' },
      { type: 'p', text: 'Syncs fail — APIs time out, records get locked. The integration needs to know what did not make it across and retry or surface it, not silently drop it. A reconciliation report that both systems agree on is what keeps the trust.' },
    ],
    seo: {
      title: 'Integrating Odoo with Salesforce Cleanly | GoExalt Insights',
      description:
        'The connector is easy; deciding who owns each entity is hard. How to define the system of record, sync direction, and reconciliation for a clean Odoo–Salesforce integration.',
    },
    status: 'published',
  },
  {
    slug: 'how-to-evaluate-erp-support-partners',
    title: 'How to evaluate ERP support partners',
    dek: 'The partner you want can work on a system they did not build — and will tell you when not to customize.',
    date: '2026-02-18',
    readingTime: '4 min read',
    author: 'GoExalt System',
    tags: ['ERP', 'Support'],
    body: [
      { type: 'p', text: 'Choosing an ERP support partner is mostly about temperament, not logos. The systems you run are messy and specific, and the partner has to be comfortable working inside someone else\'s decisions without wanting to rebuild everything.' },
      { type: 'h2', text: 'Questions worth asking' },
      { type: 'ul', items: [
        'Will you work on a system you did not originally build? (The right answer is yes, after an audit.)',
        'How do you decide between configuration and custom code?',
        'What does your migration/upgrade methodology look like?',
        'How do you handle a change that risks breaking reconciliation?',
        'What happens between releases — is it only break-fix, or steady improvement?',
      ] },
      { type: 'h2', text: 'Signals of a good one' },
      { type: 'p', text: 'They start with an audit rather than a rebuild pitch. They will talk you out of customization that will hurt you later. They plan risky work backwards from what must reconcile. And they are honest about what they do not know rather than confident about everything.' },
      { type: 'callout', text: 'A partner who never says "let\'s not build that" is optimising for billable hours, not for your upgrade path.' },
      { type: 'h2', text: 'The retainer question' },
      { type: 'p', text: 'Good support is not a queue of tickets. Ask how the partner drives improvement between releases — the environments that stay healthy are the ones getting small, steady attention, not just emergency fixes.' },
    ],
    seo: {
      title: 'How to Evaluate ERP Support Partners | GoExalt Insights',
      description:
        'The questions to ask an ERP support partner and the signals that separate a good one — audit-first, honest about customization, reconciliation-led — from a billable-hours shop.',
    },
    status: 'published',
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const articleSlugs = articles.map((a) => a.slug);
export const sortedArticles = [...articles].sort((a, b) => (a.date < b.date ? 1 : -1));

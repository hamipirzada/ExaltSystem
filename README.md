# GoExalt System — Website

A premium, editorial, enterprise-grade multi-page marketing site for **GoExalt System**, a specialist Odoo ERP / Salesforce / full-stack systems integrator.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS** (fully custom theme), and **Framer Motion**. Deploy target: **Vercel**.

> **Design intent:** editorial enterprise, quiet premium, human-first. This is deliberately *not* a generic SaaS/AI template. Two non-negotiable rules are enforced throughout the codebase:
> 1. **No card-based UI.** No boxed/bordered/shadowed rectangles chunk content into grids. Groupings are numbered/lettered editorial lists, alternating split blocks, or hairline-separated rows. There is intentionally **no `Card` component**.
> 2. **No repeated content.** Each page owns its copy; other pages link rather than restate. Service intros, About story, and case-study teasers are all phrased differently from one another.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build (statically prerenders all pages)
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
npm run lint       # next lint
```

Requires Node **>= 18.17**.

---

## Deploying to Vercel

1. Push this repository to Git.
2. Import the project in Vercel — framework preset **Next.js** is auto-detected.
3. No environment variables are required for the current build. When the contact form and analytics are wired up (see TODOs), add their keys in Vercel project settings.
4. Set the production domain, then update `SITE_URL` in `src/lib/site-config.ts` to match (used for canonicals, OG, sitemap, and JSON-LD).

---

## Project structure

```
src/
├─ app/                      # App Router pages
│  ├─ layout.tsx             # Root shell: fonts, skip link, nav, footer, Org JSON-LD
│  ├─ page.tsx               # Homepage (persuasion sequence)
│  ├─ services/              # index + [slug] (Odoo ERP is the reference build)
│  ├─ solutions/             # industries index + [slug]
│  ├─ work/                  # case studies index, [slug], and /modules
│  ├─ about/                 # company, leadership, team, careers, locations
│  ├─ insights/              # index + [slug] article template
│  ├─ contact/               # hub + book-a-consultation, sales, support
│  ├─ legal/[slug]           # privacy, terms, cookie, accessibility
│  ├─ sitemap/               # human-readable HTML sitemap
│  ├─ api/og/route.tsx       # dynamic OG image generation
│  ├─ sitemap.ts             # sitemap.xml
│  ├─ robots.ts              # robots.txt
│  └─ not-found.tsx          # 404
├─ components/               # Reusable component library (see below)
├─ content/                  # Seeded content (services, industries, case studies, …)
├─ lib/
│  ├─ site-config.ts         # ⭐ SINGLE SOURCE OF TRUTH for company facts
│  ├─ types.ts               # CMS-ready content model / schema
│  └─ seo.ts                 # metadata + JSON-LD helpers
└─ styles → app/globals.css  # design tokens applied via Tailwind
```

### Component library (`src/components/`)

Per the spec, **no card component exists**. Grouped content uses lists/rows/splits:

| Component | Purpose |
|---|---|
| `Navbar` | Sticky nav + mobile command-bar menu |
| `Footer` | Rich editorial footer |
| `Hero` | Split text/visual homepage hero |
| `blocks.tsx` | `ProofBar`, `ServicesIndex`, `IndustryList`, `CaseStudyIndex`, `Timeline`, `MetricsStrip`, `TestimonialBlock`, `TeamList`, `ArticleIndex`, `CTAStrip`, `RelatedLinks` |
| `FAQ` | Accessible accordion |
| `Tabs` | Tabbed content block |
| `ScreenshotGallery` | Framed screenshots + lightbox |
| `ContactForm` | Validated form w/ honeypot + live regions |
| `OfficeList` | Address blocks as text (multi-office aware) |
| `ProseBody` | Renders the `ArticleBlock[]` model (articles + legal) |
| `Section` / `SectionHeader` / `PageHeader` | Layout primitives w/ tone alternation |
| `Reveal` / `CountUp` | Motion (both respect `prefers-reduced-motion`) |
| `Media` | `BrowserFrame`, `Frame` |
| `LogoMark` / `ui.tsx` | Brand mark, buttons, tags, callouts |

---

## Design system

Tokens live in `tailwind.config.ts` and `src/app/globals.css`. The default Tailwind palette and type scale are **fully replaced**.

- **Palette:** Signal Red `#C72230`, Deep Ink `#111318`, Graphite `#26282D`, Slate `#5B6470`, Warm Stone `#E7E2DA`, Cloud `#F7F7F5`, Teal `#0F766E`. *(Directional — refine once real logo files arrive.)*
- **Type:** Manrope (UI/body) + Instrument Serif (editorial accent, used sparingly), via `next/font`.
- **Motion:** fades, translateY, count-ups, line-tracing timelines. No scroll-jacking, no bounce. All motion is disabled under reduced-motion.

---

## Content & CMS

Content is currently seeded as typed TypeScript in `src/content/`. The interfaces in `src/lib/types.ts` are the **eventual Sanity/Contentful schema** — every type carries slug, SEO, status, and image-alt fields. Swapping in a CMS means implementing fetchers that return these same shapes.

See **`docs/CONTENT-GUIDE.md`** for how a non-technical marketer edits content today.

---

## Company facts — status

Corporate facts are client-confirmed and rendered directly from `src/lib/site-config.ts` (the single source of truth): legal name **GoExalt System LLP**, founded **2019**, HQ **Ellicott City, MD** with a delivery center in **Pune, India**, headcount **11–50**, and the sales/support/careers emails. The **only remaining open fact is the primary phone number**.

See **`docs/FACTS-TO-VERIFY.md`** for the resolution table and **`docs/CLIENT-ASSETS-REQUIRED.md`** for the remaining visual assets and launch wiring.

---

## What's stubbed (search `TODO`)

- **Contact form submission** — validates and simulates; wire to a CRM/email endpoint.
- **Logo** — client logo integrated as a transparent raster (`images/logo-mark.png`) in nav/footer, favicon, and OG. Optional: swap in a master AI/EPS vector.
- **Phone number** — the one remaining unconfirmed fact in `site-config.ts`.
- **Team headshots & case-study/hero screenshots** — real content is published; these images are labelled placeholders pending real assets.
- **Analytics / cookie consent** — not yet added.
- **Legal templates** — Privacy/Terms/Cookie/Accessibility await legal review.

## Accessibility & SEO baseline

- WCAG 2.2 AA targeted: skip link, landmarks, visible focus, keyboard-navigable nav/tabs/accordion/gallery/forms, reduced-motion support.
- Per-page titles/descriptions, canonicals, OG/Twitter, dynamic OG images, `sitemap.xml`, `robots.txt`, and JSON-LD (Organization/ProfessionalService, LocalBusiness, BreadcrumbList, BlogPosting, FAQPage).

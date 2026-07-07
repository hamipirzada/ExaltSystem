# Content-entry guide (for marketers)

This site's content lives in plain, well-labelled TypeScript files under `src/content/`. You don't need to be a developer to edit text — you're mostly changing what's inside quotation marks. This guide shows how. (When a CMS is connected later, the same fields move into that interface — the structure won't change.)

> **Golden rules**
> 1. Only edit text **inside quotes** (`'like this'` or `"like this"`). Don't remove commas, brackets, or field names.
> 2. **Never** duplicate copy between pages. If two pages need the same fact, one page states it and the other links. This is a hard design rule for the site.
> 3. After any edit, someone runs `npm run build` to confirm nothing broke before publishing.

---

## Where each thing lives

| You want to edit… | File |
|---|---|
| Company name, tagline, emails, offices | `src/lib/site-config.ts` |
| The 7 service pages | `src/content/services.ts` |
| The 6 industry/solution pages | `src/content/industries.ts` |
| Case studies | `src/content/case-studies.ts` |
| Modules & accelerators | `src/content/modules.ts` |
| Team & leadership | `src/content/team.ts` |
| Blog / insights articles | `src/content/articles.ts` |
| Testimonials | `src/content/testimonials.ts` |
| Privacy / Terms / Cookie / Accessibility | `src/content/legal.ts` |

---

## Common edits

### Change a service's summary line

In `src/content/services.ts`, find the service and edit its `summary`:

```ts
summary: 'End-to-end Odoo — configured to how your operation actually runs.',
```

### Add a new insights article

In `src/content/articles.ts`, copy an existing `{ … }` block, paste it as a new entry in the list, and change the fields. The important ones:

- `slug` — the URL (`/insights/your-slug`). Lowercase, words-with-hyphens, **must be unique**.
- `title`, `dek` (the standfirst), `date` (`'YYYY-MM-DD'`), `readingTime`, `tags`.
- `body` — an array of blocks. Each block is one of:
  - `{ type: 'p', text: '…' }` — a paragraph
  - `{ type: 'h2', text: '…' }` — a heading
  - `{ type: 'ul', items: ['…', '…'] }` — a bullet list
  - `{ type: 'ol', items: ['…', '…'] }` — a numbered list
  - `{ type: 'callout', text: '…' }` — a highlighted line
  - `{ type: 'quote', text: '…', cite: '…' }` — a pull-quote
- `seo` — the `title` and `description` shown in Google and social shares. Keep the title unique.

### Publish or unpublish something

Most items have a `status` field: `'draft'`, `'review'`, `'published'`, or `'archived'`. Case studies also have `isPlaceholder` and a `noindex` guard — talk to a developer before publishing a case study, because a few technical switches (sitemap, robots) flip at the same time.

### Add a testimonial

In `src/content/testimonials.ts`, add an entry. **A testimonial only appears on the site when `verified: true`** and you have written permission. Leave it `false` until then.

### SEO fields

Every page has a `seo` object with `title` and `description`. Guidance:
- **Title:** ~50–60 characters, unique per page, ends with `| GoExalt System`.
- **Description:** ~140–160 characters, specific, no marketing fluff. Mention the concrete thing the page is about.

---

## Words to avoid (house style)

The site's voice is specific and evidence-led. Avoid: *unleash, revolutionize, cutting-edge, game-changing, synergy,* and "AI-powered" unless the page is genuinely about AI/ML work. Every claim should have a concrete proof point near it.

---

## After editing

1. Save the file.
2. A developer (or your CI) runs `npm run build`.
3. If it succeeds, the change is safe to deploy. If it fails, the error usually points to a missing comma or quote in the block you just edited — undo and try again.

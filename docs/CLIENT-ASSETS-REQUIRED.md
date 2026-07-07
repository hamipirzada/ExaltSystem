# Client assets — remaining before real launch

Most content is now confirmed and live (see `docs/FACTS-TO-VERIFY.md`). What's left is one fact (phone), some visual assets, and standard launch wiring.

## Corporate facts (→ `src/lib/site-config.ts`)
- [x] Legal registered company name — **GoExalt System LLP**.
- [x] Founded year — **2019**.
- [x] HQ + delivery office — **Ellicott City, MD** (HQ) and **Pune, India** (delivery). Philadelphia removed.
- [x] Sales, support, and careers email addresses.
- [x] Headcount — **11–50**.
- [ ] **Primary phone number** — the one remaining open fact.

## Brand
- [x] Logo supplied and integrated (transparent `images/logo-mark.png` in nav/footer, favicon, OG).
- [ ] Master logo vector (**AI / EPS**) — optional, higher-fidelity source.
- [ ] Confirmed brand colors (hex) — current palette is directional.
- [ ] Typography license confirmation (Manrope + Instrument Serif in use).

## People (→ `src/content/team.ts`)
- [x] Names, roles, and bios approved for public use (`publishApproved: true`).
- [ ] Real headshots for each team member (portraits are placeholders; the team list currently renders text only).

## Proof & testimonials
- [x] Testimonial confirmed & authenticated (Ibrahim, Hello Fresh) — published.
- [ ] Additional verified testimonials (optional).
- [ ] Client logos **with permission** to display (none fabricated in the build).

## Case study material (→ `src/content/case-studies.ts`)
- [x] Content confirmed & published (metrics, timelines, before/after, client identification).
- [ ] Real product/screenshot imagery for each gallery (placeholders in place).

## Products
- [x] Exalt School and Exalt Gym confirmed as active products.
- [ ] Product screenshots for both (optional, for richer presentation).

## Imagery
- [ ] Real product dashboard screenshots (Odoo, Salesforce, custom portals) for hero + galleries.
- [ ] Office / team photography.

## Legal
- [ ] Legal review of Privacy Policy, Terms of Use, Cookie Policy, and Accessibility Statement (templates).
- [ ] Confirm actual cookies / analytics in use for the Cookie Policy.

## Technical / operational
- [ ] CRM or email endpoint for the contact form (currently stubbed).
- [ ] Analytics + Search Console property.
- [ ] Cookie-consent provider (if required by jurisdiction).
- [ ] Confirm production domain (currently `www.goexaltsystem.com` in `SITE_URL`).
- [ ] Redirect map from any legacy URLs (e.g. exaltsystem.com paths).

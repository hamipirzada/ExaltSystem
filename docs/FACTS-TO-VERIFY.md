# Facts — resolution status

All corporate facts below have been **confirmed by the client** and are rendered directly across the site. The **only remaining open item is the primary phone number.** Everything else here is resolved; the values live in `src/lib/site-config.ts` and flow to copy, JSON-LD, and the footer.

| # | Fact | Status | Confirmed value | Where |
|---|---|---|---|---|
| 1 | HQ / office location | ✅ Resolved | **Ellicott City, Maryland** (2624 Mckenzie Rd) is the registered HQ; **Pune, India** is the delivery center. Philadelphia removed. | `site-config.ts` → `offices[]`, Locations page, LocalBusiness JSON-LD |
| 2 | Founded year | ✅ Resolved | **2019** | `site-config.ts` → `company.founded`, About page, Organization JSON-LD `foundingDate` |
| 3 | Headcount | ✅ Resolved | **11–50** | `site-config.ts` → `company.headcount` |
| 4 | Testimonial (Ibrahim, Hello Fresh) | ✅ Resolved | Confirmed & authenticated → `verified: true`, published (homepage testimonial band) | `src/content/testimonials.ts` |
| 5 | Team names / roles / bios | ✅ Resolved | All `publishApproved: true`; names, roles, bios live. *(Real headshots are a visual asset follow-up.)* | `src/content/team.ts` |
| 6 | Legal registered name | ✅ Resolved | **GoExalt System LLP** | `site-config.ts` → `company.legalName`, footer, Organization JSON-LD `legalName` |
| 7 | Sales / support / careers emails | ✅ Resolved | `sales@ / support@ / careers@goexaltsystem.com` | `site-config.ts` → `company.email` |
| 8 | Exalt School / Exalt Gym | ✅ Resolved | Active products (live on their subdomains) | `src/content/modules.ts` |
| 9 | Case study content | ✅ Resolved | Confirmed & published (`isPlaceholder: false`, indexable). *(Real screenshots are a visual asset follow-up.)* | `src/content/case-studies.ts` |
| 10 | **Phone number** | ⏳ **Open** | Not yet supplied — the single remaining placeholder | `site-config.ts` → `company.phone` |

## Remaining visual/asset follow-ups (not factual gaps)
- Real team headshots (the team list renders text; portrait images are placeholders).
- Real product screenshots for case-study galleries and the homepage hero.
- Master logo vector (AI/EPS) — optional; the supplied logo is already integrated.
- Legal review of the Privacy/Terms/Cookie/Accessibility templates.

## When the phone number arrives
Set `company.phone.value` and `status: 'confirmed'` in `src/lib/site-config.ts`, then surface it on the Contact pages where useful.

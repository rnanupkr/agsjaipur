# 90-Day Content Calendar — Avantika General Store

- **Window:** 17 December 2026 – 16 March 2027
- **Effort:** about 2 hours a week, split between the website (writing and publishing), GBP posts and photos.
- **Rule:** publish only what is true for the shop. Each new guide must be genuinely useful to a household in Dhawas, not a keyword page.

## Already published (16 Dec 2026)

1. Monthly Grocery Checklist for Indian Households — `/guides/monthly-grocery-checklist/`
2. How to Store Rice, Atta and Dal at Home — `/guides/how-to-store-rice-atta-dal/`
3. How to Read Expiry Dates and Labels on Packaged Food — `/guides/how-to-read-expiry-dates/`

## How to publish a new guide

1. Copy `src/pages/guide-storage.js` to `src/pages/guide-<slug>.js` and change `path`, `title`, `h1Text`, `headline`, `description`, `breadcrumbs`, `published`, `updated`, the `intro` (keep the direct-answer paragraph), the `content` and the `related` link.
2. Add it to `PAGE_MODULES` in `src/build.js` and to `src/content/guides.js` (this links it automatically from the guides hub and related-guide blocks).
3. `npm run build && npm test && npm run test:browser` → commit → push. The sitemap updates itself.
4. Post about it on GBP the same week (see `GOOGLE_BUSINESS_PROFILE_GUIDE.md` §4), with a real photo.
5. Search Console → URL Inspection → Request indexing.

---

## Calendar

| Week | Dates | Website | GBP post | Owner task | Target query / purpose |
|------|-------|---------|----------|------------|------------------------|
| 1 | 17–23 Dec | — (launch week: check every page on a phone) | "We're on Google" (once GBP is verified) | **Create/claim GBP**, confirm PIN, send shop number and landmark | Brand / NAP |
| 2 | 24–30 Dec | Update `business.js` with owner answers from `OWNER_INPUT_REQUIRED.md` | Year-end hours (31 Dec / 1 Jan) | Photo shoot (GBP guide §5) | Trust |
| 3 | 31 Dec–6 Jan | Replace illustrative gallery with real photos (`npm run images`) | Photo post: staples shelf | Print review QR card for the counter | E-E-A-T, image search |
| 4 | 7–13 Jan | **New guide:** *Makar Sankranti shopping list: til, gud, moongfali and more* (publish by 8 Jan) | Sankranti items in stock (real stock only) | — | "makar sankranti items list" (seasonal, Jaipur kite festival) |
| 5 | 14–20 Jan | Add owners' story to the About page (from owner input #17) | "Meet Manish & Rozy" (with photo, if comfortable) | Reply to all reviews | Brand / E-E-A-T |
| 6 | 21–27 Jan | **New guide:** *Winter pantry: keeping ghee, oil and dry fruits fresh in the cold* | Link to guide | — | Informational |
| 7 | 28 Jan–3 Feb | Review Search Console queries; adjust 2–3 titles/descriptions with low CTR | Dairy & bread, open 7 AM | — | CTR optimisation |
| 8 | 4–10 Feb | **New guide:** *School stationery checklist for the new session* (draft; publish mid-March) | Stationery shelf photo | Confirm the stationery range | "school stationery list" |
| 9 | 11–17 Feb | **New guide:** *Budget grocery list for a family of four* (no prices unless the owner provides real, dated ones) | Link to guide | — | "monthly grocery list for family of 4" |
| 10 | 18–24 Feb | If delivery is confirmed: add a delivery section to `/daily-needs-store-dhawas/` plus FAQ | Delivery announcement (only if real) | Decide on delivery terms | "home delivery grocery Dhawas" |
| 11 | 25 Feb–3 Mar | **New guide:** *Holi shopping checklist: colours, gujiya ingredients, thandai and clean-up* (Holi falls in March 2027 — check the exact date and publish 2–3 weeks before) | Holi hours + items | Set **special hours** for Holi in GBP | Seasonal |
| 12 | 4–10 Mar | **New guide:** *Summer drinks and storage: keeping staples safe in Jaipur's heat* | Cold drinks / nimbu-pani essentials | — | Seasonal |
| 13 | 11–16 Mar | Publish the stationery guide (week 8 draft). Quarterly review: update `updated` dates only on pages actually changed, re-run tests | Stationery post | Quarterly GBP review (guide §8) | Seasonal / maintenance |

**Seven new guides in 90 days:**
1. Makar Sankranti shopping list
2. Winter pantry
3. School stationery checklist
4. Budget grocery list for a family of four
5. Holi checklist
6. Summer drinks and storage
7. Optional: a *Ramzan / Navratri pantry* guide, timed to the 2027 dates

Festival dates shift every year. Check the calendar before scheduling.

## Writing rules for every new guide

- 800–1,200 words, friendly Indian English. Use Hindi terms where people use them (atta, dal, masale, namkeen).
- Open with a **2–3 sentence direct answer** (`<p class="answer">`) so the guide can be quoted in AI overviews and featured snippets.
- Use at least one list or table and clear H2/H3s; no skipped heading levels.
- No invented prices, brands, statistics or health claims. Food-safety facts should follow FSSAI labelling rules, and say so.
- Link to 1–2 relevant store pages and 1–2 other guides. The CTA block at the end is added automatically.
- Get one of the owners to read it before publishing. The byline is "the Avantika General Store team".

## Later (after 90 days)

- A Hindi version of the core pages (`/hi/`) with `hreflang`. Only worth it if Search Console shows Hindi queries.
- Seasonal photo refresh for GBP every quarter.
- Yearly re-check of competitor listings (`COMPETITOR_SEO_ANALYSIS.md`).

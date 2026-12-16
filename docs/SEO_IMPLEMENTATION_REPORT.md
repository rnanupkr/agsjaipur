# SEO Implementation Report — agsjaipur.in

- **Date:** 16 December 2026
- **Baseline:** commit `f1a8f60` (single-page site; see `SEO_AUDIT.md`)
- **Result:** 14 indexable pages plus a noindex 404, generated from one central business config, with honest structured data, no fabricated claims, faster rendering, and 29 automated tests (18 static + 11 browser), all passing.

---

## 1. Architecture

The site stays a **static site on GitHub Pages**, with no server, framework or runtime dependencies. A small Node build script (no npm dependencies) generates the HTML:

```
src/config/business.js   ← the single source of truth for NAP, hours, owners, categories
src/config/site.js       ← origin, navigation, GA4/Search Console/Bing IDs from env vars
src/lib/*.js             ← layout (head/header/footer), components, JSON-LD, icons, article template
src/content/*.js         ← shared FAQ answers, guides registry
src/pages/*.js           ← one file per page (path, title, description, breadcrumbs, body)
src/build.js             → writes <route>/index.html, 404.html, sitemap.xml, robots.txt,
                           manifest.json, css/site.min.css, js/site.min.js; validates SEO rules
```

Generated files are committed at the repo root, so GitHub Pages serves them directly. The existing deploy flow (push to `main`) is unchanged.

**Kept working:**
- The `host.cfg` → POS portal link (`js/config.js`)
- `CNAME`, `.nojekyll` and the existing CSS design system
- The gallery images
- The phone/WhatsApp floating buttons, mobile menu and counters

## 2. Files

### Created
| Area | Files |
|------|-------|
| Build system | `package.json`, `src/build.js`, `src/config/business.js`, `src/config/site.js`, `src/lib/{html,layout,schema,icons,article}.js`, `src/content/{faqs,guides}.js` |
| Pages (source) | `src/pages/{home,about,grocery,general,kirana,daily-needs,contact,location,faq,guides-index,guide-monthly-checklist,guide-storage,guide-expiry,privacy,not-found}.js` |
| Generated pages | `about-avantika-general-store/`, `grocery-store-in-dhawas-jaipur/`, `general-store-in-dhawas-jaipur/`, `kirana-store-in-dhawas-jaipur/`, `daily-needs-store-dhawas/`, `contact/`, `location/`, `faq/`, `guides/` (+3 guides), `privacy-policy/` — each `index.html` |
| Assets | `css/pages.css`, `css/site.min.css`, `js/store.js`, `js/analytics.js`, `js/site.min.js`, `favicon.ico`, `images/icons/*` (192/512/apple-touch), `images/logo-nav(.webp/@2x)`, `images/og-avantika-general-store.jpg` (1200×630), `images/gallery-*-{450,900}.{avif,webp}` |
| Scripts | `scripts/optimize-images.js`, `scripts/screenshot.js` |
| Tests | `tests/{server,browser,helpers}.js`, `tests/seo.test.js`, `tests/browser.test.js` |
| Config | `.gitignore`, `.env.example`, `README.md` |
| Docs | `docs/` — the 10 deliverables |

### Modified
- `index.html` and `404.html`: now generated.
- `sitemap.xml`, `robots.txt`, `manifest.json`: now generated.
- CSS:
  - `css/main.css` imports `pages.css`.
  - `css/base.css`: `overflow-x: clip`.
  - `css/variables.css`: AA contrast fixes; the unused Cormorant font removed.
  - `css/sections.css`: SVG icon selectors; gallery captions visible on touch screens.
  - `css/animations.css`: reveals only run when JS is on; vertical-only on mobile.
- JS:
  - `js/navigation.js`: multi-page menu with `aria-current`, Escape closes it, no hash-only scroll-spy.
  - `js/main.js`: loader removed.
  - `js/config.js`: absolute `/host.cfg` path; `nofollow` on the POS link.

### Removed from the page (not deleted from the repo)
- The full-screen loader.
- Font Awesome CDN, replaced by inline SVG icons.
- Cormorant Garamond font.
- Fabricated testimonials and counters.
- Wrong geo meta tags.

Legacy files `logo.png`, `images/logo.png` and `icons/*.svg` are no longer referenced by the pages (only `images/logo.png` is used, as the schema logo and the source for generated icons). They are left in place in case external links or caches reference them.

## 3. Routes

| URL | Purpose | Schema `@type` (page) |
|-----|---------|-----------------------|
| `/` | Home: brand, categories, hours, map, FAQs | WebPage |
| `/about-avantika-general-store/` | Who runs the store, what's stocked, facts table | AboutPage |
| `/grocery-store-in-dhawas-jaipur/` | Grocery staples, dairy, snacks | WebPage |
| `/general-store-in-dhawas-jaipur/` | Personal care, cleaning, baby, stationery | WebPage |
| `/kirana-store-in-dhawas-jaipur/` | The kirana way of shopping, top-ups, owner service | WebPage |
| `/daily-needs-store-dhawas/` | Early-morning and everyday items | WebPage |
| `/contact/` | Call / WhatsApp / directions / enquiry form | ContactPage |
| `/location/` | Address, map, area landmarks, directions | WebPage |
| `/faq/` | 12 questions in 3 groups | FAQPage |
| `/guides/` | Guide hub | CollectionPage |
| `/guides/monthly-grocery-checklist/` | Informational guide | WebPage + Article |
| `/guides/how-to-store-rice-atta-dal/` | Informational guide | WebPage + Article |
| `/guides/how-to-read-expiry-dates/` | Informational guide | WebPage + Article |
| `/privacy-policy/` | Privacy | WebPage |
| `/404.html` | Not found (noindex, follow) | — |

## 4. Metadata

- **Titles:** unique, 44–56 characters, location plus business type, brand at the end. The build fails on duplicates or on titles longer than 65 characters.
- **Meta descriptions:** unique, 144–161 characters on indexable pages, each a real summary with a call to action. The build fails outside 110–165 characters.
- **Canonical:** absolute, self-referencing, trailing slash. Omitted on the noindex 404.
- **Robots:** `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`, and `noindex, follow` on the 404.
- **Open Graph / Twitter:** `og:type` (website / article), title, description, URL, `en_IN` locale, and a 1200×630 share image with alt text. Guides include `article:published_time` and `article:modified_time`.
- **Removed:** fake `geo.position`/`ICBM` and pointless self-hreflang. `geo.region` (IN-RJ) and `geo.placename` (Jaipur) are kept.
- **Content-Security-Policy:** a `<meta>` tag (GitHub Pages can't set headers). It uses a hash-allowed inline script, and Google Analytics hosts are added only when GA4 is configured. Referrer policy is `strict-origin-when-cross-origin`.

## 5. Structured data (JSON-LD, one `@graph` per page)

| Entity | Where | Key properties |
|--------|-------|----------------|
| `GroceryStore` (`#store`) | Every page | name, alternateName, description, url, telephone, logo, image, PostalAddress (302021), hasMap, openingHoursSpecification (Mon–Sat 07–22, Sun 08–21), paymentAccepted "Cash, UPI", currenciesAccepted INR, areaServed. **Conditional:** geo, email, priceRange, foundingDate, sameAs (all currently omitted because they are unconfirmed) |
| `WebSite` (`#website`) | Every page | name, alternateName, url, publisher → store, inLanguage en-IN |
| `WebPage` / `AboutPage` / `ContactPage` / `CollectionPage` / `FAQPage` | Per page | name, description, url, isPartOf, about → store, breadcrumb, dateModified |
| `BreadcrumbList` | Every page except home | Matches the visible breadcrumb trail |
| `Question`/`Answer` | `/faq/` **only** | Exactly the 12 questions visible on that page. Other pages show FAQs as plain content, with no FAQ markup. |
| `Article` | 3 guides only | headline, datePublished, dateModified, author/publisher → store, image, mainEntityOfPage |

**Not used, deliberately:** `aggregateRating`, `Review`, `Offer`/`Product` prices, `geo` (until real coordinates exist), `priceRange`, `Person` owners with invented details.

Tests confirm that every schema NAP value matches the visible page text, that FAQ markup appears only where the questions are visible, and that Article markup appears only on guides.

## 6. Sitemap and robots

- `sitemap.xml`: 14 URLs, `<loc>` + `<lastmod>` only. Excludes the 404. Regenerated on every build from page `updated` dates.
- `robots.txt`: allows everything public. Disallows `/src/`, `/tests/`, `/scripts/`, `/docs/`, `/host.cfg`, `/package.json`, `/package-lock.json`. Includes `Sitemap:`. The invalid `Host:` line was removed.
- GitHub Pages 301-redirects `/contact` → `/contact/`, and canonicals all use the trailing slash.

## 7. Content written

About 8,700 words of original main-content copy (excluding the shared header and footer), in friendly Indian English and from the store's point of view:

| Page | Words in `<main>` | Highlights |
|------|-------------------|-----------|
| Home | ~1,010 | Direct-answer intro, 8 linked category cards, hours, "why shop here" (facts only), FAQs |
| Grocery | ~815 | Staples table, monthly vs top-up shopping, stock-check note, FAQs |
| General | ~705 | Category table, household checklists |
| Kirana | ~640 | What "kirana" means, how to use a neighbourhood store well |
| Daily needs | ~590 | Morning items, opening-time table |
| About | ~570 | Owner-run story (neutral until owners add theirs), facts table, editorial note |
| Contact | ~390 | Contact card, map, WhatsApp enquiry form, FAQs |
| Location | ~475 | Address, area context (Heerapura, Girdharipura, Jagdamba Nagar, Ajmer Road side), step list |
| FAQ | ~570 | 12 answers in 3 groups |
| Guides hub | ~220 | Guide cards with summaries |
| Guides (3) | ~800–840 each | Direct answer, TOC, lists/tables, disclaimer, editorial byline |
| Privacy | ~240 | Plain-language; lists actual third parties |

**Answer-engine / featured-snippet formatting:** every page opens with a 2–3 sentence direct answer (`.answer`), followed by lists, tables and question-style H2/H3s.

**E-E-A-T:**
- An owner-run byline ("By the Avantika General Store team").
- Published and updated dates on guides, plus a guide disclaimer.
- Privacy policy, a consistent NAP and a facts table.
- "Illustrative photo" labels on stock images.

## 8. Internal linking report

Links inside `<main>` only (the header, footer and breadcrumbs link every page in addition):

| Page | Contextual links out | Contextual links in |
|------|---------------------|--------------------|
| `/` | 11 | 13 |
| `/grocery-store-in-dhawas-jaipur/` | 8 | 10 |
| `/general-store-in-dhawas-jaipur/` | 6 | 8 |
| `/location/` | 5 | 8 |
| `/about-avantika-general-store/` | 8 | 3 |
| `/kirana-store-in-dhawas-jaipur/` | 7 | 5 |
| `/daily-needs-store-dhawas/` | 7 | 6 |
| `/contact/` | 4 | 6 |
| `/faq/` | 2 | 4 |
| `/guides/` | 6 | 5 |
| `/guides/monthly-grocery-checklist/` | 8 | 7 |
| `/guides/how-to-store-rice-atta-dal/` | 7 | 6 |
| `/guides/how-to-read-expiry-dates/` | 7 | 5 |
| `/privacy-policy/` | 1 | 1 |

**Structure:**
- Home links out to the 4 store-type pages and 8 category cards; each card links to its best-matching page.
- Store-type pages cross-link each other with a "Related" block.
- Guides link to related store pages and to each other.
- Every page links to Contact and Location through CTAs.
- No orphan pages; all links resolve (tested).
- Anchor text is descriptive ("grocery store in Dhawas", "how to store rice, atta and dal") rather than "click here", and is varied, not exact-match everywhere.

**Opportunity:** the About page has the fewest contextual inbound links (3). When the owners add their story, link it from the home intro and the kirana page ("run by Manish & Rozy").

## 9. Local SEO and conversion

- **NAP from one config everywhere:** header Call CTA, footer, contact cards, schema and FAQ answers.
- **Every page** shows Call, Get Directions and WhatsApp buttons; on mobile there are floating Call and WhatsApp buttons. All have tap targets of at least 44 px.
- An **"Open now / Closed now" badge**, calculated in Asia/Kolkata time from the same hours data.
- A **WhatsApp enquiry form** (name, topic, message) that works without JS as a plain `wa.me` GET form.
- **Directions** use a Google Maps search URL until the GBP URL is set; then they switch to the listing automatically.
- **Optional data appears automatically once set** (tested): shop number, landmark, email, Google review button, delivery terms, founding year, GSTIN/FSSAI, UPI QR, geo and sameAs.

## 10. Performance

| Change | Effect |
|--------|--------|
| Full-screen loader removed | Content paints immediately (biggest LCP win) |
| Content visible without JS (reveals gated by a `.js` class) | Crawlers and slow devices see everything |
| Font Awesome CDN (~100 KB CSS + font) → inline SVG icons | One fewer render-blocking origin |
| 3 → 2 Google Font families, `display=swap` | Less font CSS |
| 8 chained CSS `@import`s → 1 minified bundle (`site.min.css`, ~41 KB) with cache-busting hash | One request, no waterfall |
| 5 scripts → 1 deferred bundle (`site.min.js`, ~13 KB) | No parser blocking |
| Header logo: 360 KB PNG → 1.6 KB WebP (4.9 KB @2x) with PNG fallback | Hundreds of KB saved on every page |
| Gallery: 72–230 KB JPEGs → AVIF/WebP at 450w/900w via `<picture>` + `srcset` | ~70–90% smaller |
| Hero: responsive Unsplash `srcset`, `fetchpriority="high"` + preload | Faster LCP |
| Every image has `width`/`height`; CLS < 0.1 (tested) | Stable layout |
| Map iframe `loading="lazy"`; below-fold images lazy | Less initial work |

Lighthouse could not be run here because the sandbox has no network for third-party assets. Run PageSpeed Insights on the live URLs after deploying.

## 11. Accessibility

- AA contrast fixes: footer text, gold labels (`#7D6514`) and light grey text (`#6B6B6B`); an automated contrast check runs on every page.
- Skip link, landmarks (`header`, `nav` with labels, `main`, `footer`) and one H1 per page with no skipped heading levels.
- Labelled form fields; titled iframes; alt text on every image (empty only for the decorative hero).
- The menu has `aria-expanded`, closes on Escape and marks the current page with `aria-current`.
- `prefers-reduced-motion` respected; no horizontal scroll at 375 px; gallery captions visible on touch devices.

## 12. Analytics

GA4, Search Console and Bing are configured by environment variables (`.env`), never hard-coded, and the format is validated at build time. When GA4 is set, the build:
- loads gtag;
- allows GA hosts in the CSP;
- adds a GA4 paragraph to the privacy policy;
- tracks `phone_click`, `whatsapp_click`, `directions_click`, `review_click` and `enquiry_form_submit` (tested with an in-memory test ID).

Setup steps are in `SEARCH_CONSOLE_SETUP.md`.

## 13. Tests

Full results are in `SEO_TEST_REPORT.md`: 18 static + 11 browser tests, all passing on 16 Dec 2026.

## 14. Outstanding tasks

### Owner actions (blocking the biggest gains)
1. **Create and verify the Google Business Profile** (`GOOGLE_BUSINESS_PROFILE_GUIDE.md`), then paste the profile and review URLs into `business.js`.
2. **Confirm the PIN 302021**, and supply the shop number, nearest landmark and GPS coordinates (`OWNER_INPUT_REQUIRED.md`).
3. Take **real shop photos** to replace the illustrative gallery.
4. Confirm delivery, founding year and payment methods; write the owners' story.
5. Get GA4, Search Console and Bing IDs → `.env` → build → push (`SEARCH_CONSOLE_SETUP.md`).
6. Build citations in the order given in `LOCAL_CITATION_PLAN.md`.
7. Move the POS portal to HTTPS (security, not SEO).

### Developer follow-ups
- Run PageSpeed Insights and Rich Results Test on the live site after deploying.
- Self-host the two Google Fonts if PageSpeed flags font loading; this also lets the CSP drop Google Fonts.
- Download and self-host the two Unsplash images (or replace them with real photos) to remove the third-party image dependency.
- Publish the 7 guides in `CONTENT_CALENDAR.md`.

**No ranking outcome is guaranteed.** Local pack visibility depends mostly on the Google Business Profile, distance and genuine reviews, which are owner actions.

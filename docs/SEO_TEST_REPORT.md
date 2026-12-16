# SEO Test Report

- **Run date:** 16 December 2026
- **Environment:** macOS, Node.js (built-in `node:test`), headless Chromium via `playwright-core` 1.62.0
- **Build:** `npm run build` → 15 HTML outputs (14 indexable + 404), sitemap with 14 URLs

| Suite | Command | Tests | Passed | Failed |
|-------|---------|-------|--------|--------|
| Static SEO and content integrity | `npm test` | 18 | **18** | 0 |
| Rendered-browser checks | `npm run test:browser` | 11 | **11** | 0 |
| **Total** | `npm run test:all` | **29** | **29** | **0** |

The build itself also validates every page and **fails** on missing, duplicate or over-length titles and descriptions, so a broken page cannot be generated silently.

---

## 1. Static tests (`tests/seo.test.js`)

These run against the generated HTML and a local server that emulates GitHub Pages (trailing-slash 301s, `404.html` served with status 404).

| # | Test | What it checks | Result |
|---|------|----------------|--------|
| 1 | HTTP status | All 14 routes and key assets return 200; unknown route returns 404; `/contact` → 301 `/contact/` | ✅ |
| 2 | Document basics | `lang="en-IN"`, UTF-8 charset, responsive viewport on every page | ✅ |
| 3 | Titles and descriptions | Present, unique across the site, sensible length | ✅ |
| 4 | Canonical and robots | Absolute HTTPS self-canonical with trailing slash; no stray `noindex` on indexable pages | ✅ |
| 5 | 404 handling | 404 page is `noindex` and has no canonical | ✅ |
| 6 | Social metadata | og:title/description/url/image/type and twitter:card on every indexable page | ✅ |
| 7 | Headings | Exactly one H1 per page; no skipped levels | ✅ |
| 8 | Structured data | Valid JSON-LD; `GroceryStore` name/phone/PIN/locality match visible text; FAQ markup only on `/faq/` and every marked-up question visible; Article only on guides; **no** aggregateRating/Review | ✅ |
| 9 | No fabricated claims | Banned strings absent: old PIN 302012, testimonial names, "98%", "5000+ Happy", "100% Quality", wrong coordinates 26.9124, "Best Value Guarantee" | ✅ |
| 10 | Internal links | Every internal `href` resolves to a built page or asset; every `#anchor` exists | ✅ |
| 11 | Orphans | Every indexable page is linked from at least one other page | ✅ |
| 12 | Images | Alt attribute present, width/height set, files exist, below-fold images lazy-loaded | ✅ |
| 13 | External links | `target="_blank"` links carry `rel="noopener"` | ✅ |
| 14 | Contact links | `tel:+917992464636` and `https://wa.me/917992464636` formats only | ✅ |
| 15 | Sitemap | Well-formed XML; exactly the canonical indexable URLs; no 404 | ✅ |
| 16 | robots.txt | Allows `/`, references the sitemap, blocks only non-public paths | ✅ |
| 17 | Server-rendered content | Each page has substantial text in the raw HTML (no JS needed); homepage links to the key pages | ✅ |
| 18 | Forms | Every form control has an associated label | ✅ |

## 2. Browser tests (`tests/browser.test.js`)

Third-party requests (fonts, maps, Unsplash) are blocked so the results reflect only this site's code.

| # | Test | What it checks | Result |
|---|------|----------------|--------|
| 1 | Console and network | No JS errors, no failed or 4xx local requests on any page, including after scrolling | ✅ |
| 2 | No-JS rendering | With JavaScript disabled, the H1 is visible, no main content is at opacity 0, and more than 1,200 characters of visible text | ✅ |
| 3 | Mobile layout | At 375×812: no horizontal overflow; all buttons and floating actions are ≥ 44×44 px | ✅ |
| 4 | Mobile menu | Opens, sets `aria-expanded`, shows the links, closes on Escape | ✅ |
| 5 | Images | Every local image (AVIF/WebP via `<picture>`) loads with `naturalWidth > 0` | ✅ |
| 6 | Open-status and enquiry form | Badge shows "Open now"/"Closed now"; form builds a `wa.me/917992464636?text=…` message with name and question | ✅ |
| 7 | Conversion tracking | With a test GA4 ID injected in memory, `phone_click`, `whatsapp_click`, `directions_click` and `enquiry_form_submit` reach `dataLayer` with `page_path`, `link_url`, `link_text` and `topic` | ✅ |
| 8 | Sitemap in browser | `DOMParser` parses `sitemap.xml` without errors; ≥ 10 URLs | ✅ |
| 9 | Accessibility basics | Accessible names on links and buttons, alt attributes, iframe titles, `<main>` and nav landmarks, **WCAG AA text contrast** on every visible text node | ✅ |
| 10 | Layout stability | Cumulative Layout Shift < 0.1 on home, a category page and a guide while loading and scrolling (mobile) | ✅ |
| 11 | Page weight | HTML, CSS and JS responses each < 120 KB | ✅ |

## 3. Issues found by the tests and fixed during this work

| Found by | Problem | Fix |
|----------|---------|-----|
| Static #8 | FAQ answers in JSON-LD contained HTML entities (`&amp;`) | Decode entities when stripping tags for schema text |
| Browser #2 | Gallery captions hidden (opacity 0) until mouse hover, so touch users never saw them | Captions always visible on touch devices and shown on keyboard focus |
| Browser #3 | 24 px horizontal scroll on mobile from the slide-in animation's starting offset | `overflow-x: clip` on `html`/`body`; mobile reveals now slide vertically |
| Browser #9 | Gold section labels at 4.19:1 contrast (below AA 4.5:1) | `--color-secondary-dark` darkened from `#8A7018` to `#7D6514` |
| Visual review | Footer grey text below AA on dark green | Footer text colour raised to 78% white |

## 4. Not covered automatically — manual checks after deploying

| Check | Tool | Why manual |
|-------|------|-----------|
| Rich results eligibility | <https://search.google.com/test/rich-results> on `/`, `/faq/`, one guide | Requires Google's live validator |
| Schema validity | <https://validator.schema.org/> | Same |
| Core Web Vitals (field and lab) | PageSpeed Insights on `/` and `/grocery-store-in-dhawas-jaipur/` (mobile) | Needs the live site and network |
| Mobile usability on a real phone | Android Chrome and iOS Safari: tap Call, WhatsApp, Directions | Real `tel:`/WhatsApp app handoff |
| Indexing | Search Console → Pages / URL Inspection | Needs a verified property |
| Real GA4 events | GA4 DebugView/Realtime | Needs a real Measurement ID |

## 5. How to re-run

```bash
npm run build            # regenerate pages (fails on SEO validation errors)
npm test                 # 18 static tests (no browser needed)
npm run test:browser     # 11 browser tests (needs Chromium; see below)
npm run test:all         # build + both suites
```

The browser tests use `playwright-core` and look for Chromium at `CHROMIUM_PATH`, then in the Playwright cache, then at the system Chrome path. If none is found, run `npx playwright install chromium` (needs network once).

# SEO Audit — agsjaipur.in (pre-change baseline)

- **Audited:** 16 December 2026
- **Baseline commit:** `f1a8f60` ("Migrate hosting to new EC2 server 13.234.31.6")
- **Repository:** `github.com/rnanupkr/agsjaipur`. The brief referred to `cdc-test-ags`; the working copy's remote is `agsjaipur`.
- **Hosting:** GitHub Pages. Evidence: `CNAME` → `www.agsjaipur.in`, `.nojekyll`, no server code.

This document describes the site **as it was before** the SEO work. What was changed is described in `SEO_IMPLEMENTATION_REPORT.md`.

---

## 1. Architecture

| Item | Finding |
|------|---------|
| Framework | None. One hand-written `index.html` (38.5 KB), 8 CSS files chained through `@import` from `css/main.css`, and 5 separate JS files. |
| Routing | Single page. The navigation used `#hash` anchors (`#about`, `#categories`, `#contact`). Only one URL could ever rank. |
| Build / deploy | No build step. Pushing to `main` deployed via GitHub Pages. |
| Dynamic piece | `js/config.js` fetches `host.cfg` (`HOST=13.234.31.6`) to build the footer POS link `http://13.234.31.6:6003/login`. |
| Error page | `404.html` existed (GitHub Pages serves it with status 404). |
| Package manager / tests | None. |

## 2. Indexability and technical SEO

| Check | Status | Detail |
|-------|--------|--------|
| Indexable pages | ⚠️ 1 | Only `/`. No pages for "grocery store in Dhawas", "kirana store", contact, location, FAQ and similar searches. |
| Title | ⚠️ | "Avantika General Store \| General Goods Shop in Ekta Nagar, Dhawas, Jaipur" — 74 characters, so truncated in results. "General goods shop" is not how people search. |
| Meta description | ⚠️ | 223 characters (truncated). Contained PIN **302012** (see §4). |
| Canonical | ✅ | Self-referencing `https://www.agsjaipur.in/`. |
| hreflang | ⚠️ | `en-in` and `x-default` both pointing to the same single URL. Harmless but pointless with only one language. |
| robots.txt | ⚠️ | Allowed everything, disallowed `/host.cfg`, and used the non-standard `Host:` directive (ignored by Google). |
| sitemap.xml | ⚠️ | One URL, plus `changefreq`/`priority` (ignored by Google) and hreflang alternates. |
| HTTPS | ✅ | GitHub Pages with a custom domain. |
| `lang` / viewport / charset | ✅ | Present. |
| Open Graph / Twitter | ⚠️ | Present, but the image was the 634×490 logo (not a 1.91:1 share image). The three descriptions differed and used different claims ("Premium", "Trusted"). |
| Security headers | ⚠️ | None possible on GitHub Pages, and no CSP meta tag. |
| Mixed content risk | ⚠️ | The POS link is plain `http://` to a raw IP (a link, not a loaded resource, so no browser warning, but credentials travel in clear text). |

## 3. Structured data

Found in one `@graph`: `WebSite`, `["Store","LocalBusiness"]`, `FAQPage` (4 questions) and `BreadcrumbList`.

| Issue | Severity | Detail |
|-------|----------|--------|
| **Wrong coordinates** | High | `geo` 26.9124, 75.7873 is a point in central Jaipur, several km from Dhawas. Also repeated in the `geo.position` and `ICBM` meta tags. Google may distrust the address or place the pin wrongly. |
| **PIN code conflict** | High | 302012 in schema, description and map links. Public postal directories list Dhawas / Ekta Nagar under **302021**. |
| **FAQPage markup without a visible FAQ** | High | The page had no FAQ section. Google requires FAQ markup to match visible content; this can trigger a manual action. |
| Generic type | Medium | `Store` + `LocalBusiness` instead of the more specific `GroceryStore`. |
| Unverified `priceRange: "₹"` | Low | Not confirmed by the owners. |
| No `@id` linking / `hasMap` used a 302012 query | Low | — |

No `aggregateRating` or `Review` markup was present. That is good: none should be added unless it comes from real, on-page, first-party reviews.

## 4. Content and trust (E-E-A-T)

| Issue | Severity | Detail |
|-------|----------|--------|
| **Unverifiable testimonials** | High | Three named 5-star testimonials ("Priya Sharma, Ekta Nagar Resident" and others), with no source. If not real, these breach consumer-protection norms and Google's guidelines, and they undermine trust. |
| **Unverifiable statistics** | High | "5000+ Happy Customers", "500+ Products Available", "98% Customer Satisfaction" as animated counters. No source exists. |
| **Unsupported superlatives** | Medium | "100% Quality", "Best Value Guarantee", "Premium Products", "Truly the best in the neighbourhood". |
| Thin topical coverage | High | About 600 words total. No direct answers to common questions (hours, payment, delivery, how to find the shop). |
| Generic H1 | Medium | "Everything Your Home Needs" — no location or business type. |
| Stock imagery not disclosed | Medium | Unsplash photos and gallery images were presented as if they showed the shop ("Customers shopping daily household essentials"). |
| No privacy policy | Medium | The site loads Google Fonts, Font Awesome (cdnjs), Unsplash and Google Maps. |
| Consistent NAP | ✅ | Name, phone (7992464636) and hours were consistent across the page. |

## 5. Performance (Core Web Vitals risk)

| Issue | Impact | Detail |
|-------|--------|--------|
| **Full-screen loader** | LCP, very high | `#loader` covered the page ("Loading excellence") until JS finished. Content was invisible to users during load. |
| **Content hidden until JS runs** | LCP / crawl | `.reveal` elements started at `opacity: 0`. With JS slow or failing, most sections stayed invisible. |
| Font Awesome (full) from cdnjs | Render-blocking | About 100 KB of CSS plus a webfont, used for ~30 icons. |
| 3 Google Font families | Render-blocking | Cormorant Garamond, DM Sans and Playfair Display, several weights and italics. |
| CSS `@import` chain | Render-blocking | `main.css` imported 7 files sequentially. |
| 5 separate scripts | Minor | Not bundled. |
| **360 KB logo PNG** | LCP / bytes | `images/logo.png` (634×490) displayed at about 59 px wide in the header and used as the favicon. |
| Gallery JPEGs | Bytes | 72–230 KB each, no WebP/AVIF, no responsive sizes. |
| Hero from Unsplash | LCP | Not preloaded and no `srcset`. |

## 6. Mobile and accessibility

- Responsive layout existed and the mobile menu worked.
- Grey footer text failed WCAG AA contrast on the dark green background.
- The gold section labels (`#8A7018` on cream) were at 4.19:1, below the 4.5:1 AA threshold.
- Icon-only buttons mostly had `aria-label`s, and a skip link existed ✅.
- The loader and `opacity: 0` reveals hurt users with slow devices or JS disabled.
- Gallery captions appeared only on mouse hover, so touch users never saw them.

## 7. Local SEO

- Google Business Profile: **no verified listing for "Avantika General Store" was found** in public results on 16 Dec 2026 (see `COMPETITOR_SEO_ANALYSIS.md`). This is the single biggest gap: local pack rankings come mainly from GBP.
- No citations or directory listings found.
- No Google review link or review strategy.
- Directions link used a plain `maps.google.com/?q=` search with the wrong PIN.

## 8. Analytics and Search Console

- No GA4 or other analytics.
- No Search Console or Bing verification meta tags. Whether DNS verification exists is unknown, because there is no access to the accounts.
- No conversion tracking for calls, WhatsApp or directions.

## 9. Security observations (SEO-adjacent)

- `host.cfg` is publicly downloadable and exposes the POS server IP. The POS login is HTTP-only. Disallowing it in robots.txt does not hide it. Recommendation: HTTPS sub-domain plus access restriction (see `OWNER_INPUT_REQUIRED.md` §4).
- External links used `rel="noopener noreferrer"` ✅.

## 10. Priority summary

1. **Remove fabricated or unverifiable claims** (testimonials, statistics, guarantees) and wrong geo data. → Done.
2. **Fix the PIN code and make NAP identical everywhere** from one config. → Done (302021, pending owner confirmation).
3. **Create a Google Business Profile** with the same NAP. → Owner action, see `GOOGLE_BUSINESS_PROFILE_GUIDE.md`.
4. **Add indexable pages** for real search intents (grocery / kirana / general / daily needs in Dhawas, contact, location, FAQ, guides). → Done, 14 indexable URLs.
5. **Remove the loader, render content without JS, drop Font Awesome, optimise images.** → Done.
6. **Valid, honest structured data** (GroceryStore, visible-only FAQPage, Article). → Done.
7. **Measurement:** GA4, Search Console and Bing via environment variables. → Wired, IDs needed from the owner.

# Search Console, Bing Webmaster Tools and GA4 — Setup

**Status:** Nothing has been connected. This project had no access to any Google or Microsoft account. The website is **ready**: it outputs the verification tags and GA4 code automatically once you provide the IDs, and outputs **nothing** while they are empty. No placeholder or fake IDs are in the code.

All three values go in a `.env` file at the repo root (copy `.env.example`). The build checks their format and fails loudly on a typo.

```bash
cp .env.example .env      # then edit .env
npm run build             # regenerates every page with the tags
npm test                  # confirms nothing broke
git add -A && git commit -m "Add analytics and verification IDs" && git push origin main
```

> `.env` is git-ignored, but the IDs end up in the public HTML anyway. That is normal: GA4 IDs and verification tokens are public by design. They are kept in `.env` so the code never contains a fake one.

---

## 1. Google Search Console

**Recommended: Domain property (DNS)**. It covers `agsjaipur.in`, `www.` and http/https in one go, and needs no website change.

1. Go to <https://search.google.com/search-console> → **Add property** → **Domain** → `agsjaipur.in`.
2. Google shows a TXT record like `google-site-verification=abc123…`.
3. Add it at your **domain registrar** (where agsjaipur.in was bought) → DNS → add **TXT**, host `@`, value as shown. Wait 5–60 minutes and click **Verify**.

**Alternative: URL-prefix property with HTML tag** (if you can't edit DNS):
1. Add property → **URL prefix** → `https://www.agsjaipur.in/` → choose **HTML tag**.
2. Copy only the `content` value from `<meta name="google-site-verification" content="THIS_PART">`.
3. Put it in `.env`: `GOOGLE_SITE_VERIFICATION=THIS_PART`, build, push, wait for GitHub Pages to deploy (1–2 min), click **Verify**.

**After verification:**
1. **Sitemaps** → submit `https://www.agsjaipur.in/sitemap.xml` (14 URLs).
2. **URL Inspection** → request indexing for the important new pages, about 10 per day maximum:
   - `/`, `/grocery-store-in-dhawas-jaipur/`, `/kirana-store-in-dhawas-jaipur/`, `/general-store-in-dhawas-jaipur/`, `/contact/`, `/location/`, `/faq/`
3. **Settings → Users:** add a second owner account so access isn't lost.
4. Check after 1–2 weeks:
   - **Pages** report: "Not indexed" reasons. Expect `/404.html` excluded (by design: noindex).
   - **Enhancements:** Breadcrumbs, FAQ (Google shows FAQ rich results only for some authoritative sites; the markup is still valid), Review snippets should be **absent** (there are no reviews in markup by design).
   - **Core Web Vitals / HTTPS** reports.
5. **Link to GA4:** GA4 Admin → Product links → Search Console links.

## 2. Bing Webmaster Tools (also feeds DuckDuckGo, Yahoo, ChatGPT search)

1. <https://www.bing.com/webmasters> → sign in.
2. Fastest: **Import from Google Search Console** (after step 1 is verified). Done.
3. Otherwise: Add site → choose **HTML Meta Tag** → copy the `content` value of `msvalidate.01` → `.env` → `BING_SITE_VERIFICATION=…` → build → push → Verify.
4. Submit the sitemap: `https://www.agsjaipur.in/sitemap.xml`.
5. Optional: enable **IndexNow** under Settings, then submit changed URLs after each content update.

## 3. Google Analytics 4

1. <https://analytics.google.com> → Admin → **Create property** "AGS Jaipur website", time zone **India (GMT+5:30)**, currency **INR**.
2. Create a **Web** data stream for `https://www.agsjaipur.in`. Leave Enhanced measurement on.
3. Copy the **Measurement ID** (`G-XXXXXXXXXX`) → `.env` → `GA4_MEASUREMENT_ID=G-…` → build → push.
4. When the ID is set, the build automatically:
   - adds the gtag.js loader and allows Google Analytics domains in the Content-Security-Policy;
   - adds a GA4 paragraph to the Privacy Policy;
   - sends these **events**, which are already wired into every button:

| Event name | Fires when | Parameters |
|------------|-----------|------------|
| `phone_click` | Any "Call" button or phone link | `link_url`, `link_text`, `page_path` |
| `whatsapp_click` | Any WhatsApp button or link | same |
| `directions_click` | Any "Get directions" / Google Maps link | same |
| `review_click` | "Review us on Google" (appears once `googleReviewUrl` is set) | same |
| `enquiry_form_submit` | Contact page WhatsApp enquiry form sent | `topic` |

5. **Mark key events (conversions):** GA4 → Admin → Events → wait until each event has fired once (test it yourself on your phone) → toggle **Mark as key event** for `phone_click`, `whatsapp_click`, `directions_click`, `enquiry_form_submit`.
6. **Test:** GA4 → Admin → DebugView, or Reports → Realtime. Open the site on your phone and tap Call / WhatsApp / Directions.
7. **Data retention:** Admin → Data retention → 14 months.

**Privacy:** the site has no login, cart or payments. GA4 does not store IP addresses. If you later add ads remarketing or other trackers, update `src/pages/privacy.js` and consider a consent banner.

## 4. What to watch monthly

| Source | Metric | Where |
|--------|--------|-------|
| Search Console | Impressions and clicks for "avantika", "kirana store dhawas", "grocery store dhawas" | Performance → Queries |
| Search Console | Pages with impressions but low CTR → improve title/description | Performance → Pages |
| GA4 | `phone_click` + `whatsapp_click` + `directions_click` per month | Reports → Engagement → Events |
| GBP | Calls, direction requests, website clicks | GBP → Performance |

Keep a simple monthly spreadsheet of these numbers. It is the only honest way to judge whether the SEO work is paying off. **No ranking position is guaranteed.**

# Owner Input Required — Avantika General Store

The website only publishes facts that were already on the original site or that you have confirmed. Everything below is **missing or unverified**. Until you supply it, the site either hides that section or shows a neutral "call us to check" message. No placeholder text like "XXXX" is shown to visitors.

**How to update:** almost everything lives in one file, `src/config/business.js`. Edit the value, then run `npm run build && npm test`, then commit and push (see the root `README.md`).

Priority: **P1** = affects Google Maps / local ranking directly, **P2** = improves conversions and trust, **P3** = nice to have.

---

## 1. Facts that need confirming (already published, taken from the original site)

| # | Item | Currently published | Where it is set | Action |
|---|------|--------------------|-----------------|--------|
| 1 | **PIN code** | **302021** | `address.postalCode` | ⚠️ The original site said **302012**. Public postal directories (India Post via Vaishali Nagar S.O., onefivenine.com, voiceofvillage.in) list Dhawas / Ekta Nagar under **302021**; 302012 is Jhotwara. We changed it to 302021. **Please confirm** against a utility bill or your shop registration. If 302012 is right, change it back in one place. |
| 2 | Phone | +91 79924 64636 | `phone` | Confirm this is the number you want customers to call. |
| 3 | WhatsApp | Same number (917992464636) | `whatsapp.number` | Confirm WhatsApp (or WhatsApp Business) is active on it. If not, set `whatsapp: null` and every WhatsApp button disappears. |
| 4 | Opening hours | Mon–Sat 7:00 AM–10:00 PM, Sun 8:00 AM–9:00 PM | `openingHours` | Confirm. Add lunch breaks or festival closures if any. These **must match your Google Business Profile exactly**. |
| 5 | Payment methods | Cash, UPI | `paymentAccepted` | Confirm. Add "Debit card" / "Credit card" only if you accept them. |
| 6 | Owners | Manish & Rozy | `owners` | Confirm the names are spelled as you want them shown publicly. Add surnames only if you wish. |
| 7 | Product categories | 8 categories (grocery, dairy & bread, snacks & beverages, personal care, cleaning, baby, stationery, household) | `categories` | Confirm you stock each one. Remove any you do not. |

## 2. Missing facts (sections hidden until provided)

| # | Priority | Item | Why it matters | Where to set |
|---|----------|------|----------------|--------------|
| 8 | **P1** | **Shop / plot number and street** (e.g. "Plot 12, Main Road") | Exact address for Google, maps and citations. Right now only "Ekta Nagar, Dhawas" is shown. | `address.shopNumber` (it is placed before "Ekta Nagar" everywhere) |
| 9 | **P1** | **Nearest landmark to the shop** (temple, school, bus stop, chowk) | Helps people find you; used on the Location page. | `area.shopLandmark` |
| 10 | **P1** | **GPS coordinates** | Exact map pin and `geo` structured data. The original site had **26.9124, 75.7873**, which is a point in central Jaipur several kilometres from Dhawas, so we removed it. How to get it: stand at the shop entrance → Google Maps → long-press your blue dot → copy the two numbers. | `geo: { latitude, longitude }` |
| 11 | **P1** | **Google Business Profile URL** (once created/claimed) | "Get directions" will open your actual listing instead of a search. | `googleBusinessProfileUrl` |
| 12 | **P1** | **Google review link** (GBP → "Ask for reviews") | Adds a "Review us on Google" button. No button appears until this is set. | `googleReviewUrl` |
| 13 | P2 | **Real photos of the shop** (see the photo checklist in `GOOGLE_BUSINESS_PROFILE_GUIDE.md`) | The gallery now uses photos labelled "illustrative". Real photos build trust and are needed for GBP. | Put files in `images/`, run `npm run images`, update `src/pages/home.js` gallery |
| 14 | P2 | **Home delivery** — do you deliver? Area, minimum order, charges, hours? | Big local search query. The site currently says "call to ask" and makes no promise. | `homeDelivery: { note: "We deliver within about 2 km of Ekta Nagar for orders above ₹500, 9 AM–8 PM." }` (write your real terms). This updates the FAQ answer on every page and the About page facts table. |
| 15 | P2 | **Social / listing profiles** (Facebook, Instagram, JustDial, etc.) — only ones you control | Added to `sameAs` in structured data; connects your identity across the web. | `sameAs: ["https://..."]` |
| 16 | P2 | **Year the shop opened** | Shown on the About page and as `foundingDate`. Not shown until known. | `foundingYear` |
| 17 | P2 | **Your story** — 3–5 sentences: why you started, how long in Dhawas, what you care about | Makes the About page genuinely yours (E-E-A-T). The page now has a neutral, factual version. | `src/pages/about.js` |
| 18 | P2 | **Common items / brands you keep regularly** (e.g. "Aashirvaad atta, Amul milk, Tata salt") | Category pages are written generically and do not name brands. Real examples help both customers and search. | `categories[].summary` in `business.js` and the category pages |
| 19 | P2 | **Review the three guides** (`/guides/...`) | They are general household advice written for you. Please read them and tell us anything you disagree with or want to add from your experience. | `src/pages/guide-*.js` |
| 20 | P3 | **Email address** (only if you check it) | Optional contact method; appears in every contact block. | `email` |
| 21 | P3 | **GSTIN / FSSAI registration number** (only if you have them and want them public) | Trust signal; appears in the footer and About page. Never invent or guess these. | `gstin`, `fssaiLicence` |
| 22 | P3 | **Price range** (₹ / ₹₹) | Optional schema field; the original "₹" was removed because it was not confirmed. | `priceRange` |
| 23 | P3 | **UPI QR image** | Shown on the Contact page. | Save as `images/upi-qr.png`, set `upiQrImage: "/images/upi-qr.png"` |
| 24 | P3 | **Google Analytics 4 ID, Search Console and Bing verification tokens** | Measurement. See `SEARCH_CONSOLE_SETUP.md`. | `.env` (see `.env.example`) |

## 3. Things removed from the original site because they were unverifiable

These were on the old homepage. They were removed because they could not be verified and could mislead customers or breach Google's guidelines. Add any of them back **only with evidence**:

- Three named testimonials (Priya Sharma and others) with 5-star ratings. If these are real customers, ask them to post the same words as Google reviews instead.
- Counters: "5000+ Happy Customers", "500+ Products", "98% Customer Satisfaction".
- "100% Quality", "Best Value Guarantee", "Premium Products".
- GPS coordinates 26.9124, 75.7873 (wrong location).
- `priceRange: ₹` in schema.

## 4. Security / infrastructure (for whoever manages the server)

- `host.cfg` is public on the website and contains the POS server IP (`13.234.31.6`). The footer "POS Management Portal" link points to `http://13.234.31.6:6003/login`, **plain HTTP**. Passwords typed there travel unencrypted. Recommended: put the POS behind a sub-domain with HTTPS (e.g. `pos.agsjaipur.in` with a Let's Encrypt certificate), restrict by IP or VPN, and then update `host.cfg`. The link is `rel="nofollow"` and `/host.cfg` is disallowed in robots.txt, but that does **not** hide it from people.
- GitHub Pages cannot send custom HTTP headers. The site ships a Content-Security-Policy as a `<meta>` tag. If you move to Cloudflare/Netlify, add HSTS, X-Content-Type-Options, frame-ancestors and Permissions-Policy as real headers.

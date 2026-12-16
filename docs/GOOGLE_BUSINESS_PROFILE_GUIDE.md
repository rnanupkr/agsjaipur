# Google Business Profile (GBP) Guide — Avantika General Store

**Status:** No Google Business Profile for "Avantika General Store" was found on 16 Dec 2026. This website project has **no access** to any Google account, so nothing has been created, claimed or edited on Google. Every step below must be done by the owners (Manish or Rozy) from their own Google account.

For a neighbourhood shop, GBP decides whether you appear in the **map results** for "kirana store near me", "grocery store Dhawas" and similar searches. The website supports it, but cannot replace it.

---

## 1. Create or claim the profile (about 20 minutes, plus verification)

1. Go to **business.google.com** on a phone or laptop and sign in with a Google account the **owners** control (not a staff member's or a freelancer's account).
2. Search for "Avantika General Store". If a listing already exists, choose **Claim this business**. If not, choose **Add your business**.
3. Enter the details **exactly** as below. Consistency with the website matters.
4. **Verification:** Google will ask for a video recording (usually), a phone/SMS code, or a postcard. For video, record continuously: the street sign or a nearby landmark → the shop signboard with "Avantika General Store" visible → the counter and shelves → you unlocking or operating the billing counter. No cuts.
5. Once verified, copy two links into `src/config/business.js` and rebuild:
   - **Profile/Maps link:** Maps → your listing → Share → copy → `googleBusinessProfileUrl`
   - **Review link:** GBP dashboard → "Ask for reviews" → copy → `googleReviewUrl`

## 2. Exact profile fields (copy-paste)

| Field | Value |
|-------|-------|
| Business name | **Avantika General Store** (exactly as on the signboard; do not add "Grocery", "Dhawas", "Best" etc.) |
| Primary category | **Grocery store** |
| Additional categories (only if true) | General store · Convenience store. Add "Home goods store" only if household products are a major part of sales. |
| Address | `[Shop/Plot no.]`, Ekta Nagar, Dhawas, Jaipur, Rajasthan **302021** (confirm the PIN; see `OWNER_INPUT_REQUIRED.md` #1) |
| Map pin | Drag the pin onto your **actual shop door**. Then copy the coordinates into `business.js` → `geo`. |
| Service area | Leave empty if customers come to you. Add only if you confirm home delivery. |
| Phone | +91 79924 64636 |
| Website | `https://www.agsjaipur.in/` |
| Hours | Mon–Sat 7:00 AM – 10:00 PM · Sun 8:00 AM – 9:00 PM. Add **special hours** for Diwali, Holi and other closures before they happen. |
| Attributes (only if true) | Accepts UPI / NFC mobile payments, Cash · In-store shopping · In-store pickup · Delivery (only if confirmed) · Wheelchair accessible entrance (only if there is no step) |
| Opening date | Year/month you opened (also add it to `business.js` → `foundingYear`) |

### Business description (750-character limit; this one is about 570 characters)

> Avantika General Store (AGS Jaipur) is an owner-run neighbourhood grocery and general store in Ekta Nagar, Dhawas, Jaipur, run by Manish and Rozy. We stock everyday kitchen staples — atta, rice, dal, oil, sugar, masale — along with dairy and bread, biscuits and namkeen, tea and cold drinks, soaps and toiletries, cleaning products, baby-care items, stationery and small household essentials. We're open seven days a week: 7 AM to 10 PM Monday to Saturday and 8 AM to 9 PM on Sunday. Pay by cash or UPI. Call or WhatsApp us to check if an item is in stock before you come.

Only add delivery wording after it is confirmed. Do not add phone numbers or URLs inside the description (Google strips or penalises them; the phone already has its own field).

## 3. Products and services (GBP → Edit products)

Add 6–8 "product" cards, one per category, with **your own photo** of that shelf:

| Product card | Description (≤1,000 chars; keep it short) | Price |
|--------------|-------------------------------------------|-------|
| Kitchen staples | Atta, rice, dal, cooking oil, sugar, salt and masale for daily cooking. | Leave blank or "Call for price" |
| Dairy & bread | Everyday milk products and bread for breakfast and chai-time. | — |
| Snacks & beverages | Biscuits, namkeen, chips, tea, coffee and cold drinks. | — |
| Personal care | Soap, shampoo, toothpaste, hair oil and toiletries. | — |
| Cleaning products | Detergent, dishwash, floor and toilet cleaners. | — |
| Baby care | Everyday baby-care items. | — |
| Stationery | Notebooks, pens, pencils and school basics. | — |
| Household essentials | Matchboxes, agarbatti, batteries and other small daily needs. | — |

Never list prices you don't keep up to date.

## 4. Weekly posting plan (GBP → Add update)

Post **once a week**, 2–3 short lines plus one real photo. Add the "Call" button or a "Learn more" link to a relevant page on the website.

| Week | Post idea | Link to |
|------|-----------|---------|
| 1 | "We're on Google! Open 7 AM–10 PM, Mon–Sat. Save us for your daily needs." | `/` |
| 2 | Photo of the staples shelf: "Monthly ration shopping? Atta, dal, rice and oil, all in one stop." | `/grocery-store-in-dhawas-jaipur/` |
| 3 | "Not sure if we have your brand? WhatsApp us a photo and we'll check." | `/contact/` |
| 4 | Our guide: monthly grocery checklist | `/guides/monthly-grocery-checklist/` |
| 5 | Early-morning milk & bread: "Open from 7 AM (8 AM Sunday)." | `/daily-needs-store-dhawas/` |
| 6 | New arrivals or seasonal items (real stock only) | — |
| 7 | Storage tips for the monsoon/summer | `/guides/how-to-store-rice-atta-dal/` |
| 8 | Festival hours (Diwali/Holi/Eid etc.) — also set **special hours** | `/faq/` |

Use **Offer** posts only for real offers with real end dates.

## 5. Photo checklist (real photos only)

Take these on a phone in daylight, landscape, without filters. Upload to GBP **and** send them to whoever updates the website, who will run `npm run images` and replace the illustrative gallery.

- [ ] **Shop front** from across the road, with the signboard readable (most important)
- [ ] Shop front close-up of the **signboard**
- [ ] Street view showing the nearest **landmark** and the shop together
- [ ] **Inside**, wide shot from the door
- [ ] Each shelf category: staples, dairy fridge, snacks, personal care, cleaning, baby, stationery, household
- [ ] The **billing counter** with UPI QR visible (blur personal details if needed)
- [ ] **Owners** at the counter (optional, but builds trust — only if Manish and Rozy are comfortable)
- [ ] Logo (square, 720×720 or larger) and cover photo (16:9)
- [ ] Short 10–30 s video walking through the shop

**Never** upload stock photos, photos of other shops, or photos of competitor products made to look like your shop.

## 6. Reviews — ethical strategy

**Rules (Google policy and Indian consumer-protection law; the Consumer Protection (E-Commerce) Rules and BIS IS 19000:2022 on online reviews):**
- ✅ Ask every customer, the same way, whether their experience was good or bad.
- ❌ No discounts, freebies, cashback or lucky draws for reviews.
- ❌ No "review gating" (asking only happy customers, or screening first).
- ❌ No reviews from family, staff or friends posing as customers; no review exchanges with other shops; no paid review services.
- ❌ Never post reviews of competitors.

**How to ask (pick one, use consistently):**
1. Print the **review QR code** (GBP → Ask for reviews → QR) on an A5 card at the counter: *"Happy with our service? Or think we could do better? Tell us on Google — it helps our neighbours find us."*
2. After a WhatsApp order or enquiry, send the review link once:

**WhatsApp template (English):**
> Namaste! Thank you for shopping at Avantika General Store. If you have a minute, we'd be grateful for an honest Google review — it helps other families in Dhawas find us: `[review link]` — Manish & Rozy

**WhatsApp template (Hindi):**
> नमस्ते! अवंतिका जनरल स्टोर से खरीदारी के लिए धन्यवाद। अगर आपके पास एक मिनट हो, तो कृपया Google पर अपना सच्चा अनुभव लिखें — इससे धावास के दूसरे परिवारों को हमें ढूंढने में मदद मिलती है: `[review link]` — मनीष और रोज़ी

**Replying to reviews (within 48 hours, every review):**
- Positive: *"Thank you, [name]! Glad you found what you needed. See you again soon. — Manish & Rozy, Avantika General Store"* (vary the wording; don't paste the same reply everywhere).
- Negative: thank them, apologise for the experience without arguing, offer to fix it offline: *"Sorry to hear this, [name]. We'd like to make it right — please call us on +91 79924 64636."* Never reveal customer details.
- Fake or abusive review: reply politely once, then use **Report review** in GBP. Do not threaten the reviewer.

**Old website testimonials:** if those customers are real, ask them to post their words on Google themselves. Do not copy them onto GBP or back onto the website.

## 7. Q&A

GBP's Q&A feature may not be available on all profiles. If it is, post the common questions (hours, UPI, delivery, parking) yourself from the owner account, answer them, and keep them consistent with `/faq/` on the website.

## 8. Monthly maintenance (15 minutes)

- [ ] Check the hours are still right; add upcoming holiday hours
- [ ] Reply to all new reviews
- [ ] 4 posts published this month
- [ ] 3+ new real photos
- [ ] Check "Suggested edits" from Google/the public and reject wrong ones
- [ ] Look at **Performance**: calls, direction requests, website clicks. Note them in a sheet alongside GA4 numbers

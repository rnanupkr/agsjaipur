# SEO Keyword Map — Avantika General Store

**One primary intent per URL.** Each page owns one search intent so that pages don't compete with each other. Secondary terms appear naturally in headings and copy; nothing is repeated for its own sake.

> **About search volumes:** this project had no access to Google Keyword Planner, Ahrefs or Semrush, so **no volume numbers are claimed.** Priority is based on intent and local relevance. Once Search Console has 4–8 weeks of data, replace the "Priority" column with real impressions (Search Console → Performance → Queries) and revise.

Legend: **Intent** N = navigational, L = local/transactional ("near me" / visit), I = informational. **Priority** H/M/L.

## 1. Page-to-keyword assignments

| URL | Primary keyword | Secondary / supporting | Intent | Priority | Title tag (as built) |
|-----|----------------|------------------------|--------|----------|----------------------|
| `/` | Avantika General Store | AGS Jaipur, grocery store Dhawas Jaipur, general store Ekta Nagar | N + L | H | Avantika General Store \| Grocery Store in Dhawas, Jaipur |
| `/grocery-store-in-dhawas-jaipur/` | grocery store in Dhawas Jaipur | grocery shop near Heerapura, atta dal rice shop Dhawas, grocery store Ekta Nagar, grocery shop 302021 | L | H | Grocery Store in Dhawas, Jaipur \| Avantika General Store |
| `/kirana-store-in-dhawas-jaipur/` | kirana store in Dhawas Jaipur | kirana shop Ekta Nagar, kirana store near me (Dhawas), किराना स्टोर धावास | L | H | Kirana Store in Dhawas, Jaipur \| Avantika General Store |
| `/general-store-in-dhawas-jaipur/` | general store in Dhawas Jaipur | general store Ekta Nagar, personal care / cleaning products shop Dhawas, stationery shop Dhawas | L | H | General Store in Dhawas, Jaipur \| Avantika General Store |
| `/daily-needs-store-dhawas/` | daily needs store Dhawas | milk bread shop Dhawas, early-morning store Dhawas, household essentials Dhawas | L | M | Daily Needs Store in Dhawas, Jaipur \| AGS Jaipur |
| `/about-avantika-general-store/` | about Avantika General Store | AGS Jaipur owners, Manish & Rozy, owner-run store Dhawas | N | M | About Avantika General Store (AGS Jaipur), Dhawas |
| `/contact/` | Avantika General Store contact number | AGS Jaipur phone, WhatsApp grocery Dhawas | N | H | Contact Avantika General Store \| Call, WhatsApp, Visit |
| `/location/` | Avantika General Store location | Ekta Nagar Dhawas directions, grocery store near Girdharipura Road / Ajmer Road side | N + L | H | Location & Directions \| Avantika General Store, Dhawas |
| `/faq/` | Avantika General Store timings | opening hours, home delivery, UPI payment, open on Sunday | N + I | M | FAQ \| Avantika General Store, Dhawas, Jaipur |
| `/guides/` | grocery shopping guides | — (hub page) | I | L | Grocery Shopping Guides \| Avantika General Store Jaipur |
| `/guides/monthly-grocery-checklist/` | monthly grocery list India | monthly ration list, grocery checklist for family of 4, kirana list | I | M | Monthly Grocery Checklist for Indian Households |
| `/guides/how-to-store-rice-atta-dal/` | how to store rice atta dal | keep insects out of rice, store atta in monsoon, dal storage tips | I | M | How to Store Rice, Atta and Dal at Home \| AGS Jaipur |
| `/guides/how-to-read-expiry-dates/` | how to read expiry date on food India | best before vs use by, date of manufacture meaning, FSSAI label | I | M | How to Read Expiry Dates on Packaged Food in India |
| `/privacy-policy/` | — | — | — | — | Privacy Policy \| Avantika General Store, Jaipur |

## 2. Why separate grocery / kirana / general / daily-needs pages are not doorway pages

Google's doorway-page guidance targets near-identical pages that differ only by a swapped keyword or city. These four pages:

- each describe a **different part of the real product range** (grocery staples; household/personal care/stationery; the kirana way of shopping, with top-ups and owner service; early-morning and daily items);
- have **different body copy, different FAQs, different tables and lists**, and 700–925 words of unique content each;
- all concern the **same single physical store and locality**. There are no pages for areas the shop does not serve, such as "grocery store in Vaishali Nagar".

**Do not** create pages like `/grocery-store-in-vaishali-nagar/` or `/kirana-store-near-ajmer-road/` unless the business opens a branch there.

## 3. Keywords deliberately *not* targeted

| Term | Reason |
|------|--------|
| "best grocery store in Jaipur", "cheapest kirana" | Unverifiable superlatives. |
| "home delivery grocery Dhawas", "online grocery Jaipur" | Delivery is not confirmed. Target these after the owner confirms (`OWNER_INPUT_REQUIRED.md` #14). |
| Brand + "near me" (e.g. "Amul milk near me") | Brand stock is not confirmed. |
| Neighbourhoods beyond walking/short-drive distance | Would be a doorway pattern. |
| Competitor names | Not ethical, and of no value. |

## 4. Near-term opportunities (after owner input)

1. "home delivery grocery Dhawas" — FAQ answer plus a section on the daily-needs page, once delivery terms are known.
2. "grocery store open early Dhawas" — already supported by the 7 AM opening time. Make it stronger by adding the shop's real photos with the opening sign.
3. Hindi queries ("किराना स्टोर धावास जयपुर") — the site has a Hindi tagline and the kirana page uses the Hindi term; Hindi category names exist in `business.js` but are not yet displayed. A full Hindi version (`/hi/`) is a later option (see `CONTENT_CALENDAR.md`).
4. Seasonal informational topics (Diwali shopping list, monsoon storage, summer drinks) — see `CONTENT_CALENDAR.md`.

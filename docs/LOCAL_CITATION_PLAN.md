# Local Citation Plan — Avantika General Store

A **citation** is any online listing of the business name, address and phone (NAP). Consistent citations help Google trust that the business is real and located where the GBP says.

**Rules:**
- Only list on real, reputable directories, using the owners' own accounts and logins.
- **Never** buy citation packages, use link farms or PBNs, or create listings on spammy "free backlink" sites.
- **Never** create a listing with details that aren't confirmed.
- No listing below has been created by this project. These are owner actions.

## 1. The canonical NAP (use exactly this everywhere)

```
Avantika General Store
[Shop/Plot No. — to confirm], Ekta Nagar, Dhawas, Jaipur, Rajasthan 302021
+91 79924 64636
https://www.agsjaipur.in/
Mon–Sat 7:00 AM–10:00 PM, Sun 8:00 AM–9:00 PM
Category: Grocery store
```

**Complete `OWNER_INPUT_REQUIRED.md` items 1, 8 and 10 (PIN, shop number, GPS) before building citations.** Changing NAP later means editing every listing again.

Short description for directories (about 250 characters):
> Owner-run grocery and general store in Ekta Nagar, Dhawas, Jaipur. Kitchen staples, dairy & bread, snacks, personal care, cleaning, baby care, stationery and household essentials. Open 7 days. Cash & UPI.

## 2. Priority order

| Tier | Platform | Why | Cost | Notes |
|------|----------|-----|------|-------|
| **1** | **Google Business Profile** | Drives map results | Free | See `GOOGLE_BUSINESS_PROFILE_GUIDE.md`. Do this first. |
| 1 | **Bing Places for Business** (bingplaces.com) | Bing, Copilot, ChatGPT search | Free | Can import directly from GBP once verified. |
| 1 | **Apple Business Connect** (businessconnect.apple.com) | Apple Maps / Siri on iPhones | Free | Needs an Apple ID; verify by phone or documents. |
| 1 | **WhatsApp Business profile** | Customers already message you | Free | Set business name, address, hours, website, category "Grocery store", catalogue with real photos. |
| 2 | **JustDial** (justdial.com → Free listing) | Widely used in Jaipur for local search | Free basic | Decline paid upsells unless you want them. JustDial may call you repeatedly to sell packages. |
| 2 | **Facebook Page** | Social proof; often appears in brand searches | Free | Category: Grocery store. Add to `business.js` → `sameAs`. |
| 2 | **Instagram Business** | Shop photos, new arrivals | Free | Link the website in the bio. Add to `sameAs`. |
| 2 | **magicpin** (merchant app) | Already lists nearby competitors | Free basic | Only if you want to use it actively. |
| 3 | **Sulekha**, **IndiaMART** (only if you do wholesale) | Secondary directories | Free basic | Skip IndiaMART unless you sell in bulk. |
| 3 | **OpenStreetMap** (openstreetmap.org) | Feeds many apps | Free | Add the shop as `shop=convenience` or `shop=supermarket` with name, phone and opening hours. Only at your true location. |
| 3 | Local RWA / colony WhatsApp groups or notice boards | Real community reach | Free | Not a citation, but drives real visits. Share the website link. |

**Skip:** paid "submit to 500 directories" services, foreign directories unrelated to India, and anything asking for payment to "guarantee rankings".

## 3. Tracking sheet

Keep a simple spreadsheet:

| Platform | Listing URL | Login email (owner's) | Date created | NAP matches? | Verified? | Last checked |
|----------|------------|-----------------------|--------------|--------------|-----------|--------------|
| Google Business Profile | | | | | | |
| Bing Places | | | | | | |
| Apple Business Connect | | | | | | |
| JustDial | | | | | | |
| Facebook | | | | | | |
| Instagram | | | | | | |

After a profile is live and owner-controlled, add its URL to `sameAs` in `src/config/business.js`. That connects the listings to the website in structured data. Rebuild and push.

## 4. Clean-up

- Search Google for `"7992464636"` and `"Avantika General Store" Jaipur` every quarter. If someone else created an inaccurate listing (common with JustDial and data aggregators), claim it and correct it rather than creating a duplicate.
- If the shop ever moves or changes number, update **GBP first**, then the website (`business.js`), then every row of the tracking sheet.

## 5. Ethical local links (optional, slow but valuable)

- A listing on the local RWA, ward or colony website, if one exists.
- Nearby schools' or clinics' "useful local services" pages, if they have them and you have a real relationship.
- Local news coverage of a genuine event (e.g. a festival food drive).

Never pay for links or exchange links with unrelated sites.

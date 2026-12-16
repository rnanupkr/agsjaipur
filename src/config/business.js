/**
 * Single source of truth for Avantika General Store business information.
 *
 * Every page, the JSON-LD structured data, the sitemap, the manifest and the
 * footer read from this file. Change a value here, run `npm run build`, and the
 * whole site updates.
 *
 * RULES
 * - Only publish facts the owners have confirmed. Unknown values stay `null`;
 *   templates hide any section whose data is `null`.
 * - See docs/OWNER_INPUT_REQUIRED.md for the list of values still needed.
 */

const business = {
  name: "Avantika General Store",
  shortName: "AGS Jaipur",
  alternateNames: ["AGS Jaipur", "AGS", "Avantika Store"],
  hindiName: "अवंतिका जनरल स्टोर",
  tagline: "Your neighbourhood grocery & general store in Dhawas, Jaipur",
  hindiTagline: "विश्वास आपका, सेवा हमारी",
  category: "Grocery Store / General Store",
  schemaType: "GroceryStore",
  description:
    "Avantika General Store (AGS Jaipur) is an owner-run neighbourhood grocery and general store in Ekta Nagar, Dhawas, Jaipur 302021, stocking grocery staples, dairy and bread, snacks, personal care, cleaning products, baby products, stationery and daily household essentials.",

  /* Owners as shown on the original website. */
  owners: ["Manish", "Rozy"],
  ownersDisplay: "Manish & Rozy",

  address: {
    /* Shop / plot number is not yet confirmed — add it here when known, e.g. "Shop No. 4, Ekta Nagar". */
    shopNumber: null,
    locality: "Ekta Nagar",
    area: "Dhawas",
    city: "Jaipur",
    state: "Rajasthan",
    stateCode: "IN-RJ",
    postalCode: "302021",
    country: "IN",
    countryName: "India",
  },

  phone: {
    e164: "+917992464636",
    display: "+91 79924 64636",
    local: "7992464636",
  },

  /* Same number as the phone; used for wa.me links. Set to null to hide WhatsApp buttons. */
  whatsapp: {
    number: "917992464636",
    greeting: "Namaste Avantika General Store! I have a question:",
  },

  email: null,

  /* Opening hours as published on the original website. 24-hour HH:MM. */
  openingHours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      label: "Monday – Saturday",
      opens: "07:00",
      closes: "22:00",
    },
    { days: ["Sunday"], label: "Sunday", opens: "08:00", closes: "21:00" },
  ],

  paymentAccepted: ["Cash", "UPI"],
  currenciesAccepted: "INR",

  /* Unknown until confirmed by the owners. Keep null to avoid publishing guesses. */
  homeDelivery: null,
  foundingYear: null,
  priceRange: null,
  gstin: null,
  fssaiLicence: null,

  /* Exact shop coordinates (from the Google Business Profile pin). Null = not published. */
  geo: null,

  /* Google Business Profile links. Paste the real URLs once the profile is verified. */
  googleBusinessProfileUrl: null,
  googleReviewUrl: null,

  /* Verified official social/profile URLs only. */
  sameAs: [],

  /* UPI QR image path (e.g. "/images/upi-qr.png"). Null hides the QR card. */
  upiQrImage: null,

  /* Public, well-documented area context around Ekta Nagar, Dhawas (Ward 18, Jaipur). */
  area: {
    nearbyLocalities: ["Heerapura", "Girdharipura", "Jagdamba Nagar", "Vaishali Nagar"],
    nearbyRoads: ["Ajmer Road", "Dhawas Road", "Girdharipura Road"],
    nearbyLandmarks: ["Heerapura Power House", "Jagdamba Nagar bus stand"],
    /* Exact landmark directly next to the shop, confirmed by the owners. */
    shopLandmark: null,
  },

  categories: [
    {
      id: "grocery",
      name: "Grocery",
      hindi: "किराना",
      icon: "basket-shopping",
      summary: "Atta, rice, dal, cooking oil, sugar, salt, masale and other kitchen staples.",
      page: "/grocery-store-in-dhawas-jaipur/",
    },
    {
      id: "dairy-bread",
      name: "Dairy & Bread",
      hindi: "दूध और ब्रेड",
      icon: "cheese",
      summary: "Everyday dairy and bread for breakfast and chai-time.",
      page: "/daily-needs-store-dhawas/",
    },
    {
      id: "snacks-beverages",
      name: "Snacks & Beverages",
      hindi: "नमकीन और पेय",
      icon: "cookie-bite",
      summary: "Biscuits, namkeen, chips, tea, coffee and cold drinks.",
      page: "/grocery-store-in-dhawas-jaipur/",
    },
    {
      id: "personal-care",
      name: "Personal Care",
      hindi: "पर्सनल केयर",
      icon: "pump-soap",
      summary: "Soap, shampoo, toothpaste, hair oil and daily toiletries.",
      page: "/general-store-in-dhawas-jaipur/",
    },
    {
      id: "cleaning",
      name: "Cleaning Products",
      hindi: "सफ़ाई का सामान",
      icon: "spray-can-sparkles",
      summary: "Detergent, dishwash, floor and toilet cleaners.",
      page: "/general-store-in-dhawas-jaipur/",
    },
    {
      id: "baby",
      name: "Baby Products",
      hindi: "बेबी प्रोडक्ट्स",
      icon: "baby",
      summary: "Everyday baby-care items for young families.",
      page: "/general-store-in-dhawas-jaipur/",
    },
    {
      id: "stationery",
      name: "Stationery",
      hindi: "स्टेशनरी",
      icon: "pencil",
      summary: "Notebooks, pens, pencils and school basics.",
      page: "/general-store-in-dhawas-jaipur/",
    },
    {
      id: "household",
      name: "Daily Household Essentials",
      hindi: "घरेलू ज़रूरतें",
      icon: "house",
      summary: "The small things every home runs out of — matchboxes, agarbatti, batteries and more.",
      page: "/daily-needs-store-dhawas/",
    },
  ],
};

module.exports = business;

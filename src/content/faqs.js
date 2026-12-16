/**
 * Customer FAQ answers, built from the central business config so every page
 * (and the FAQPage JSON-LD) says exactly the same thing.
 */

const b = require("../config/business");
const { esc, formatTime, telUrl, whatsappUrl, directionsUrl, fullAddressLine } = require("../lib/html");

const hoursText = b.openingHours
  .map((h) => `${h.label}: ${formatTime(h.opens)} to ${formatTime(h.closes)}`)
  .join("; ");

const phoneLink = `<a href="${telUrl()}" data-track="phone_click">${esc(b.phone.display)}</a>`;
const waLink = whatsappUrl()
  ? `<a href="${esc(whatsappUrl())}" target="_blank" rel="noopener" data-track="whatsapp_click">WhatsApp</a>`
  : null;
const dirLink = `<a href="${esc(directionsUrl())}" target="_blank" rel="noopener" data-track="directions_click">Get Directions</a>`;

const faqs = {
  location: {
    q: "Where is Avantika General Store located?",
    a: `<p>Avantika General Store is in ${esc(fullAddressLine())}. Ekta Nagar is a residential colony in Dhawas, in the Ajmer Road area of west Jaipur, close to Heerapura and Girdharipura. Tap ${dirLink} to open the route in Google Maps.</p>`,
  },
  inDhawas: {
    q: "Is Avantika General Store in Dhawas, Jaipur?",
    a: `<p>Yes. The store is in Ekta Nagar, Dhawas, Jaipur, Rajasthan — PIN code ${b.address.postalCode}. Its short name is AGS Jaipur, which is also the name of this website, agsjaipur.in.</p>`,
  },
  contact: {
    q: "How can I contact Avantika General Store?",
    a: `<p>Call ${phoneLink}${waLink ? ` or send a ${waLink} message to the same number` : ""}. You can also walk in during opening hours — ${esc(hoursText)}.</p>`,
  },
  products: {
    q: "What products does Avantika General Store sell?",
    a: `<p>The store stocks eight everyday categories: ${b.categories
      .map((c) => c.name.toLowerCase())
      .join(", ")
      .replace(/, ([^,]*)$/, " and $1")}. Stock changes through the week, so call or WhatsApp to check a particular brand or pack size.</p>`,
  },
  dailyEssentials: {
    q: "Does Avantika General Store sell daily grocery essentials?",
    a: `<p>Yes. Everyday essentials are what the store is for — grocery staples for the kitchen, dairy and bread for breakfast, and household basics such as cleaning supplies and toiletries. The shop opens at ${formatTime(b.openingHours[0].opens)} from Monday to Saturday, so early-morning needs are covered.</p>`,
  },
  hours: {
    q: "What are the store's opening hours?",
    a: `<p>${esc(hoursText)}. The store is open seven days a week. On festivals and holidays timings can change — please call ${phoneLink} if you are planning a late visit.</p>`,
  },
  delivery: {
    q: "Is home delivery available?",
    a: b.homeDelivery
      ? `<p>${esc(b.homeDelivery.note)} Please call ${phoneLink}${waLink ? ` or send a ${waLink} message` : ""} to place a delivery order.</p>`
      : `<p>Delivery details are not published on this website yet. Please call ${phoneLink}${waLink ? ` or send a ${waLink} message` : ""} to ask whether delivery is possible for your order and address.</p>`,
  },
  directions: {
    q: "How can customers find directions to the store?",
    a: `<p>Tap ${dirLink} on any page of this website, or search for “Avantika General Store, Ekta Nagar, Dhawas” in Google Maps. If you are unsure which lane to take once you reach Ekta Nagar, call ${phoneLink} and we will guide you.</p>`,
  },
  payment: {
    q: "Which payment methods does the store accept?",
    a: `<p>${esc(b.paymentAccepted.join(" and "))}. UPI works with any UPI app on your phone.</p>`,
  },
  ags: {
    q: "What does AGS Jaipur stand for?",
    a: `<p>AGS is short for Avantika General Store. “AGS Jaipur” is the short name used for the store in Ekta Nagar, Dhawas, and for this website.</p>`,
  },
  stockCheck: {
    q: "Can I check whether an item is in stock before visiting?",
    a: `<p>Yes. Call ${phoneLink}${waLink ? ` or send a ${waLink} message` : ""} with the item name, brand and pack size. It saves you a trip if something has run out.</p>`,
  },
  owners: {
    q: "Who runs Avantika General Store?",
    a: `<p>Avantika General Store is owner-run by ${esc(b.ownersDisplay)}, who look after the shop and its customers day to day.</p>`,
  },
};

module.exports = { faqs, hoursText };

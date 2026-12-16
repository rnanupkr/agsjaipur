/**
 * HTML helpers and shared layout components.
 */

const business = require("../config/business");
const site = require("../config/site");
const { icon } = require("./icons");

/* ---------- primitives ---------- */

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function absUrl(p) {
  if (/^https?:\/\//.test(p)) return p;
  return site.origin + (p.startsWith("/") ? p : `/${p}`);
}

/* ---------- business-derived values ---------- */

function fullAddressLine() {
  const a = business.address;
  return [a.shopNumber, a.locality, a.area, a.city, `${a.state} ${a.postalCode}`].filter(Boolean).join(", ");
}

function streetAddress() {
  const a = business.address;
  return [a.shopNumber, a.locality, a.area].filter(Boolean).join(", ");
}

const mapsQuery = () => `${business.name}, ${fullAddressLine()}`;

function directionsUrl() {
  return (
    business.googleBusinessProfileUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery())}`
  );
}

function mapEmbedUrl() {
  return `https://maps.google.com/maps?q=${encodeURIComponent(mapsQuery())}&output=embed`;
}

function telUrl() {
  return `tel:${business.phone.e164}`;
}

function whatsappUrl(message) {
  if (!business.whatsapp) return null;
  const text = message || business.whatsapp.greeting;
  return `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(text)}`;
}

function formatTime(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
}

function hoursSummary() {
  return business.openingHours.map((h) => `${h.label}: ${formatTime(h.opens)} – ${formatTime(h.closes)}`).join("; ");
}

/* ---------- components ---------- */

function btnCall(cls = "btn btn--primary btn--lg", label = "Call Now") {
  return `<a href="${telUrl()}" class="${cls}" data-track="phone_click">${icon("phone")} ${esc(label)}</a>`;
}

function btnWhatsapp(cls = "btn btn--outline-dark btn--lg", label = "WhatsApp Us", message) {
  const url = whatsappUrl(message);
  if (!url) return "";
  return `<a href="${esc(url)}" class="${cls}" target="_blank" rel="noopener" data-track="whatsapp_click">${icon("whatsapp")} ${esc(label)}</a>`;
}

function btnDirections(cls = "btn btn--secondary btn--lg", label = "Get Directions") {
  return `<a href="${esc(directionsUrl())}" class="${cls}" target="_blank" rel="noopener" data-track="directions_click">${icon("location-dot")} ${esc(label)}</a>`;
}

function btnReview(cls = "btn btn--outline-dark", label = "Review us on Google") {
  if (!business.googleReviewUrl) return "";
  return `<a href="${esc(business.googleReviewUrl)}" class="${cls}" target="_blank" rel="noopener" data-track="review_click">${icon("star")} ${esc(label)}</a>`;
}

function hoursList(cls = "contact__hours-list") {
  const rows = business.openingHours
    .map(
      (h) =>
        `<li><span>${esc(h.label)}</span> <span><time datetime="${h.opens}">${formatTime(h.opens)}</time> – <time datetime="${h.closes}">${formatTime(h.closes)}</time></span></li>`
    )
    .join("");
  return `<ul class="${cls}">${rows}</ul>`;
}

function openStatus() {
  const data = JSON.stringify(business.openingHours.map((h) => ({ d: h.days, o: h.opens, c: h.closes })));
  return `<p class="open-status" data-open-status='${esc(data)}' hidden></p>`;
}

function napBlock({ withOwners = true, withName = true } = {}) {
  return `<address class="nap">
    ${withName ? `<p class="contact__detail">${icon("store")} <strong>${esc(business.name)}</strong></p>` : ""}
    <p class="contact__detail">${icon("location-dot")} <span>${esc(fullAddressLine())}${
      business.area.shopLandmark ? ` (near ${esc(business.area.shopLandmark)})` : ""
    }</span></p>
    <p class="contact__detail">${icon("phone")} <a href="${telUrl()}" data-track="phone_click">${esc(business.phone.display)}</a></p>
    ${business.email ? `<p class="contact__detail">${icon("message")} <a href="mailto:${esc(business.email)}">${esc(business.email)}</a></p>` : ""}
    ${withOwners ? `<p class="contact__detail">${icon("user-group")} <span>Run by ${esc(business.ownersDisplay)}</span></p>` : ""}
  </address>`;
}

function contactCard({ heading = business.name, headingTag = "h2" } = {}) {
  return `<div class="contact__card glass-card">
    <${headingTag} class="contact__card-title">${icon("store")} ${esc(heading)}</${headingTag}>
    ${napBlock({ withName: heading !== business.name })}
    <div class="contact__actions">
      ${btnCall("btn btn--primary")}
      ${btnDirections("btn btn--outline-dark", "Google Maps")}
      ${btnWhatsapp("btn btn--outline-dark", "WhatsApp")}
      ${btnReview()}
    </div>
    <div class="contact__hours">
      <p class="contact__hours-title">${icon("clock")} Opening hours</p>
      ${hoursList()}
      ${openStatus()}
    </div>
  </div>`;
}

function mapEmbed(title = `Map showing ${business.name}, ${business.address.locality}, ${business.address.area}, Jaipur`) {
  return `<div class="contact__map">
    <iframe title="${esc(title)}" src="${esc(mapEmbedUrl())}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
  </div>`;
}

function ctaBanner({ title = "Visit Avantika General Store", text } = {}) {
  const body =
    text ||
    `We're in ${business.address.locality}, ${business.address.area}, open seven days a week. Call or WhatsApp to check an item before you come.`;
  return `<section class="section" aria-labelledby="cta-title">
    <div class="container">
      <div class="cta-banner reveal-scale">
        <div class="cta-banner__content">
          <h2 id="cta-title" class="cta-banner__title">${esc(title)}</h2>
          <p class="cta-banner__text">${esc(body)}</p>
          <div class="cta-banner__actions">
            ${btnCall("btn btn--gold btn--lg", `Call ${business.phone.display}`)}
            ${btnWhatsapp("btn btn--outline btn--lg")}
            ${btnDirections("btn btn--outline btn--lg")}
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function breadcrumbs(items) {
  if (!items || items.length < 2) return "";
  const li = items
    .map((item, i) => {
      const last = i === items.length - 1;
      return last
        ? `<li aria-current="page">${esc(item.name)}</li>`
        : `<li><a href="${item.path}">${esc(item.name)}</a></li>`;
    })
    .join("");
  return `<nav class="breadcrumbs container" aria-label="Breadcrumb"><ol>${li}</ol></nav>`;
}

function pageHero({ eyebrow, title, lead, actions = true }) {
  return `<section class="page-hero" aria-labelledby="page-title">
    <div class="container">
      ${eyebrow ? `<p class="page-hero__eyebrow">${esc(eyebrow)}</p>` : ""}
      <h1 id="page-title" class="page-hero__title">${title}</h1>
      ${lead ? `<p class="page-hero__lead">${lead}</p>` : ""}
      ${
        actions
          ? `<div class="page-hero__actions">${btnCall("btn btn--primary")}${btnDirections("btn btn--secondary")}${btnWhatsapp("btn btn--outline-dark")}</div>`
          : ""
      }
    </div>
  </section>`;
}

function relatedLinks(heading, links) {
  const items = links
    .map(
      (l) =>
        `<li><a class="related-card" href="${l.href}"><span class="related-card__title">${esc(l.title)}</span><span class="related-card__text">${esc(l.text)}</span><span class="related-card__more">Read more ${icon("arrow-right")}</span></a></li>`
    )
    .join("");
  return `<section class="section section--alt" aria-labelledby="related-title">
    <div class="container">
      <h2 id="related-title" class="section__title text-center">${esc(heading)}</h2>
      <ul class="related-grid">${items}</ul>
    </div>
  </section>`;
}

function faqBlock(items, { headingTag = "h3" } = {}) {
  return `<div class="faq-list">${items
    .map(
      (q) =>
        `<div class="faq-item"><${headingTag} class="faq-item__q">${esc(q.q)}</${headingTag}><div class="faq-item__a">${q.a}</div></div>`
    )
    .join("")}</div>`;
}

function stockNote() {
  return `<p class="note">${icon("circle-info")} <span>Stock changes through the week and we don't list prices online. For a specific brand or pack size, <a href="${telUrl()}" data-track="phone_click">call us</a>${
    business.whatsapp ? ` or <a href="${esc(whatsappUrl("Namaste! Do you have this item in stock?"))}" target="_blank" rel="noopener" data-track="whatsapp_click">send a WhatsApp message</a>` : ""
  } before you come.</span></p>`;
}

module.exports = {
  esc,
  absUrl,
  icon,
  fullAddressLine,
  streetAddress,
  directionsUrl,
  mapEmbedUrl,
  telUrl,
  whatsappUrl,
  formatTime,
  hoursSummary,
  btnCall,
  btnWhatsapp,
  btnDirections,
  btnReview,
  hoursList,
  openStatus,
  napBlock,
  contactCard,
  mapEmbed,
  ctaBanner,
  breadcrumbs,
  pageHero,
  relatedLinks,
  faqBlock,
  stockNote,
};

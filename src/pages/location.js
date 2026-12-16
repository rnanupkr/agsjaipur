const b = require("../config/business");
const h = require("../lib/html");
const { faqs } = require("../content/faqs");
const { icon, esc } = h;

const pageFaqs = [faqs.location, faqs.directions, faqs.inDhawas];

const localities = [
  ["Ekta Nagar, Dhawas", "The residential colony where the store is located."],
  ["Girdharipura", "Adjoining locality on the Girdharipura Road side of Ekta Nagar."],
  ["Jagdamba Nagar", "Neighbouring colony; Jagdamba Nagar bus stand serves the Ekta Nagar area."],
  ["Heerapura", "Nearby area on Ajmer Road, known for the Heerapura Power House."],
  ["Vaishali Nagar", `Dhawas falls under the Vaishali Nagar post office, PIN ${b.address.postalCode}.`],
];

const body = `
    ${h.pageHero({
      eyebrow: "Location & directions",
      title: "How to Find Avantika General Store",
      lead: `<span class="answer">Avantika General Store is at ${esc(h.fullAddressLine())}. Ekta Nagar is a residential colony in Dhawas, on the Ajmer Road side of west Jaipur, near Girdharipura, Jagdamba Nagar and Heerapura. Tap Get Directions for the route in Google Maps.</span>`,
    })}

    <section class="section" aria-labelledby="map-title">
      <div class="container">
        <h2 id="map-title" class="section__title text-center">Map and address</h2>
        <div class="contact__grid">
          <div class="contact__info">${h.contactCard({ headingTag: "h3" })}</div>
          ${h.mapEmbed()}
        </div>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="getting-title">
      <div class="container container--narrow prose">
        <h2 id="getting-title">Getting here</h2>
        <ol class="steps">
          <li><strong>Open the route on your phone.</strong> Tap <a href="${esc(h.directionsUrl())}" target="_blank" rel="noopener" data-track="directions_click">Get Directions</a> — Google Maps will plan the way from wherever you are.</li>
          <li><strong>Head for Ekta Nagar in Dhawas.</strong> Coming from Ajmer Road, Dhawas is on the Heerapura side; well-known points in the area include ${esc(b.area.nearbyLandmarks.join(" and "))}.</li>
          <li><strong>Call when you reach the colony.</strong> If you're unsure of the lane, call <a href="${h.telUrl()}" data-track="phone_click">${esc(b.phone.display)}</a> and we'll guide you to the shop.</li>
        </ol>
        ${
          b.area.shopLandmark
            ? `<p class="note">${icon("location-dot")} <strong>Nearest landmark:</strong> ${esc(b.area.shopLandmark)}</p>`
            : ""
        }

        <h2 id="landmarks-title">Area landmarks</h2>
        <ul class="check-list">
          ${b.area.nearbyLandmarks.map((l) => `<li>${icon("location-dot")} <span>${esc(l)}</span></li>`).join("\n          ")}
          ${b.area.nearbyRoads.map((r) => `<li>${icon("route")} <span>${esc(r)}</span></li>`).join("\n          ")}
        </ul>

        <h2 id="localities-title">Neighbourhoods near the store</h2>
        <div class="table-wrap">
          <table>
            <caption>Localities around Ekta Nagar, Dhawas</caption>
            <thead><tr><th scope="col">Locality</th><th scope="col">How it relates to the store</th></tr></thead>
            <tbody>
              ${localities.map(([n, d]) => `<tr><th scope="row">${esc(n)}</th><td>${esc(d)}</td></tr>`).join("\n              ")}
            </tbody>
          </table>
        </div>

        <h2 id="loc-hours-title">Opening hours</h2>
        ${h.hoursList("hours-table")}
        ${h.openStatus()}
        <p>Before you set off, you can <a href="/contact/">call or WhatsApp</a> to check that what you need is in stock.</p>
      </div>
    </section>

    <section class="section" aria-labelledby="loc-faq-title">
      <div class="container container--narrow">
        <h2 id="loc-faq-title" class="section__title text-center">Location FAQs</h2>
        ${h.faqBlock(pageFaqs)}
      </div>
    </section>

    ${h.relatedLinks("While you're here", [
      { href: "/grocery-store-in-dhawas-jaipur/", title: "Grocery range", text: "What you can pick up on your visit." },
      { href: "/kirana-store-in-dhawas-jaipur/", title: "Neighbourhood kirana", text: "Quick local shopping in Ekta Nagar." },
      { href: "/about-avantika-general-store/", title: "About the store", text: "Who we are and how we work." },
    ])}`;

module.exports = {
  path: "/location/",
  title: "Location & Directions | Avantika General Store, Dhawas",
  description:
    "Find Avantika General Store in Ekta Nagar, Dhawas, Jaipur 302021 — Ajmer Road side, near Girdharipura and Heerapura. Map, directions and area landmarks.",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Location", path: "/location/" },
  ],
  updated: "2026-12-16",
  body,
};

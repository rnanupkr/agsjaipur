const b = require("../config/business");
const h = require("../lib/html");
const { hoursText } = require("../content/faqs");
const { icon, esc } = h;

const facts = [
  ["Business name", b.name],
  ["Short name", b.shortName],
  ["Type of business", "Neighbourhood grocery and general store"],
  ["Address", h.fullAddressLine()],
  [b.whatsapp ? "Phone / WhatsApp" : "Phone", b.phone.display],
  ["Opening hours", hoursText],
  ["Payment", b.paymentAccepted.join(", ")],
  ["Run by", b.ownersDisplay],
  b.foundingYear && ["Serving Dhawas since", String(b.foundingYear)],
  b.homeDelivery && ["Home delivery", b.homeDelivery.note],
  b.gstin && ["GSTIN", b.gstin],
  b.fssaiLicence && ["FSSAI registration", b.fssaiLicence],
].filter(Boolean);

const body = `
    ${h.pageHero({
      eyebrow: "About AGS Jaipur",
      title: "About Avantika General Store",
      lead: `<span class="answer">Avantika General Store (AGS Jaipur) is an owner-run neighbourhood grocery and general store in Ekta Nagar, Dhawas, Jaipur ${b.address.postalCode}. It is run by ${esc(b.ownersDisplay)} and stocks the everyday groceries and household products that local families need, seven days a week.</span>`,
      actions: false,
    })}

    <section class="section" aria-labelledby="who-title">
      <div class="container container--narrow prose">
        <h2 id="who-title">Who we are</h2>
        <p>Avantika General Store is a local shop for a local neighbourhood. We are not a chain or an app — we're the store in Ekta Nagar where you can pick up dal for dinner, a new toothbrush, a notebook for school and a packet of biscuits for guests, all at one counter.</p>
        <p>Our motto, printed on our board and logo, is <span lang="hi">“विश्वास आपका, सेवा हमारी”</span> — <em>your trust, our service</em>. It sums up how we want every visit to feel: you trust us to have what you need and to treat you fairly, and we work to earn that trust each day.</p>

        <h2 id="people-title">The people behind the counter</h2>
        <p>The store is run by <strong>${esc(b.ownersDisplay)}</strong>. Being owner-run means the people who decide what goes on the shelves are the same people you speak to at the counter. If you'd like us to stock something, or something wasn't right, you can tell the owners directly.</p>

        <h2 id="stock-title">What we stock</h2>
        <p>We keep eight everyday categories under one roof:</p>
        <ul class="check-list check-list--2col">
          ${b.categories.map((c) => `<li>${icon("check")} <span><a href="${c.page}">${esc(c.name)}</a></span></li>`).join("\n          ")}
        </ul>
        <p>For details, see our <a href="/grocery-store-in-dhawas-jaipur/">grocery range</a>, our <a href="/general-store-in-dhawas-jaipur/">general store range</a> and our <a href="/daily-needs-store-dhawas/">daily needs page</a>.</p>

        <h2 id="how-we-work-title">How we work</h2>
        <ul class="check-list">
          <li>${icon("check")} <span><strong>Open seven days.</strong> ${esc(hoursText)}.</span></li>
          <li>${icon("check")} <span><strong>Ask before you come.</strong> Call or WhatsApp <a href="${h.telUrl()}" data-track="phone_click">${esc(b.phone.display)}</a> to check whether an item is in stock.</span></li>
          <li>${icon("check")} <span><strong>No online price list.</strong> Prices change with supply, so we don't publish them here — ask at the counter or on the phone.</span></li>
          <li>${icon("check")} <span><strong>Simple payment.</strong> ${esc(b.paymentAccepted.join(" or "))}.</span></li>
          <li>${icon("check")} <span><strong>Feedback welcome.</strong> Tell us in person, on WhatsApp, or in an honest Google review.</span></li>
        </ul>

        <h2 id="where-title">Where we are</h2>
        <p>The store is in Ekta Nagar, a residential colony in Dhawas on the Ajmer Road side of west Jaipur, near Girdharipura, Jagdamba Nagar and Heerapura. <a href="/location/">See the map and directions</a>.</p>

        <h2 id="facts-title">Store details at a glance</h2>
        <div class="table-wrap">
          <table>
            <caption>Avantika General Store — business details</caption>
            <tbody>
              ${facts.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("\n              ")}
            </tbody>
          </table>
        </div>

        <h2 id="accuracy-title">Our promise about this website</h2>
        <p>We only publish information about the store that we have confirmed — our address, phone number, hours and the categories we stock. We don't publish made-up reviews, ratings or prices. Our <a href="/guides/">shopping guides</a> are general, practical advice from a grocery retailer's point of view; they are not professional nutrition or food-safety advice. If you spot anything on this website that's out of date, please <a href="/contact/">let us know</a>.</p>
      </div>
    </section>

    ${h.ctaBanner({ title: "Come and say namaste" })}

    ${h.relatedLinks("Learn more", [
      { href: "/location/", title: "Location & directions", text: "Map, landmarks and nearby colonies." },
      { href: "/contact/", title: "Contact", text: "Call, WhatsApp or send an enquiry." },
      { href: "/faq/", title: "FAQ", text: "Answers to common customer questions." },
    ])}`;

module.exports = {
  path: "/about-avantika-general-store/",
  title: "About Avantika General Store (AGS Jaipur), Dhawas",
  description:
    "Meet Avantika General Store, an owner-run neighbourhood store in Ekta Nagar, Dhawas, Jaipur run by Manish & Rozy. What we stock, how we work and where we are.",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "About", path: "/about-avantika-general-store/" },
  ],
  updated: "2026-12-16",
  schemaPageType: "AboutPage",
  body,
};

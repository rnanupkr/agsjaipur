const b = require("../config/business");
const h = require("../lib/html");
const { faqs } = require("../content/faqs");
const { icon, esc } = h;

const pageFaqs = [faqs.products, faqs.stockCheck, faqs.hours, faqs.payment];

const ranges = [
  {
    icon: "pump-soap",
    title: "Personal care & toiletries",
    text: "Bathing soap, shampoo, toothpaste and toothbrushes, hair oil, and the other toiletries a family goes through every month. Handy when someone's staying over and needs a spare toothbrush tonight.",
  },
  {
    icon: "spray-can-sparkles",
    title: "Cleaning & laundry",
    text: "Detergent, dishwash bars and liquids, floor and toilet cleaners. Stock up for the weekly safai, or grab a refill the moment the bottle runs dry.",
  },
  {
    icon: "baby",
    title: "Baby products",
    text: "Everyday baby-care items for young families. Running out at night is stressful — the store stays open until 10 PM from Monday to Saturday.",
  },
  {
    icon: "pencil",
    title: "Stationery & school basics",
    text: "Notebooks, pens, pencils, erasers and the other school basics. For the project that was due “tomorrow” and only mentioned tonight.",
  },
  {
    icon: "house",
    title: "Household essentials",
    text: "The small things every home needs and nobody remembers until they've run out. Ask at the counter if you don't see what you need.",
  },
];

const body = `
    ${h.pageHero({
      eyebrow: "Avantika General Store · Ekta Nagar, Dhawas",
      title: "General Store in Dhawas, Jaipur",
      lead: `<span class="answer">Avantika General Store is a general store in Ekta Nagar, Dhawas, Jaipur ${b.address.postalCode}, for the non-food things a household needs — personal care and toiletries, cleaning products, baby products, stationery and household essentials — alongside a full grocery range. It is owner-run by ${esc(b.ownersDisplay)} and open seven days a week.</span>`,
    })}

    <section class="section" aria-labelledby="meaning-title">
      <div class="container container--narrow prose">
        <h2 id="meaning-title">What “general store” means at AGS</h2>
        <p>In most Jaipur colonies, the “general store” is the shop that carries a little of everything a home uses — not just food. It's where you go for soap and toothpaste, a bottle of floor cleaner, a notebook for school, or something for the baby, often in the same trip as your groceries.</p>
        <p>That's exactly how Avantika General Store is set up. The name on the board says <em>general store</em> for a reason: one counter in Ekta Nagar for the kitchen <strong>and</strong> the rest of the house.</p>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="ranges-title">
      <div class="container">
        <header class="section__header">
          <h2 id="ranges-title" class="section__title">Non-food ranges we stock</h2>
          <div class="divider"></div>
        </header>
        <ul class="info-grid">
          ${ranges
            .map(
              (r) => `<li class="info-card glass-card">
            <span class="category-card__icon">${icon(r.icon)}</span>
            <h3 class="info-card__title">${esc(r.title)}</h3>
            <p>${esc(r.text)}</p>
          </li>`
            )
            .join("\n          ")}
        </ul>
        <div class="container--narrow">${h.stockNote()}</div>
      </div>
    </section>

    <section class="section" aria-labelledby="moments-title">
      <div class="container container--narrow prose">
        <h2 id="moments-title">Handy for these moments</h2>
        <ul class="check-list">
          <li>${icon("check")} <span><strong>Monthly home restock</strong> — toiletries and cleaning supplies in one stop, along with your groceries.</span></li>
          <li>${icon("check")} <span><strong>School nights</strong> — a fresh notebook, a pen that works, chart-project basics.</span></li>
          <li>${icon("check")} <span><strong>Guests staying over</strong> — soap, toothpaste and a spare toothbrush.</span></li>
          <li>${icon("check")} <span><strong>Late-evening baby needs</strong> — open till 10 PM Monday to Saturday, 9 PM on Sunday.</span></li>
          <li>${icon("check")} <span><strong>Festival cleaning</strong> — Diwali safai supplies without a trip to the market.</span></li>
        </ul>

        <h2 id="one-stop-title">Grocery and general store under one roof</h2>
        <p>Because AGS is also a full <a href="/grocery-store-in-dhawas-jaipur/">grocery store</a>, you can pick up atta, dal and oil in the same visit as your detergent and shampoo. For the everyday basics you buy almost daily — milk, bread and tea — see our <a href="/daily-needs-store-dhawas/">daily needs page</a>.</p>

        <h2 id="general-find-title">Where is the general store?</h2>
        <p>${esc(h.fullAddressLine())}. Call <a href="${h.telUrl()}" data-track="phone_click">${esc(b.phone.display)}</a> or tap Get Directions above. The <a href="/location/">location page</a> lists nearby landmarks.</p>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="general-faq-title">
      <div class="container container--narrow">
        <h2 id="general-faq-title" class="section__title text-center">General store FAQs</h2>
        ${h.faqBlock(pageFaqs)}
      </div>
    </section>

    ${h.ctaBanner({ title: "Need something for the house?" })}

    ${h.relatedLinks("Keep exploring", [
      { href: "/grocery-store-in-dhawas-jaipur/", title: "Grocery staples", text: "Atta, dal, rice, oil, masale and snacks." },
      { href: "/kirana-store-in-dhawas-jaipur/", title: "Kirana-style shopping", text: "Quick local top-ups with friendly help." },
      { href: "/guides/monthly-grocery-checklist/", title: "Monthly checklist", text: "Never forget the toothpaste again." },
    ])}`;

module.exports = {
  path: "/general-store-in-dhawas-jaipur/",
  title: "General Store in Dhawas, Jaipur | Avantika General Store",
  description:
    "Avantika General Store, Ekta Nagar, Dhawas: personal care, cleaning products, baby care, stationery and household basics alongside groceries. Open daily.",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "General Store in Dhawas", path: "/general-store-in-dhawas-jaipur/" },
  ],
  updated: "2026-12-16",
  body,
};

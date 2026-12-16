const h = require("../lib/html");
const { faqs } = require("../content/faqs");

const groups = [
  { id: "about", title: "About the store", items: [faqs.ags, faqs.owners, faqs.inDhawas, faqs.location] },
  { id: "visiting", title: "Visiting and contacting us", items: [faqs.hours, faqs.contact, faqs.directions, faqs.payment] },
  { id: "products", title: "Products and services", items: [faqs.products, faqs.dailyEssentials, faqs.stockCheck, faqs.delivery] },
];

const allFaqs = groups.flatMap((g) => g.items);

const body = `
    ${h.pageHero({
      eyebrow: "Help",
      title: "Frequently Asked Questions",
      lead: "Quick answers about Avantika General Store in Ekta Nagar, Dhawas — where we are, when we're open, what we stock and how to reach us.",
      actions: false,
    })}

    <section class="section" aria-label="Questions and answers">
      <div class="container container--narrow">
        <nav class="toc" aria-label="FAQ sections">
          <ul>${groups.map((g) => `<li><a href="#${g.id}">${g.title}</a></li>`).join("")}</ul>
        </nav>
        ${groups
          .map(
            (g) => `<section class="faq-group" aria-labelledby="${g.id}">
          <h2 id="${g.id}" class="faq-group__title">${g.title}</h2>
          ${h.faqBlock(g.items)}
        </section>`
          )
          .join("\n        ")}
        <p class="note">Didn't find your answer? <a href="/contact/">Contact the store</a> — we're happy to help.</p>
      </div>
    </section>

    ${h.ctaBanner({ title: "Still have a question?" })}`;

module.exports = {
  path: "/faq/",
  title: "FAQ | Avantika General Store, Dhawas, Jaipur",
  description:
    "Answers about Avantika General Store in Dhawas, Jaipur: location, opening hours, products, payment, delivery, and how to contact or find the store.",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "FAQ", path: "/faq/" },
  ],
  updated: "2026-12-16",
  schemaPageType: "FAQPage",
  faqs: allFaqs,
  body,
};

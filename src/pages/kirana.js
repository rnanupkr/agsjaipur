const b = require("../config/business");
const h = require("../lib/html");
const { faqs } = require("../content/faqs");
const { icon, esc } = h;

const pageFaqs = [faqs.inDhawas, faqs.ags, faqs.owners, faqs.stockCheck, faqs.payment];

const body = `
    ${h.pageHero({
      eyebrow: "Avantika General Store · Ekta Nagar, Dhawas",
      title: "Kirana Store in Dhawas, Jaipur",
      lead: `<span class="answer">Avantika General Store is a neighbourhood kirana store in Ekta Nagar, Dhawas, Jaipur ${b.address.postalCode}. Like a traditional kirana dukaan it is close to home, owner-run by ${esc(b.ownersDisplay)}, and built for quick everyday shopping — grocery staples, dairy, snacks and household basics — with Cash and UPI accepted, seven days a week.</span>`,
    })}

    <section class="section" aria-labelledby="why-kirana-title">
      <div class="container container--narrow prose">
        <h2 id="why-kirana-title">Why the neighbourhood kirana still matters</h2>
        <p>Every Indian colony has one: the <span lang="hi">किराना</span> shop you can walk to in chappals, where you can buy just what you need today rather than a family-size pack, and where the person at the counter will fetch the item from the top shelf for you.</p>
        <p>Supermarkets and apps have their place, but for most daily shopping, a kirana store is simply quicker. There is no parking to find, no long billing queue, and no minimum order. You ask, you pay, you're home.</p>
        <p>Avantika General Store brings that same kirana convenience to Ekta Nagar, with a wider general-store range — so the same short walk covers <a href="/grocery-store-in-dhawas-jaipur/">groceries</a> <em>and</em> <a href="/general-store-in-dhawas-jaipur/">household items</a>.</p>

        <h2 id="how-title">How shopping at AGS works</h2>
        <ol class="steps">
          <li><strong>Walk in, call or WhatsApp.</strong> Visit during opening hours, or message <a href="${h.telUrl()}" data-track="phone_click">${esc(b.phone.display)}</a> first.</li>
          <li><strong>Tell us what you need.</strong> Mention the brand and pack size if it matters — we'll tell you what's on the shelf.</li>
          <li><strong>Pay the way you like.</strong> ${esc(b.paymentAccepted.join(" or "))}.</li>
          <li><strong>Can't find something?</strong> Ask at the counter. Feedback on what you'd like us to stock is always welcome.</li>
        </ol>

        <h2 id="compare-title">Kirana store or supermarket: which suits your errand?</h2>
        <p>Both are useful. This simple comparison may help you decide where to go for a particular trip.</p>
        <div class="table-wrap">
          <table>
            <caption>Neighbourhood kirana store compared with a large supermarket</caption>
            <thead><tr><th scope="col">What you need</th><th scope="col">Neighbourhood kirana (like AGS)</th><th scope="col">Large supermarket</th></tr></thead>
            <tbody>
              <tr><th scope="row">A few items, quickly</th><td>Best fit — walk over, in and out</td><td>Travel and billing queues add time</td></tr>
              <tr><th scope="row">Help finding an item</th><td>Ask the owner at the counter</td><td>Self-service aisles</td></tr>
              <tr><th scope="row">Checking stock in advance</th><td>Call or WhatsApp the shop</td><td>Usually via an app or website</td></tr>
              <tr><th scope="row">A very large monthly shop</th><td>Possible — ask about what you need</td><td>Wider brand and pack choice</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="near-title">Kirana store near Girdharipura, Jagdamba Nagar and Heerapura</h2>
        <p>Ekta Nagar sits within Dhawas, beside Girdharipura and close to Jagdamba Nagar and Heerapura on the Ajmer Road side of Jaipur. If you live in any of these nearby colonies, AGS is a short trip away. The <a href="/location/">location page</a> has the map and landmarks.</p>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="kirana-faq-title">
      <div class="container container--narrow">
        <h2 id="kirana-faq-title" class="section__title text-center">Kirana store FAQs</h2>
        ${h.faqBlock(pageFaqs)}
      </div>
    </section>

    ${h.ctaBanner({ title: "Your kirana store in Ekta Nagar" })}

    ${h.relatedLinks("Related pages", [
      { href: "/about-avantika-general-store/", title: "About AGS Jaipur", text: "Who runs the store and how we work." },
      { href: "/daily-needs-store-dhawas/", title: "Daily needs", text: "Open from 7 AM for milk, bread and more." },
      { href: "/faq/", title: "All FAQs", text: "Hours, payment, delivery and more." },
    ])}`;

module.exports = {
  path: "/kirana-store-in-dhawas-jaipur/",
  title: "Kirana Store in Dhawas, Jaipur | Avantika General Store",
  description:
    "Neighbourhood kirana store in Ekta Nagar, Dhawas, Jaipur 302021. Quick top-ups, owner-run, Cash & UPI, open 7 days. Call or WhatsApp Avantika General Store.",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Kirana Store in Dhawas", path: "/kirana-store-in-dhawas-jaipur/" },
  ],
  updated: "2026-12-16",
  body,
};

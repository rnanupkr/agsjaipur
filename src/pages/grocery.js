const b = require("../config/business");
const h = require("../lib/html");
const { faqs } = require("../content/faqs");
const { icon, esc } = h;

const pageFaqs = [faqs.products, faqs.dailyEssentials, faqs.stockCheck, faqs.payment, faqs.delivery];

const body = `
    ${h.pageHero({
      eyebrow: "Avantika General Store · Ekta Nagar, Dhawas",
      title: "Grocery Store in Dhawas, Jaipur",
      lead: `<span class="answer">Avantika General Store is a neighbourhood grocery store in Ekta Nagar, Dhawas, Jaipur ${b.address.postalCode}. It stocks everyday kitchen staples — atta, rice, dal, cooking oil, sugar, salt and masale — along with dairy and bread, snacks and beverages. It is open every day: 7 AM to 10 PM Monday to Saturday, and 8 AM to 9 PM on Sunday.</span>`,
    })}

    <section class="section" aria-labelledby="staples-title">
      <div class="container container--narrow prose">
        <h2 id="staples-title">Your kitchen staples, close to home</h2>
        <p>Most grocery shopping isn't a big monthly trip. It's the packet of dal you forgot, the oil that ran out mid-tadka, or the sugar you need before guests arrive. That's what a neighbourhood grocery store is for — and it's why Avantika General Store sits right inside Ekta Nagar rather than on a busy main road.</p>
        <p>Whether you live in Ekta Nagar or the surrounding colonies of Dhawas, you can walk over, pick up what the kitchen needs and be back before the pressure cooker whistles. ${esc(b.ownersDisplay)} run the store themselves, so if you can't spot something on the shelf, just ask.</p>

        <h2 id="what-title">What groceries can you buy at AGS?</h2>
        <p>The grocery section covers the staples most Jaipur kitchens use every week. The table below shows the kind of items in each part of the range.</p>
        <div class="table-wrap">
          <table>
            <caption>Grocery range at Avantika General Store</caption>
            <thead><tr><th scope="col">Section</th><th scope="col">Typical items</th><th scope="col">Useful for</th></tr></thead>
            <tbody>
              <tr><th scope="row">Atta &amp; flours</th><td>Wheat atta and other everyday flours</td><td>Daily rotis, parathas, puris</td></tr>
              <tr><th scope="row">Rice &amp; dal</th><td>Everyday rice and common pulses</td><td>Dal-chawal, khichdi, weekday meals</td></tr>
              <tr><th scope="row">Oil &amp; cooking basics</th><td>Cooking oil, sugar, salt</td><td>Every meal you cook</td></tr>
              <tr><th scope="row">Masale</th><td>Common whole and ground spices</td><td>Tadka, sabzi, curries</td></tr>
              <tr><th scope="row">Tea &amp; beverages</th><td>Tea, coffee, packaged drinks</td><td>Morning chai, guests</td></tr>
              <tr><th scope="row">Dairy &amp; bread</th><td>Everyday dairy and bread</td><td>Breakfast and tiffin</td></tr>
              <tr><th scope="row">Snacks</th><td>Biscuits, namkeen, chips</td><td>Tea-time, school tiffin, guests</td></tr>
            </tbody>
          </table>
        </div>
        ${h.stockNote()}

        <h2 id="when-title">When neighbours shop with us</h2>
        <ul class="check-list">
          <li>${icon("check")} <span><strong>Mid-cooking emergencies</strong> — the atta tin is empty and the dough isn't made yet.</span></li>
          <li>${icon("check")} <span><strong>Weekly top-ups</strong> — dal, oil and sugar between bigger monthly shops.</span></li>
          <li>${icon("check")} <span><strong>Unexpected guests</strong> — tea, biscuits and namkeen in five minutes.</span></li>
          <li>${icon("check")} <span><strong>Early breakfast</strong> — the store opens at 7 AM, Monday to Saturday.</span></li>
          <li>${icon("check")} <span><strong>Festival cooking</strong> — extra staples when the whole family is home.</span></li>
        </ul>

        <h2 id="tips-title">Tips for a smoother grocery run</h2>
        <ol class="steps">
          <li><strong>Write a list first.</strong> Our <a href="/guides/monthly-grocery-checklist/">monthly grocery checklist</a> covers every category so nothing gets missed.</li>
          <li><strong>Check the pack date.</strong> Look for the use-by or best-before date — here's <a href="/guides/how-to-read-expiry-dates/">how to read Indian food labels</a>.</li>
          <li><strong>Call ahead for a specific brand.</strong> A quick call to <a href="${h.telUrl()}" data-track="phone_click">${esc(b.phone.display)}</a> saves a wasted trip.</li>
          <li><strong>Bring a cloth bag.</strong> It's easier to carry and kinder to the colony.</li>
          <li><strong>Store staples properly at home.</strong> Our guide to <a href="/guides/how-to-store-rice-atta-dal/">storing rice, atta and dal</a> helps them last.</li>
        </ol>

        <h2 id="find-title">How to find the grocery store in Ekta Nagar</h2>
        <p>The store is at ${esc(h.fullAddressLine())} — in the Ajmer Road area of west Jaipur, near Heerapura and Girdharipura. Tap <strong>Get Directions</strong> for the route on Google Maps, or see the <a href="/location/">location page</a> for nearby landmarks.</p>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="grocery-faq-title">
      <div class="container container--narrow">
        <h2 id="grocery-faq-title" class="section__title text-center">Grocery store FAQs</h2>
        ${h.faqBlock(pageFaqs)}
      </div>
    </section>

    <section class="section" aria-labelledby="grocery-contact-title">
      <div class="container">
        <h2 id="grocery-contact-title" class="section__title text-center">Visit or call the store</h2>
        <div class="contact__grid">
          <div class="contact__info">${h.contactCard({ headingTag: "h3" })}</div>
          ${h.mapEmbed()}
        </div>
      </div>
    </section>

    ${h.relatedLinks("More from Avantika General Store", [
      { href: "/general-store-in-dhawas-jaipur/", title: "General store range", text: "Personal care, cleaning, baby products and stationery." },
      { href: "/daily-needs-store-dhawas/", title: "Daily needs", text: "Milk, bread and the everyday basics, morning to night." },
      { href: "/kirana-store-in-dhawas-jaipur/", title: "Neighbourhood kirana", text: "How quick, local shopping at AGS works." },
    ])}`;

module.exports = {
  path: "/grocery-store-in-dhawas-jaipur/",
  title: "Grocery Store in Dhawas, Jaipur | Avantika General Store",
  description:
    "Grocery store in Ekta Nagar, Dhawas, Jaipur 302021: atta, dal, rice, oil, masale, dairy, bread and snacks at Avantika General Store. Open 7 days a week.",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Grocery Store in Dhawas", path: "/grocery-store-in-dhawas-jaipur/" },
  ],
  updated: "2026-12-16",
  body,
};

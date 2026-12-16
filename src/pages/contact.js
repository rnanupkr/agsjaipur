const b = require("../config/business");
const h = require("../lib/html");
const { faqs } = require("../content/faqs");
const { icon, esc } = h;

const pageFaqs = [faqs.contact, faqs.stockCheck, faqs.delivery, faqs.hours];

const enquiryForm = b.whatsapp
  ? `<form class="enquiry-form glass-card" action="https://wa.me/${b.whatsapp.number}" method="get" target="_blank" data-enquiry-form>
          <h2 id="enquiry-title" class="contact__card-title">${icon("message")} Send a quick enquiry</h2>
          <p class="enquiry-form__intro">Fill this in and we'll open WhatsApp with your message ready to send to the store.</p>
          <div class="form-field">
            <label for="enq-name">Your name</label>
            <input id="enq-name" name="name" type="text" autocomplete="name" required maxlength="60">
          </div>
          <div class="form-field">
            <label for="enq-topic">What is it about?</label>
            <select id="enq-topic" name="topic">
              <option>Checking if an item is in stock</option>
              <option>General question</option>
              <option>Feedback</option>
            </select>
          </div>
          <div class="form-field">
            <label for="enq-message">Your message</label>
            <textarea id="enq-message" name="text" rows="4" required maxlength="600" placeholder="For example: Do you have a 5 kg pack of atta today?"></textarea>
          </div>
          <button type="submit" class="btn btn--primary">${icon("whatsapp")} Continue on WhatsApp</button>
          <p class="form-note">Your message goes through WhatsApp. This website does not store what you type. See our <a href="/privacy-policy/">privacy policy</a>.</p>
        </form>`
  : "";

const body = `
    ${h.pageHero({
      eyebrow: "Contact AGS Jaipur",
      title: "Contact Avantika General Store",
      lead: `<span class="answer">Call or WhatsApp Avantika General Store on <a href="${h.telUrl()}" data-track="phone_click">${esc(b.phone.display)}</a>, or visit the store at ${esc(h.fullAddressLine())}. The store is open seven days a week.</span>`,
    })}

    <section class="section" aria-labelledby="contact-details-title">
      <div class="container">
        <h2 id="contact-details-title" class="sr-only">Contact details and map</h2>
        <div class="contact__grid">
          <div class="contact__info">${h.contactCard({ headingTag: "h3" })}${
            b.upiQrImage
              ? `<figure class="upi-qr glass-card"><img src="${esc(b.upiQrImage)}" alt="UPI QR code for paying ${esc(b.name)}" width="240" height="240" loading="lazy" decoding="async"><figcaption>Scan to pay ${esc(b.name)} by UPI at the counter.</figcaption></figure>`
              : ""
          }</div>
          ${h.mapEmbed()}
        </div>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="enquiry-title">
      <div class="container contact__grid">
        ${enquiryForm}
        <div class="prose">
          <h2 id="tips-title">Getting a quick answer</h2>
          <ul class="check-list">
            <li>${icon("check")} <span><strong>For stock checks</strong>, mention the item, brand and pack size.</span></li>
            <li>${icon("check")} <span><strong>For directions</strong>, tell us which side of Dhawas you're coming from.</span></li>
            <li>${icon("check")} <span><strong>During busy hours</strong> (mornings and evenings) we may take a few minutes to reply — calling is fastest.</span></li>
          </ul>
          <h2 id="other-title">Other ways to reach us</h2>
          <p>Prefer to see us in person? Find the route on the <a href="/location/">location page</a>. Have a general question? It may already be answered in our <a href="/faq/">FAQ</a>.</p>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="contact-faq-title">
      <div class="container container--narrow">
        <h2 id="contact-faq-title" class="section__title text-center">Contact FAQs</h2>
        ${h.faqBlock(pageFaqs)}
      </div>
    </section>`;

module.exports = {
  path: "/contact/",
  title: "Contact Avantika General Store | Call, WhatsApp, Visit",
  description:
    "Contact Avantika General Store, Ekta Nagar, Dhawas, Jaipur 302021. Call or WhatsApp +91 79924 64636, get directions on Google Maps, or send an enquiry.",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact/" },
  ],
  updated: "2026-12-16",
  schemaPageType: "ContactPage",
  body,
};

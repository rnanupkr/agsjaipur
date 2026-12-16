const b = require("../config/business");
const site = require("../config/site");
const h = require("../lib/html");
const { esc } = h;

const ga = Boolean(site.analytics.ga4MeasurementId);

const body = `
    ${h.pageHero({
      eyebrow: "Legal",
      title: "Privacy Policy",
      lead: `How ${esc(b.name)} handles information when you use agsjaipur.in.`,
      actions: false,
    })}

    <section class="section">
      <div class="container container--narrow prose">
        <p class="meta-line">Last updated: <time datetime="2026-12-16">16 December 2026</time></p>

        <h2>Summary</h2>
        <p>This is a simple information website for a neighbourhood store. It has no customer accounts, no online payments and no newsletter. ${
          ga
            ? "We use Google Analytics to count visits and clicks so we can improve the site."
            : "The website itself does not set tracking or advertising cookies."
        }</p>

        <h2>Information you choose to send us</h2>
        <p>If you call us, or use a WhatsApp button or the enquiry form, your message travels through your phone network or WhatsApp (operated by Meta). The enquiry form only prepares a WhatsApp message on your device — this website does not store what you type. We use the messages we receive only to answer you.</p>

        <h2>Third-party services on this website</h2>
        <ul>
          <li><strong>Google Fonts</strong> — loads the website's fonts; your browser connects to Google's servers.</li>
          <li><strong>Google Maps</strong> — the embedded map and Get Directions links are provided by Google.</li>
          <li><strong>Unsplash</strong> — some illustrative photos are loaded from Unsplash's image servers.</li>
          ${
            ga
              ? "<li><strong>Google Analytics 4</strong> — counts page views and clicks on the call, WhatsApp and directions buttons. It uses cookies and collects data such as approximate location and device type. IP addresses are not stored by Google Analytics 4.</li>"
              : ""
          }
        </ul>
        <p>Each service has its own privacy policy, available on its website.</p>

        <h2>Hosting and server logs</h2>
        <p>Like any website, our hosting provider may keep short-term technical logs (such as IP address and pages requested) for security and reliability.</p>

        <h2>Your choices</h2>
        <p>You can block cookies in your browser settings${ga ? " or use Google's Analytics opt-out browser add-on" : ""}. To ask about any message you've sent us, or to have it deleted from our phone, contact us using the details below.</p>

        <h2>Contact</h2>
        <p>${esc(b.name)}, ${esc(h.fullAddressLine())}. Phone: <a href="${h.telUrl()}">${esc(b.phone.display)}</a>.</p>
      </div>
    </section>`;

module.exports = {
  path: "/privacy-policy/",
  title: "Privacy Policy | Avantika General Store, Jaipur",
  description:
    "How Avantika General Store's website handles information: no accounts or online payments, WhatsApp enquiries, Google Maps and other third-party services.",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy/" },
  ],
  updated: "2026-12-16",
  aboutStore: false,
  body,
};

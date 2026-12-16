const b = require("../config/business");
const h = require("../lib/html");
const { faqs } = require("../content/faqs");
const { icon, esc } = h;

const pageFaqs = [faqs.dailyEssentials, faqs.hours, faqs.delivery, faqs.stockCheck];
const weekday = b.openingHours[0];
const sunday = b.openingHours[1];

const body = `
    ${h.pageHero({
      eyebrow: "Avantika General Store · Ekta Nagar, Dhawas",
      title: "Daily Needs Store in Dhawas",
      lead: `<span class="answer">For everyday needs in Dhawas, Avantika General Store in Ekta Nagar opens at ${h.formatTime(weekday.opens)} from Monday to Saturday and ${h.formatTime(sunday.opens)} on Sunday, and stays open until ${h.formatTime(weekday.closes)} (${h.formatTime(sunday.closes)} on Sunday). Pick up dairy and bread, snacks, toiletries, cleaning supplies and household basics on the way to work or after dinner.</span>`,
    })}

    <section class="section" aria-labelledby="day-title">
      <div class="container container--narrow prose">
        <h2 id="day-title">A day of daily needs</h2>
        <p>Some things you buy once a month. Others — milk, bread, a packet of biscuits — you buy almost every day. A daily needs store is only useful if it's open when you need it, so here's how the store fits into a typical day.</p>
        <div class="table-wrap">
          <table>
            <caption>When neighbours typically drop in</caption>
            <thead><tr><th scope="col">Time of day</th><th scope="col">Typical needs</th></tr></thead>
            <tbody>
              <tr><th scope="row">Morning (from ${h.formatTime(weekday.opens)})</th><td>Dairy, bread, tea and sugar for breakfast; tiffin snacks</td></tr>
              <tr><th scope="row">Afternoon</th><td>Lunch top-ups, school stationery, cleaning supplies</td></tr>
              <tr><th scope="row">Evening (until ${h.formatTime(weekday.closes)})</th><td>Dinner staples, snacks for guests, tomorrow's breakfast</td></tr>
              <tr><th scope="row">Sunday (${h.formatTime(sunday.opens)}–${h.formatTime(sunday.closes)})</th><td>Weekend cooking, the weekly household restock</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="checklist-title">Daily essentials checklist</h2>
        <p>Keep this short list in mind before you head out — these are the items homes run out of most often.</p>
        <ul class="check-list">
          <li>${icon("check")} <span>Dairy and bread</span></li>
          <li>${icon("check")} <span>Tea, coffee and sugar</span></li>
          <li>${icon("check")} <span>Cooking basics — oil, salt, masale</span></li>
          <li>${icon("check")} <span>Biscuits and namkeen</span></li>
          <li>${icon("check")} <span>Toothpaste and bathing soap</span></li>
          <li>${icon("check")} <span>Detergent and dishwash</span></li>
          <li>${icon("check")} <span>Small household items</span></li>
        </ul>
        <p>Planning further ahead? Use the full <a href="/guides/monthly-grocery-checklist/">monthly grocery checklist</a>.</p>
        ${h.stockNote()}

        <h2 id="open-title">Open early, open late, open on Sundays</h2>
        <p>Daily needs don't take a day off, and neither does the store.</p>
        ${h.hoursList("hours-table")}
        ${h.openStatus()}
        <p>Timings can change on festivals — if you are planning a late visit, a quick call to <a href="${h.telUrl()}" data-track="phone_click">${esc(b.phone.display)}</a> confirms we're open.</p>

        <h2 id="daily-where-title">Where to find us</h2>
        <p>${esc(h.fullAddressLine())}. See the <a href="/location/">location page</a> for the map and nearby landmarks, or browse the <a href="/grocery-store-in-dhawas-jaipur/">grocery</a> and <a href="/general-store-in-dhawas-jaipur/">general store</a> ranges.</p>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="daily-faq-title">
      <div class="container container--narrow">
        <h2 id="daily-faq-title" class="section__title text-center">Daily needs FAQs</h2>
        ${h.faqBlock(pageFaqs)}
      </div>
    </section>

    ${h.ctaBanner({ title: "Ran out of something?" })}

    ${h.relatedLinks("Related pages", [
      { href: "/grocery-store-in-dhawas-jaipur/", title: "Grocery store", text: "Kitchen staples for the week." },
      { href: "/guides/how-to-store-rice-atta-dal/", title: "Storage guide", text: "Make staples last longer at home." },
      { href: "/contact/", title: "Contact the store", text: "Call, WhatsApp or send an enquiry." },
    ])}`;

module.exports = {
  path: "/daily-needs-store-dhawas/",
  title: "Daily Needs Store in Dhawas, Jaipur | AGS Jaipur",
  description:
    "Dairy, bread, snacks, toiletries and household basics in Ekta Nagar, Dhawas. Avantika General Store opens 7 AM Mon–Sat and 8 AM Sunday. Call or WhatsApp.",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Daily Needs Store", path: "/daily-needs-store-dhawas/" },
  ],
  updated: "2026-12-16",
  body,
};

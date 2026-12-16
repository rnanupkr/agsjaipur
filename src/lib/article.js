/** Shared wrapper for editorial guides: byline, dates, disclaimer and store CTA. */

const b = require("../config/business");
const h = require("./html");
const guides = require("../content/guides");
const { esc, icon } = h;

function formatDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function articleBody(page, { intro, content, related = [] }) {
  const others = guides.filter((g) => g.path !== page.path);
  return `
    <article class="article">
      <header class="page-hero page-hero--article">
        <div class="container container--narrow">
          <p class="page-hero__eyebrow">Shopping guide</p>
          <h1 id="page-title" class="page-hero__title">${esc(page.h1Text)}</h1>
          <p class="meta-line">By the ${esc(b.name)} team · Published <time datetime="${page.published}">${formatDate(page.published)}</time> · Updated <time datetime="${page.updated}">${formatDate(page.updated)}</time></p>
        </div>
      </header>

      <div class="section">
        <div class="container container--narrow prose">
          ${intro}
          ${content}

          <aside class="note note--article" aria-label="About this guide">
            ${icon("circle-info")}
            <p>This guide is general, practical shopping information from a neighbourhood grocery store. It is not professional nutrition, medical or food-safety advice. Always follow the instructions printed on the pack.</p>
          </aside>

          <aside class="store-cta glass-card" aria-label="Shop at Avantika General Store">
            <p class="store-cta__title">Shopping in Dhawas, Jaipur?</p>
            <p>${esc(b.name)} in ${esc(b.address.locality)}, ${esc(b.address.area)} stocks the <a href="/grocery-store-in-dhawas-jaipur/">grocery staples</a> and <a href="/general-store-in-dhawas-jaipur/">household essentials</a> in this guide. Open seven days a week.</p>
            <div class="cta-row">${h.btnCall("btn btn--primary")}${h.btnWhatsapp("btn btn--outline-dark", "WhatsApp")}${h.btnDirections("btn btn--secondary", "Directions")}</div>
          </aside>
        </div>
      </div>
    </article>

    ${h.relatedLinks("More shopping guides", [
      ...others.map((g) => ({ href: g.path, title: g.title, text: g.summary })),
      ...related,
    ])}`;
}

module.exports = { articleBody, formatDate };

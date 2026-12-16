const b = require("../config/business");
const h = require("../lib/html");
const guides = require("../content/guides");
const { esc, icon } = h;

const body = `
    ${h.pageHero({
      eyebrow: "From your neighbourhood store",
      title: "Grocery Shopping Guides",
      lead: `Practical, no-nonsense shopping and storage tips from ${esc(b.name)} in Ekta Nagar, Dhawas — written for everyday Indian kitchens.`,
      actions: false,
    })}

    <section class="section" aria-labelledby="guides-list-title">
      <div class="container">
        <h2 id="guides-list-title" class="sr-only">All guides</h2>
        <ul class="related-grid">
          ${guides
            .map(
              (g) =>
                `<li><a class="related-card" href="${g.path}"><span class="related-card__title">${esc(g.title)}</span><span class="related-card__text">${esc(g.summary)}</span><span class="related-card__more">Read the guide ${icon("arrow-right")}</span></a></li>`
            )
            .join("\n          ")}
        </ul>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="editorial-title">
      <div class="container container--narrow prose">
        <h2 id="editorial-title">How we write these guides</h2>
        <p>Our guides share general, practical knowledge from running a grocery and general store — how to plan a monthly shop, store staples and read a food label. Each guide shows when it was published and last updated, and we revise guides when information changes.</p>
        <p>They are not professional nutrition, medical or food-safety advice, and we don't use invented statistics. Where official rules apply, such as food labelling, we point you to the official source.</p>
        <p>Looking for the store itself? Visit our <a href="/grocery-store-in-dhawas-jaipur/">grocery store page</a> or <a href="/location/">find us in Ekta Nagar</a>.</p>
      </div>
    </section>`;

module.exports = {
  path: "/guides/",
  title: "Grocery Shopping Guides | Avantika General Store Jaipur",
  description:
    "Practical grocery guides from Avantika General Store, Dhawas: monthly shopping checklist, storing rice, atta and dal, and reading expiry dates on food labels.",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides/" },
  ],
  updated: "2026-12-16",
  schemaPageType: "CollectionPage",
  body,
};

const b = require("../config/business");
const h = require("../lib/html");
const { faqs } = require("../content/faqs");
const { icon, esc } = h;

const UNSPLASH_HERO = "https://images.unsplash.com/photo-1604719312566-8912e9227c6a";
const UNSPLASH_ABOUT = "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d";
const unsplash = (base, w, q = 70) => `${base}?w=${w}&q=${q}&auto=format&fit=crop`;
const srcset = (base, widths) => widths.map((w) => `${unsplash(base, w)} ${w}w`).join(", ");

const heroSrcset = srcset(UNSPLASH_HERO, [640, 960, 1280, 1920]);

const homeFaqs = [faqs.location, faqs.products, faqs.hours, faqs.contact, faqs.delivery];

const gallery = [
  { file: "gallery-grocery", w: 900, h: 600, alt: "Grocery staples and packaged foods on a shelf", caption: "Grocery" },
  { file: "gallery-shelves", w: 900, h: 675, alt: "Aisle of packaged groceries and breakfast foods", caption: "Packaged foods" },
  { file: "gallery-dairy", w: 900, h: 600, alt: "Bread and dairy products", caption: "Dairy & bread" },
  { file: "gallery-personal-care", w: 900, h: 589, alt: "Personal care and toiletry products", caption: "Personal care" },
  { file: "gallery-snacks", w: 900, h: 900, alt: "Snacks and packaged beverages", caption: "Snacks & beverages" },
  { file: "gallery-essentials", w: 900, h: 601, alt: "Shopper choosing everyday household essentials", caption: "Daily essentials" },
];

function picture({ file, w, h: height, alt }) {
  return `<picture>
      <source type="image/avif" srcset="/images/${file}-450.avif 450w, /images/${file}.avif 900w" sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 380px">
      <source type="image/webp" srcset="/images/${file}-450.webp 450w, /images/${file}.webp 900w" sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 380px">
      <img src="/images/${file}.jpg" alt="${esc(alt)}" width="${w}" height="${height}" loading="lazy" decoding="async">
    </picture>`;
}

const whyCards = [
  ["Owner-run", `${b.ownersDisplay} run the store themselves, so you deal with the people who stock the shelves.`],
  ["Open seven days", "Monday to Saturday from 7 AM to 10 PM, and Sunday from 8 AM to 9 PM."],
  ["Eight categories, one stop", "Kitchen staples, dairy, snacks, toiletries, cleaning, baby care, stationery and home basics."],
  ["In Ekta Nagar itself", "A neighbourhood shop in Dhawas — no long drive or mall parking for a few everyday items."],
  ["Check before you come", "Call or WhatsApp to ask whether a brand or pack size is in stock."],
  ["Cash or UPI", "Pay in cash or with any UPI app."],
];

const needs = [
  {
    href: "/grocery-store-in-dhawas-jaipur/",
    title: "Grocery store in Dhawas",
    text: "Atta, dal, rice, oil, masale and the rest of your kitchen staples.",
  },
  {
    href: "/general-store-in-dhawas-jaipur/",
    title: "General store in Dhawas",
    text: "Personal care, cleaning supplies, baby products and stationery.",
  },
  {
    href: "/kirana-store-in-dhawas-jaipur/",
    title: "Your local kirana store",
    text: "How neighbourhood shopping at AGS works — quick top-ups and friendly help.",
  },
  {
    href: "/daily-needs-store-dhawas/",
    title: "Daily needs, morning to night",
    text: "Milk, bread and the small things your home runs out of every day.",
  },
];

const guides = [
  {
    href: "/guides/monthly-grocery-checklist/",
    title: "Monthly grocery checklist",
    text: "A practical, category-by-category list for Indian households.",
  },
  {
    href: "/guides/how-to-store-rice-atta-dal/",
    title: "How to store rice, atta and dal",
    text: "Keep staples fresh and free of pests, including through the monsoon.",
  },
  {
    href: "/guides/how-to-read-expiry-dates/",
    title: "Reading expiry dates and food labels",
    text: "What “use by”, “best before” and the date of packing mean on Indian packs.",
  },
];

const body = `
    <section id="home" class="hero" aria-labelledby="home-title">
      <div class="hero__bg" aria-hidden="true">
        <img class="hero__bg-image" src="${unsplash(UNSPLASH_HERO, 1280)}" srcset="${heroSrcset}" sizes="100vw" alt="" width="1920" height="1080" fetchpriority="high" decoding="async">
        <div class="hero__overlay"></div>
      </div>

      <div class="container hero__content">
        <div class="hero__copy">
          <p class="hero__hindi" lang="hi">${esc(b.hindiTagline)}</p>
          <p class="hero__eyebrow">Ekta Nagar, Dhawas · Jaipur ${b.address.postalCode}</p>
          <h1 id="home-title" class="hero__title"><span class="hero__brand">Avantika General Store</span> Your neighbourhood grocery &amp; general store in Dhawas, Jaipur</h1>
          <p class="hero__lead">Kitchen staples, dairy and bread, snacks, personal care, cleaning supplies, baby products and stationery — all under one roof in Ekta Nagar, run by ${esc(b.ownersDisplay)}.</p>

          <div class="hero__actions">
            ${h.btnCall()}
            ${h.btnDirections()}
            ${h.btnWhatsapp("btn btn--outline-dark btn--lg", "WhatsApp")}
          </div>

          <ul class="hero__facts">
            <li>${icon("location-dot")} <span>${esc(h.fullAddressLine())}</span></li>
            <li>${icon("clock")} <span>Mon–Sat 7 AM–10 PM · Sun 8 AM–9 PM</span></li>
            <li>${icon("phone")} <a href="${h.telUrl()}" data-track="phone_click">${esc(b.phone.display)}</a></li>
          </ul>
          ${h.openStatus()}
        </div>
      </div>
    </section>

    <section id="about" class="section" aria-labelledby="about-title">
      <div class="container">
        <header class="section__header reveal">
          <p class="section__label">About AGS Jaipur</p>
          <h2 id="about-title" class="section__title">What is Avantika General Store?</h2>
          <div class="divider"></div>
        </header>

        <div class="about__grid">
          <div class="about__image-wrapper reveal-left">
            <img class="about__image" src="${unsplash(UNSPLASH_ABOUT, 800)}" srcset="${srcset(UNSPLASH_ABOUT, [480, 800, 1200])}" sizes="(max-width: 768px) 100vw, 560px" alt="Packaged groceries and household products on shelves (illustrative photo)" width="800" height="600" loading="lazy" decoding="async">
            <div class="about__image-accent">
              <strong>7</strong>
              <span>Days a week</span>
            </div>
          </div>

          <div class="about__content reveal-right">
            <p class="lead answer">Avantika General Store — AGS Jaipur for short — is an owner-run neighbourhood grocery and general store in Ekta Nagar, Dhawas, Jaipur ${b.address.postalCode}. It stocks grocery staples, dairy and bread, snacks and beverages, personal care, cleaning products, baby products, stationery and daily household essentials, and is open seven days a week.</p>
            <p>For families in Ekta Nagar and the colonies around Dhawas, it's the shop you can walk to for tonight's dinner, tomorrow's breakfast and the small things a home keeps running out of. If you need something specific, just ask at the counter — or call ahead and we'll tell you whether it's on the shelf.</p>
            <p><a class="text-link" href="/about-avantika-general-store/">Read more about the store and its owners ${icon("arrow-right")}</a></p>

            <div class="about__owners">
              <p class="about__owners-label">Run by</p>
              <p class="about__owners-names">${esc(b.ownersDisplay)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="categories" class="section section--alt" aria-labelledby="categories-title">
      <div class="container">
        <header class="section__header reveal">
          <p class="section__label">What we stock</p>
          <h2 id="categories-title" class="section__title">Product categories</h2>
          <div class="divider"></div>
          <p class="section__subtitle">Eight everyday categories, from pantry staples to the little things that keep a home running.</p>
        </header>

        <ul class="categories__grid stagger-children">
          ${b.categories
            .map(
              (c) => `<li class="reveal"><a class="category-card glass-card" href="${c.page}">
            <span class="category-card__icon">${icon(c.icon)}</span>
            <h3 class="category-card__title">${esc(c.name)}</h3>
            <p class="category-card__text">${esc(c.summary)}</p>
          </a></li>`
            )
            .join("\n          ")}
        </ul>
        ${h.stockNote()}
      </div>
    </section>

    <section id="why-us" class="section" aria-labelledby="why-title">
      <div class="container">
        <header class="section__header reveal">
          <p class="section__label">Why shop at AGS</p>
          <h2 id="why-title" class="section__title">Why neighbours choose Avantika</h2>
          <div class="divider"></div>
        </header>

        <ul class="why__grid stagger-children">
          ${whyCards
            .map(
              ([title, text]) => `<li class="why-card glass-card reveal">
            <span class="why-card__check">${icon("check")}</span>
            <h3 class="why-card__title">${esc(title)}</h3>
            <p class="why-card__text">${esc(text)}</p>
          </li>`
            )
            .join("\n          ")}
        </ul>
      </div>
    </section>

    <section class="stats" aria-label="Store facts">
      <div class="container">
        <ul class="stats__grid stats__grid--3">
          <li class="stat-item reveal">
            <p class="stat-item__number" data-counter="7">7</p>
            <p class="stat-item__label">Days open every week</p>
          </li>
          <li class="stat-item reveal">
            <p class="stat-item__number" data-counter="${b.categories.length}">${b.categories.length}</p>
            <p class="stat-item__label">Everyday product categories</p>
          </li>
          <li class="stat-item reveal">
            <p class="stat-item__number" data-counter="15">15</p>
            <p class="stat-item__label">Hours open Monday to Saturday</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="needs-title">
      <div class="container">
        <header class="section__header reveal">
          <p class="section__label">Shop by need</p>
          <h2 id="needs-title" class="section__title">What are you shopping for today?</h2>
          <div class="divider"></div>
        </header>
        <ul class="related-grid related-grid--4">
          ${needs
            .map(
              (n) =>
                `<li><a class="related-card" href="${n.href}"><span class="related-card__title">${esc(n.title)}</span><span class="related-card__text">${esc(n.text)}</span><span class="related-card__more">Explore ${icon("arrow-right")}</span></a></li>`
            )
            .join("\n          ")}
        </ul>
      </div>
    </section>

    <section id="gallery" class="section" aria-labelledby="gallery-title">
      <div class="container">
        <header class="section__header reveal">
          <p class="section__label">Gallery</p>
          <h2 id="gallery-title" class="section__title">The kind of things you'll find</h2>
          <div class="divider"></div>
          <p class="section__subtitle">Illustrative photos of the product categories we stock. Photos of our own shop in Ekta Nagar are coming soon.</p>
        </header>

        <div class="gallery__grid">
          ${gallery
            .map(
              (g) => `<figure class="gallery__item reveal">
            ${picture(g)}
            <figcaption class="gallery__overlay"><span class="gallery__caption">${esc(g.caption)}</span></figcaption>
          </figure>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="reviews-title">
      <div class="container container--narrow text-center">
        <p class="section__label">Your feedback</p>
        <h2 id="reviews-title" class="section__title">Shopped with us? Tell your neighbours</h2>
        <div class="divider"></div>
        <p class="section__subtitle">Honest reviews help other families in Dhawas find a reliable local store — and tell us what we can do better. Good or bad, we read every one.</p>
        <div class="cta-row">
          ${
            b.googleReviewUrl
              ? `<a href="${esc(b.googleReviewUrl)}" class="btn btn--primary" target="_blank" rel="noopener" data-track="review_click">${icon("star")} Write a Google review</a>`
              : `<a href="${esc(h.directionsUrl())}" class="btn btn--primary" target="_blank" rel="noopener" data-track="directions_click">${icon("star")} Find us on Google Maps</a>`
          }
          ${h.btnWhatsapp("btn btn--outline-dark", "Send feedback on WhatsApp", "Namaste! Some feedback for Avantika General Store:")}
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="guides-title">
      <div class="container">
        <header class="section__header reveal">
          <p class="section__label">Helpful guides</p>
          <h2 id="guides-title" class="section__title">Shopping tips from your local store</h2>
          <div class="divider"></div>
        </header>
        <ul class="related-grid">
          ${guides
            .map(
              (g) =>
                `<li><a class="related-card" href="${g.href}"><span class="related-card__title">${esc(g.title)}</span><span class="related-card__text">${esc(g.text)}</span><span class="related-card__more">Read the guide ${icon("arrow-right")}</span></a></li>`
            )
            .join("\n          ")}
        </ul>
        <p class="text-center"><a class="text-link" href="/guides/">See all shopping guides ${icon("arrow-right")}</a></p>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="faq-title">
      <div class="container container--narrow">
        <header class="section__header reveal">
          <p class="section__label">Questions</p>
          <h2 id="faq-title" class="section__title">Frequently asked questions</h2>
          <div class="divider"></div>
        </header>
        ${h.faqBlock(homeFaqs)}
        <p class="text-center"><a class="text-link" href="/faq/">More questions and answers ${icon("arrow-right")}</a></p>
      </div>
    </section>

    ${h.ctaBanner()}

    <section id="contact" class="section section--alt" aria-labelledby="contact-title">
      <div class="container">
        <header class="section__header reveal">
          <p class="section__label">Get in touch</p>
          <h2 id="contact-title" class="section__title">Contact &amp; directions</h2>
          <div class="divider"></div>
          <p class="section__subtitle">Visit us in Ekta Nagar, call, or send a WhatsApp message. <a class="text-link" href="/location/">Detailed directions</a></p>
        </header>

        <div class="contact__grid">
          <div class="contact__info">
            ${h.contactCard({ headingTag: "h3" })}
          </div>
          ${h.mapEmbed()}
        </div>
      </div>
    </section>`;

module.exports = {
  path: "/",
  title: "Avantika General Store | Grocery Store in Dhawas, Jaipur",
  ogTitle: "Avantika General Store (AGS Jaipur) — Grocery & General Store in Dhawas",
  description:
    "Avantika General Store (AGS Jaipur) in Ekta Nagar, Dhawas, Jaipur 302021 — grocery, dairy, snacks, personal care & household essentials. Open 7 days.",
  breadcrumbs: [{ name: "Home", path: "/" }],
  updated: "2026-12-16",
  bodyClass: "page-home",
  preload: `  <link rel="preload" as="image" imagesrcset="${heroSrcset}" imagesizes="100vw" fetchpriority="high">`,
  body,
};

const h = require("../lib/html");
const { icon } = h;

const body = `
    <section class="error-page" aria-labelledby="page-title">
      <div>
        <p class="error-page__code" aria-hidden="true">404</p>
        <h1 id="page-title" class="error-page__title">Page not found</h1>
        <p class="error-page__text">The page you're looking for doesn't exist or has moved. These pages may help:</p>
        <ul class="error-page__links">
          <li><a href="/">Home</a></li>
          <li><a href="/grocery-store-in-dhawas-jaipur/">Grocery store in Dhawas</a></li>
          <li><a href="/location/">Location &amp; directions</a></li>
          <li><a href="/contact/">Contact</a></li>
        </ul>
        <a href="/" class="btn btn--primary btn--lg">${icon("house")} Back to home</a>
      </div>
    </section>`;

module.exports = {
  path: "/404.html",
  output: "404.html",
  title: "Page Not Found | Avantika General Store, Jaipur",
  description: "The page you requested was not found. Return to Avantika General Store, Ekta Nagar, Dhawas, Jaipur.",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Page not found", path: "/404.html" },
  ],
  updated: "2026-12-16",
  noindex: true,
  aboutStore: false,
  body,
};

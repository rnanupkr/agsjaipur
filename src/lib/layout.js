/**
 * Full-document layout: <head> metadata, header, footer and floating actions.
 */

const crypto = require("crypto");
const business = require("../config/business");
const site = require("../config/site");
const { esc, absUrl, icon, telUrl, whatsappUrl, directionsUrl, fullAddressLine, breadcrumbs } = require("./html");
const { pageGraph } = require("./schema");

const JS_FLAG_SCRIPT = "document.documentElement.classList.add('js')";
const sha256 = (s) => `'sha256-${crypto.createHash("sha256").update(s).digest("base64")}'`;

function contentSecurityPolicy() {
  const ga = Boolean(site.analytics.ga4MeasurementId);
  const gaHosts = "https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com";
  return [
    "default-src 'self'",
    `script-src 'self' ${sha256(JS_FLAG_SCRIPT)}${ga ? " https://www.googletagmanager.com" : ""}`,
    "style-src 'self' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    `img-src 'self' data: https://images.unsplash.com${ga ? ` ${gaHosts}` : ""}`,
    `connect-src 'self'${ga ? ` ${gaHosts}` : ""}`,
    "frame-src https://www.google.com https://maps.google.com",
    "base-uri 'self'",
    "form-action 'self' https://wa.me https://api.whatsapp.com",
    "object-src 'none'",
  ].join("; ");
}

function head(page, assets) {
  const url = absUrl(page.path);
  const ogImage = absUrl(page.ogImage || site.defaultOgImage);
  const robots = page.noindex
    ? "noindex, follow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const { googleSiteVerification, bingSiteVerification, ga4MeasurementId } = site.analytics;

  return `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta http-equiv="Content-Security-Policy" content="${contentSecurityPolicy()}">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">
  <meta name="robots" content="${robots}">
  ${page.noindex ? "" : `<link rel="canonical" href="${url}">`}
${googleSiteVerification ? `  <meta name="google-site-verification" content="${esc(googleSiteVerification)}">\n` : ""}${bingSiteVerification ? `  <meta name="msvalidate.01" content="${esc(bingSiteVerification)}">\n` : ""}
  <meta name="geo.region" content="${business.address.stateCode}">
  <meta name="geo.placename" content="${esc(`${business.address.area}, ${business.address.city}`)}">
  <meta name="format-detection" content="telephone=yes">

  <meta property="og:type" content="${page.article ? "article" : "website"}">
  <meta property="og:site_name" content="${esc(business.name)}">
  <meta property="og:locale" content="${site.locale}">
  <meta property="og:title" content="${esc(page.ogTitle || page.title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:alt" content="${esc(page.ogImageAlt || site.defaultOgImageAlt)}">
  <meta property="og:image:width" content="${site.defaultOgImageWidth}">
  <meta property="og:image:height" content="${site.defaultOgImageHeight}">
${page.article ? `  <meta property="article:published_time" content="${page.published}">\n  <meta property="article:modified_time" content="${page.updated}">\n` : ""}  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(page.ogTitle || page.title)}">
  <meta name="twitter:description" content="${esc(page.description)}">
  <meta name="twitter:image" content="${ogImage}">
  <meta name="twitter:image:alt" content="${esc(page.ogImageAlt || site.defaultOgImageAlt)}">

  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" type="image/png" sizes="192x192" href="/images/icons/icon-192.png">
  <link rel="apple-touch-icon" href="/images/icons/apple-touch-icon.png">
  <link rel="manifest" href="/manifest.json">
  <meta name="theme-color" content="${site.themeColor}">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${page.preload || ""}
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Playfair+Display:wght@500;600;700&display=swap">
  <link rel="stylesheet" href="/css/site.min.css?v=${assets.cssHash}">
  <script>${JS_FLAG_SCRIPT}</script>
${ga4MeasurementId ? `  <script async src="https://www.googletagmanager.com/gtag/js?id=${esc(ga4MeasurementId)}"></script>\n` : ""}
  <script type="application/ld+json">${JSON.stringify(pageGraph(page))}</script>
</head>`;
}

function navLinks(page, cls = "nav__link") {
  return site.nav
    .map((item) => {
      const current = item.href === page.path || (item.href !== "/" && page.path.startsWith(item.href));
      return `<a href="${item.href}" class="${cls}"${current ? ' aria-current="page"' : ""}>${esc(item.label)}</a>`;
    })
    .join("\n        ");
}

function header(page) {
  return `<header id="nav" class="nav nav--solid">
    <div class="container nav__inner">
      <a href="/" class="nav__brand" aria-label="${esc(business.name)} — Home">
        <picture>
          <source srcset="/images/logo-nav.webp 1x, /images/logo-nav@2x.webp 2x" type="image/webp">
          <img src="/images/logo-nav.png" srcset="/images/logo-nav.png 1x, /images/logo-nav@2x.png 2x" alt="${esc(business.name)} logo" class="nav__logo" width="59" height="46">
        </picture>
      </a>

      <nav class="nav__menu" aria-label="Main navigation">
        ${navLinks(page)}
        <a href="${telUrl()}" class="nav__link nav__link--cta" data-track="phone_click">${icon("phone")} Call</a>
      </nav>

      <button id="navToggle" class="nav__toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="navOverlay">
        <span class="nav__toggle-bar"></span>
        <span class="nav__toggle-bar"></span>
        <span class="nav__toggle-bar"></span>
      </button>
    </div>

    <nav id="navOverlay" class="nav__overlay" aria-label="Mobile navigation">
        ${navLinks(page)}
        <a href="${telUrl()}" class="nav__link nav__link--cta" data-track="phone_click">${icon("phone")} Call ${esc(business.phone.display)}</a>
    </nav>
  </header>`;
}

function footer(page) {
  const wa = whatsappUrl();
  const registrations = [
    business.gstin && `GSTIN ${esc(business.gstin)}`,
    business.fssaiLicence && `FSSAI Reg. No. ${esc(business.fssaiLicence)}`,
  ]
    .filter(Boolean)
    .join(" · ");
  return `<footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          <p class="footer__brand-name">Avantika</p>
          <p class="footer__brand-sub">General Store</p>
          <p class="footer__brand-hindi" lang="hi">${esc(business.hindiTagline)}</p>
          <p class="footer__brand-text">${esc(business.name)} (${esc(business.shortName)}) — an owner-run grocery and general store in ${esc(business.address.locality)}, ${esc(business.address.area)}, Jaipur.</p>
          <a href="#" class="btn btn--secondary btn--sm pos-link" rel="nofollow">${icon("cash-register")} POS Management Portal</a>
        </div>

        <nav aria-label="Store pages">
          <h2 class="footer__heading">Shop with us</h2>
          <ul class="footer__links">
            <li><a href="/grocery-store-in-dhawas-jaipur/">Grocery store in Dhawas</a></li>
            <li><a href="/general-store-in-dhawas-jaipur/">General store in Dhawas</a></li>
            <li><a href="/kirana-store-in-dhawas-jaipur/">Kirana store in Dhawas</a></li>
            <li><a href="/daily-needs-store-dhawas/">Daily needs store</a></li>
            <li><a href="/guides/">Shopping guides</a></li>
          </ul>
        </nav>

        <nav aria-label="About the store">
          <h2 class="footer__heading">About</h2>
          <ul class="footer__links">
            <li><a href="/about-avantika-general-store/">About AGS Jaipur</a></li>
            <li><a href="/location/">Location &amp; directions</a></li>
            <li><a href="/contact/">Contact</a></li>
            <li><a href="/faq/">FAQ</a></li>
            <li><a href="/privacy-policy/">Privacy policy</a></li>
          </ul>
        </nav>

        <div>
          <h2 class="footer__heading">Visit or call</h2>
          <address class="footer__links">
            <p class="footer__contact-item">${icon("location-dot")} <span>${esc(fullAddressLine())}</span></p>
            <p class="footer__contact-item">${icon("phone")} <a href="${telUrl()}" data-track="phone_click">${esc(business.phone.display)}</a></p>
            ${wa ? `<p class="footer__contact-item">${icon("whatsapp")} <a href="${esc(wa)}" target="_blank" rel="noopener" data-track="whatsapp_click">WhatsApp us</a></p>` : ""}
            <p class="footer__contact-item">${icon("route")} <a href="${esc(directionsUrl())}" target="_blank" rel="noopener" data-track="directions_click">Get directions</a></p>
          </address>
        </div>
      </div>

      <div class="footer__bottom">
        <p>&copy; ${new Date(page.updated).getFullYear()} ${esc(business.name)}, ${esc(business.address.area)}, Jaipur.</p>
        <p>Run by ${esc(business.ownersDisplay)}</p>
        ${registrations ? `<p>${registrations}</p>` : ""}
      </div>
    </div>
  </footer>`;
}

function floatingActions() {
  const wa = whatsappUrl();
  return `<a id="fabCall" href="${telUrl()}" class="float-btn float-btn--call visible" aria-label="Call ${esc(business.name)}" data-track="phone_click">${icon("phone")}</a>
  ${wa ? `<a id="fabWhatsapp" href="${esc(wa)}" class="float-btn float-btn--whatsapp visible" target="_blank" rel="noopener" aria-label="WhatsApp ${esc(business.name)}" data-track="whatsapp_click">${icon("whatsapp", "float-btn__icon")}</a>` : ""}
  <button id="scrollTopBtn" class="float-btn float-btn--top" type="button" aria-label="Scroll to top">${icon("chevron-up")}</button>`;
}

function render(page, assets) {
  const ga = site.analytics.ga4MeasurementId;
  return `<!DOCTYPE html>
<html lang="${site.language}">
${head(page, assets)}
<body${page.bodyClass ? ` class="${page.bodyClass}"` : ""}${ga ? ` data-ga4="${esc(ga)}"` : ""}>
  <a href="#main-content" class="skip-link">Skip to main content</a>
  ${header(page)}
  <main id="main-content">
    ${page.path === "/" || page.noindex ? "" : breadcrumbs(page.breadcrumbs)}
    ${page.body}
  </main>
  ${footer(page)}
  ${floatingActions()}
  <script src="/js/site.min.js?v=${assets.jsHash}" defer></script>
</body>
</html>
`;
}

module.exports = { render, contentSecurityPolicy };

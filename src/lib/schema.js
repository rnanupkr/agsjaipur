/**
 * Schema.org JSON-LD builders. Every entity is derived from src/config/business.js
 * so structured data always matches the visible NAP on the page.
 */

const business = require("../config/business");
const site = require("../config/site");
const { absUrl, streetAddress, directionsUrl } = require("./html");

const ids = {
  store: `${site.origin}/#store`,
  website: `${site.origin}/#website`,
  logo: `${site.origin}/#logo`,
};

function postalAddress() {
  const a = business.address;
  return {
    "@type": "PostalAddress",
    streetAddress: streetAddress(),
    addressLocality: a.city,
    addressRegion: a.state,
    postalCode: a.postalCode,
    addressCountry: a.country,
  };
}

function openingHoursSpecification() {
  return business.openingHours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.days.length === 1 ? h.days[0] : h.days,
    opens: h.opens,
    closes: h.closes,
  }));
}

function storeEntity() {
  const entity = {
    "@type": business.schemaType,
    "@id": ids.store,
    name: business.name,
    alternateName: business.alternateNames,
    description: business.description,
    url: `${site.origin}/`,
    telephone: business.phone.e164,
    logo: {
      "@type": "ImageObject",
      "@id": ids.logo,
      url: absUrl("/images/logo.png"),
      width: 634,
      height: 490,
      caption: business.name,
    },
    image: [absUrl("/images/logo.png"), absUrl(site.defaultOgImage)],
    address: postalAddress(),
    hasMap: directionsUrl(),
    openingHoursSpecification: openingHoursSpecification(),
    paymentAccepted: business.paymentAccepted.join(", "),
    currenciesAccepted: business.currenciesAccepted,
    areaServed: [
      { "@type": "Place", name: `${business.address.area}, ${business.address.city}` },
      { "@type": "City", name: business.address.city },
    ],
  };
  if (business.email) entity.email = business.email;
  if (business.priceRange) entity.priceRange = business.priceRange;
  if (business.foundingYear) entity.foundingDate = String(business.foundingYear);
  if (business.geo) {
    entity.geo = { "@type": "GeoCoordinates", latitude: business.geo.latitude, longitude: business.geo.longitude };
  }
  if (business.sameAs.length) entity.sameAs = business.sameAs;
  return entity;
}

function websiteEntity() {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: `${site.origin}/`,
    name: business.name,
    alternateName: business.shortName,
    description: business.description,
    inLanguage: site.language,
    publisher: { "@id": ids.store },
  };
}

function breadcrumbEntity(page) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${absUrl(page.path)}#breadcrumb`,
    itemListElement: page.breadcrumbs.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.name,
      item: absUrl(b.path),
    })),
  };
}

function webPageEntity(page) {
  const url = absUrl(page.path);
  const entity = {
    "@type": page.schemaPageType || "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: site.language,
    isPartOf: { "@id": ids.website },
    breadcrumb: { "@id": `${url}#breadcrumb` },
    dateModified: page.updated,
  };
  if (page.aboutStore !== false) entity.about = { "@id": ids.store };
  if (page.faqs && page.schemaPageType === "FAQPage") {
    entity.mainEntity = page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.plain || stripTags(f.a) },
    }));
  }
  return entity;
}

function articleEntity(page) {
  const url = absUrl(page.path);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: page.headline || page.h1Text,
    description: page.description,
    inLanguage: site.language,
    datePublished: page.published,
    dateModified: page.updated,
    author: { "@id": ids.store },
    publisher: { "@id": ids.store },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    image: absUrl(page.ogImage || site.defaultOgImage),
    isPartOf: { "@id": ids.website },
  };
}

function stripTags(html) {
  return String(html)
    .replace(/<[^>]+>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function pageGraph(page) {
  const graph = [storeEntity(), websiteEntity(), webPageEntity(page), breadcrumbEntity(page)];
  if (page.article) graph.push(articleEntity(page));
  return { "@context": "https://schema.org", "@graph": graph };
}

module.exports = { ids, pageGraph, storeEntity, stripTags };

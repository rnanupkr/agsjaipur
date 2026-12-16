/**
 * Site-wide settings: canonical origin, navigation, analytics identifiers.
 *
 * Analytics / verification IDs are read from environment variables (or a local
 * `.env` file) at build time. Leave them unset to ship no tracking code at all.
 */

const fs = require("fs");
const path = require("path");

function loadDotEnv() {
  const file = path.join(__dirname, "..", "..", ".env");
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!(key in process.env)) process.env[key] = value;
  }
}

loadDotEnv();

const env = (key, pattern) => {
  const value = (process.env[key] || "").trim();
  if (!value) return null;
  if (!pattern.test(value)) throw new Error(`${key} has an unexpected format: "${value}"`);
  return value;
};

const site = {
  origin: "https://www.agsjaipur.in",
  language: "en-IN",
  locale: "en_IN",
  themeColor: "#1B4332",
  defaultOgImage: "/images/og-avantika-general-store.jpg",
  defaultOgImageAlt: "Avantika General Store logo — Ekta Nagar, Dhawas, Jaipur",
  defaultOgImageWidth: 1200,
  defaultOgImageHeight: 630,

  analytics: {
    ga4MeasurementId: env("GA4_MEASUREMENT_ID", /^G-[A-Z0-9]{4,20}$/),
    googleSiteVerification: env("GOOGLE_SITE_VERIFICATION", /^[A-Za-z0-9_-]{10,100}$/),
    bingSiteVerification: env("BING_SITE_VERIFICATION", /^[A-Fa-f0-9]{16,64}$/),
  },

  /* Primary navigation (header + mobile overlay). */
  nav: [
    { label: "Home", href: "/" },
    { label: "Grocery", href: "/grocery-store-in-dhawas-jaipur/" },
    { label: "About", href: "/about-avantika-general-store/" },
    { label: "Location", href: "/location/" },
    { label: "Guides", href: "/guides/" },
    { label: "FAQ", href: "/faq/" },
    { label: "Contact", href: "/contact/" },
  ],
};

module.exports = site;

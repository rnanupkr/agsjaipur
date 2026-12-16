#!/usr/bin/env node
/**
 * Static site build for agsjaipur.in
 *
 *   npm run build
 *
 * Renders every page in src/pages to <route>/index.html at the repository root
 * (served as-is by GitHub Pages or any static host), bundles CSS/JS, and
 * regenerates sitemap.xml, robots.txt and manifest.json.
 */

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const business = require("./config/business");
const site = require("./config/site");
const { render } = require("./lib/layout");

const ROOT = path.join(__dirname, "..");

const PAGE_MODULES = [
  "home",
  "about",
  "grocery",
  "general",
  "kirana",
  "daily-needs",
  "contact",
  "location",
  "faq",
  "guides-index",
  "guide-monthly-checklist",
  "guide-storage",
  "guide-expiry",
  "privacy",
  "not-found",
];

const CSS_FILES = ["variables", "base", "layout", "components", "sections", "pages", "animations", "responsive"];
const JS_FILES = ["config", "navigation", "animations", "counters", "store", "analytics", "main"];

const hash = (s) => crypto.createHash("sha256").update(s).digest("hex").slice(0, 10);

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{};:,>])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
}

function bundleCss() {
  const css = CSS_FILES.map((f) => fs.readFileSync(path.join(ROOT, "css", `${f}.css`), "utf8")).join("\n");
  const out = minifyCss(css);
  fs.writeFileSync(path.join(ROOT, "css", "site.min.css"), out);
  return hash(out);
}

function bundleJs() {
  const js = JS_FILES.map((f) => `/* ${f}.js */\n${fs.readFileSync(path.join(ROOT, "js", `${f}.js`), "utf8")}`).join("\n;\n");
  fs.writeFileSync(path.join(ROOT, "js", "site.min.js"), js);
  return hash(js);
}

function outputFile(page) {
  if (page.output) return path.join(ROOT, page.output);
  if (page.path === "/") return path.join(ROOT, "index.html");
  return path.join(ROOT, page.path.replace(/^\/|\/$/g, ""), "index.html");
}

function sitemap(pages) {
  const urls = pages
    .filter((p) => !p.noindex)
    .map((p) => `  <url>\n    <loc>${site.origin}${p.path}</loc>\n    <lastmod>${p.updated}</lastmod>\n  </url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function robots() {
  return `# robots.txt for ${site.origin}
User-agent: *
Allow: /

# Source code, tests, internal docs and the POS host config are not public content
Disallow: /src/
Disallow: /tests/
Disallow: /scripts/
Disallow: /docs/
Disallow: /host.cfg
Disallow: /package.json
Disallow: /package-lock.json

Sitemap: ${site.origin}/sitemap.xml
`;
}

function manifest() {
  return `${JSON.stringify(
    {
      name: business.name,
      short_name: "Avantika",
      description: business.description,
      start_url: "/",
      scope: "/",
      display: "standalone",
      background_color: "#FAFAF8",
      theme_color: site.themeColor,
      lang: site.language,
      categories: ["shopping", "business"],
      icons: [
        { src: "/images/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
        { src: "/images/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
        { src: "/images/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      ],
    },
    null,
    2
  )}\n`;
}

function validate(pages) {
  const problems = [];
  const seen = { title: new Map(), description: new Map() };
  for (const p of pages) {
    for (const key of ["title", "description"]) {
      if (!p[key]) problems.push(`${p.path}: missing ${key}`);
      else if (seen[key].has(p[key])) problems.push(`${p.path}: duplicate ${key} (also ${seen[key].get(p[key])})`);
      else seen[key].set(p[key], p.path);
    }
    if (!p.noindex) {
      if (p.title.length > 65) problems.push(`${p.path}: title is ${p.title.length} chars (aim for ≤ 60)`);
      if (p.description.length < 110 || p.description.length > 165)
        problems.push(`${p.path}: description is ${p.description.length} chars (aim for 140–160)`);
    }
  }
  return problems;
}

function build() {
  const assets = { cssHash: bundleCss(), jsHash: bundleJs() };
  const pages = PAGE_MODULES.map((m) => require(`./pages/${m}`));

  const problems = validate(pages);
  problems.forEach((p) => console.warn(`  ! ${p}`));
  if (problems.some((p) => /missing|duplicate/.test(p))) {
    console.error("Build failed: fix missing/duplicate metadata above.");
    process.exit(1);
  }

  for (const page of pages) {
    const file = outputFile(page);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, render(page, assets));
    console.log(`  ✓ ${path.relative(ROOT, file)}`);
  }

  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap(pages));
  fs.writeFileSync(path.join(ROOT, "robots.txt"), robots());
  fs.writeFileSync(path.join(ROOT, "manifest.json"), manifest());
  console.log(`  ✓ sitemap.xml (${pages.filter((p) => !p.noindex).length} URLs), robots.txt, manifest.json`);
  console.log(`Build complete — css ${assets.cssHash}, js ${assets.jsHash}`);
}

if (require.main === module) build();

module.exports = { PAGE_MODULES, build };

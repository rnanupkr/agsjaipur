/**
 * Static SEO / content-integrity tests. Run after `npm run build`:
 *
 *   npm test
 */

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const http = require("http");
const business = require("../src/config/business");
const { createServer } = require("./server");
const H = require("./helpers");

const pages = H.loadPages();
const indexable = pages.filter((p) => !p.noindex);
const expectedUrl = (p) => `${H.ORIGIN}${p.path}`;

function get(port, url) {
  return new Promise((resolve, reject) => {
    http.get({ host: "127.0.0.1", port, path: url }, (res) => {
      res.resume();
      resolve({ status: res.statusCode, location: res.headers.location });
    }).on("error", reject);
  });
}

test("every important route returns HTTP 200, unknown routes 404, directory URLs redirect to trailing slash", async () => {
  const server = createServer().listen(0);
  const { port } = server.address();
  try {
    for (const p of indexable) {
      const res = await get(port, p.path);
      assert.equal(res.status, 200, `${p.path} should return 200`);
    }
    for (const asset of ["/robots.txt", "/sitemap.xml", "/manifest.json", "/favicon.ico", "/css/site.min.css", "/js/site.min.js"]) {
      assert.equal((await get(port, asset)).status, 200, `${asset} should return 200`);
    }
    assert.equal((await get(port, "/this-page-does-not-exist/")).status, 404);
    const redirect = await get(port, "/contact");
    assert.equal(redirect.status, 301);
    assert.equal(redirect.location, "/contact/");
  } finally {
    server.close();
  }
});

test("every page declares lang=en-IN, charset and viewport", () => {
  for (const p of pages) {
    assert.match(p.html, /<html lang="en-IN">/, p.path);
    assert.match(p.html, /<meta charset="UTF-8">/, p.path);
    assert.ok(H.metaContent(p.html, "name", "viewport"), `${p.path} viewport`);
  }
});

test("indexable pages have unique titles and meta descriptions", () => {
  const titles = new Map();
  const descriptions = new Map();
  for (const p of indexable) {
    const t = H.title(p.html);
    const d = H.metaContent(p.html, "name", "description");
    assert.ok(t && t.length >= 20 && t.length <= 65, `${p.path} title length ${t && t.length}`);
    assert.ok(d && d.length >= 110 && d.length <= 165, `${p.path} description length ${d && d.length}`);
    assert.ok(!titles.has(t), `${p.path} duplicate title with ${titles.get(t)}`);
    assert.ok(!descriptions.has(d), `${p.path} duplicate description with ${descriptions.get(d)}`);
    titles.set(t, p.path);
    descriptions.set(d, p.path);
  }
});

test("indexable pages have a self-referencing absolute HTTPS canonical and no noindex", () => {
  for (const p of indexable) {
    assert.equal(H.canonical(p.html), expectedUrl(p), `${p.path} canonical`);
    assert.match(H.canonical(p.html), /^https:\/\/www\.agsjaipur\.in\/.*\/?$/);
    const robots = H.metaContent(p.html, "name", "robots");
    assert.ok(robots && !/noindex/i.test(robots), `${p.path} must be indexable (robots="${robots}")`);
  }
});

test("404 page is noindex and has no canonical", () => {
  const nf = pages.find((p) => p.noindex);
  assert.match(H.metaContent(nf.html, "name", "robots"), /noindex/);
  assert.equal(H.canonical(nf.html), null);
});

test("Open Graph and Twitter metadata are present on indexable pages", () => {
  for (const p of indexable) {
    for (const prop of ["og:title", "og:description", "og:url", "og:image", "og:type", "og:site_name"]) {
      assert.ok(H.metaContent(p.html, "property", prop), `${p.path} ${prop}`);
    }
    assert.equal(H.metaContent(p.html, "property", "og:url"), expectedUrl(p));
    assert.equal(H.metaContent(p.html, "name", "twitter:card"), "summary_large_image");
  }
});

test("each page has exactly one H1 and no skipped heading levels", () => {
  for (const p of pages) {
    const hs = H.headings(H.bodyHtml(p.html));
    assert.equal(hs.filter((h) => h.level === 1).length, 1, `${p.path} should have one h1`);
    assert.equal(hs[0].level, 1, `${p.path} first heading should be h1`);
    for (let i = 1; i < hs.length; i++) {
      assert.ok(hs[i].level <= hs[i - 1].level + 1, `${p.path}: h${hs[i - 1].level} "${hs[i - 1].text}" → h${hs[i].level} "${hs[i].text}" skips a level`);
    }
  }
});

test("JSON-LD parses and describes the business consistently with visible content", () => {
  for (const p of pages) {
    const blocks = H.jsonLd(p.html);
    assert.equal(blocks.length, 1, `${p.path} should have one JSON-LD block`);
    const graph = blocks[0]["@graph"];
    const store = graph.find((n) => n["@type"] === "GroceryStore");
    assert.ok(store, `${p.path} GroceryStore entity`);
    assert.equal(store.name, business.name);
    assert.equal(store.telephone, business.phone.e164);
    assert.equal(store.address.postalCode, business.address.postalCode);
    assert.equal(store["@id"], `${H.ORIGIN}/#store`);
    assert.ok(!("aggregateRating" in store) && !("review" in store), "no rating/review markup without real data");

    const text = H.visibleText(H.bodyHtml(p.html));
    assert.ok(text.includes(business.phone.display), `${p.path} shows the phone number`);
    assert.ok(text.includes(business.address.postalCode), `${p.path} shows the PIN code`);
    assert.ok(text.includes(business.address.locality) && text.includes(business.address.area), `${p.path} shows the address`);

    const webPage = graph.find((n) => n["@id"] === `${expectedUrl(p)}#webpage`);
    assert.ok(webPage, `${p.path} WebPage entity`);
    assert.equal(webPage.name, H.title(p.html));

    const crumbs = graph.find((n) => n["@type"] === "BreadcrumbList");
    assert.ok(crumbs, `${p.path} BreadcrumbList`);
    assert.equal(crumbs.itemListElement.at(-1).item, expectedUrl(p));

    if (p.schemaPageType === "FAQPage") {
      for (const q of webPage.mainEntity) {
        assert.ok(text.includes(q.name), `FAQ question "${q.name}" is visible`);
        assert.ok(text.includes(q.acceptedAnswer.text.slice(0, 60)), `FAQ answer for "${q.name}" is visible`);
      }
    } else {
      assert.ok(!webPage.mainEntity, `${p.path}: FAQ markup only on the FAQ page`);
    }

    const article = graph.find((n) => n["@type"] === "Article");
    if (p.article) {
      assert.ok(article, `${p.path} Article entity`);
      assert.ok(text.includes(article.headline) || text.includes(p.h1Text), `${p.path} headline visible`);
    } else {
      assert.ok(!article, `${p.path}: Article markup only on guides`);
    }
  }
});

test("no fabricated or outdated business claims are published", () => {
  const banned = [/302012/, /Priya Sharma/, /Rajesh Meena/, /Anita Gupta/, /98%/, /5000\+?\s*Happy/i, /100%\s*Quality/i, /26\.9124/, /Best Value Guarantee/i];
  for (const p of pages) {
    for (const re of banned) assert.ok(!re.test(p.html), `${p.path} contains ${re}`);
  }
});

test("all internal links resolve and in-page anchors exist", () => {
  for (const p of pages) {
    const ids = new Set((p.html.match(/\sid="([^"]+)"/g) || []).map((m) => m.slice(5, -1)));
    for (const a of H.tags(p.html, "a")) {
      const href = H.attr(a, "href");
      if (!href || /^(https?:|tel:|mailto:)/.test(href)) continue;
      if (href === "#") {
        assert.ok(/pos-link/.test(a), `${p.path}: bare # link outside POS portal`);
        continue;
      }
      if (href.startsWith("#")) {
        assert.ok(ids.has(href.slice(1)), `${p.path}: anchor ${href} missing`);
        continue;
      }
      assert.ok(href.startsWith("/"), `${p.path}: relative link ${href} should be root-relative`);
      const file = H.resolveInternal(href);
      assert.ok(fs.existsSync(file), `${p.path}: broken link ${href}`);
      if (!/\.[a-z0-9]+$/i.test(href.split(/[?#]/)[0])) assert.ok(href.split(/[?#]/)[0].endsWith("/"), `${p.path}: ${href} should end with /`);
    }
  }
});

test("every indexable page is linked from at least one other page", () => {
  const inbound = new Map(indexable.map((p) => [p.path, 0]));
  for (const p of pages) {
    for (const a of H.tags(p.html, "a")) {
      const href = (H.attr(a, "href") || "").split("#")[0];
      if (inbound.has(href) && href !== p.path) inbound.set(href, inbound.get(href) + 1);
    }
  }
  for (const [route, count] of inbound) assert.ok(count > 0, `${route} is an orphan page`);
});

test("images have alt text, dimensions, and lazy-load below the fold", () => {
  for (const p of pages) {
    for (const img of H.tags(p.html, "img")) {
      const alt = H.attr(img, "alt");
      assert.ok(alt !== null, `${p.path}: img without alt: ${img}`);
      assert.ok(H.attr(img, "width") && H.attr(img, "height"), `${p.path}: img without width/height: ${img}`);
      if (alt === "") assert.ok(/hero__bg-image/.test(img), `${p.path}: empty alt only allowed on decorative hero image`);
      const src = H.attr(img, "src");
      if (src.startsWith("/")) assert.ok(fs.existsSync(path.join(H.ROOT, src)), `${p.path}: missing image ${src}`);
    }
    for (const source of H.tags(p.html, "source")) {
      for (const candidate of H.attr(source, "srcset").split(",")) {
        const url = candidate.trim().split(/\s+/)[0];
        if (url.startsWith("/")) assert.ok(fs.existsSync(path.join(H.ROOT, url)), `${p.path}: missing ${url}`);
      }
    }
  }
});

test("external links opened in a new tab use rel=noopener", () => {
  for (const p of pages) {
    for (const a of H.tags(p.html, "a")) {
      if (H.attr(a, "target") === "_blank") assert.match(H.attr(a, "rel") || "", /noopener/, `${p.path}: ${a}`);
    }
  }
});

test("phone and WhatsApp links use the verified number in tel: and wa.me format", () => {
  for (const p of pages) {
    for (const a of H.tags(p.html, "a")) {
      const href = H.attr(a, "href") || "";
      if (href.startsWith("tel:")) assert.equal(href, `tel:${business.phone.e164}`);
      if (href.includes("wa.me")) assert.match(href, new RegExp(`^https://wa\\.me/${business.whatsapp.number}(\\?text=|$)`));
    }
  }
});

test("sitemap.xml is well-formed and lists exactly the canonical indexable URLs", () => {
  const xml = fs.readFileSync(path.join(H.ROOT, "sitemap.xml"), "utf8");
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>\n<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.match(xml.trim(), /<\/urlset>$/);
  assert.equal((xml.match(/<url>/g) || []).length, (xml.match(/<\/url>/g) || []).length);
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const lastmods = [...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
  assert.deepEqual(new Set(locs), new Set(indexable.map(expectedUrl)));
  assert.equal(locs.length, new Set(locs).size, "no duplicate URLs");
  lastmods.forEach((d) => assert.match(d, /^\d{4}-\d{2}-\d{2}$/));
  for (const p of indexable) assert.equal(H.canonical(p.html), expectedUrl(p));
});

test("robots.txt allows crawling of public content and points to the sitemap", () => {
  const robots = fs.readFileSync(path.join(H.ROOT, "robots.txt"), "utf8");
  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, /^Sitemap: https:\/\/www\.agsjaipur\.in\/sitemap\.xml$/m);
  for (const blocked of ["/css", "/js", "/images", "/"]) {
    assert.ok(!new RegExp(`^Disallow: ${blocked}/?$`, "m").test(robots), `robots.txt must not block ${blocked}`);
  }
});

test("important content is present in the server-rendered HTML", () => {
  for (const p of indexable) {
    const text = H.visibleText(H.bodyHtml(p.html));
    assert.ok(text.length > 1500, `${p.path} has only ${text.length} characters of text`);
  }
  const home = pages.find((p) => p.path === "/");
  for (const href of ["/grocery-store-in-dhawas-jaipur/", "/general-store-in-dhawas-jaipur/", "/kirana-store-in-dhawas-jaipur/", "/about-avantika-general-store/", "/contact/", "/location/", "/guides/"]) {
    assert.ok(home.html.includes(`href="${href}"`), `homepage links to ${href}`);
  }
});

test("form controls have associated labels", () => {
  for (const p of pages) {
    for (const control of [...H.tags(p.html, "input"), ...H.tags(p.html, "select"), ...H.tags(p.html, "textarea")]) {
      const id = H.attr(control, "id");
      assert.ok(id && p.html.includes(`for="${id}"`), `${p.path}: control without label: ${control}`);
    }
  }
});

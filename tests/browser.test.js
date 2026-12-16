/**
 * Rendered-page tests in headless Chromium (playwright-core):
 * console errors, crawlable content without interaction, mobile layout,
 * image loading, menu behaviour, basic accessibility and layout stability.
 *
 *   npm run test:browser
 *
 * Third-party requests (fonts, maps, Unsplash) are blocked so results are
 * deterministic and reflect only this site's code.
 */

const test = require("node:test");
const assert = require("node:assert/strict");
const { createServer } = require("./server");
const { launch } = require("./browser");
const H = require("./helpers");

const pages = H.loadPages();
const routes = pages.filter((p) => !p.noindex).map((p) => p.path);

let server;
let base;
let browser;

test.before(async () => {
  server = createServer().listen(0);
  base = `http://localhost:${server.address().port}`;
  browser = await launch();
});

test.after(async () => {
  await browser?.close();
  server?.close();
});

async function open(route, { width = 1280, height = 900, js = true } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, javaScriptEnabled: js, isMobile: width < 500, hasTouch: width < 500 });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && !/Failed to load resource/.test(m.text()) && errors.push(m.text()));
  page.on("requestfailed", (r) => r.url().startsWith(base) && errors.push(`failed: ${r.url()}`));
  page.on("response", (r) => r.url().startsWith(base) && r.status() >= 400 && errors.push(`${r.status()}: ${r.url()}`));
  await page.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
  const response = await page.goto(base + route, { waitUntil: "load" });
  return { context, page, errors, response };
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(300);
}

test("pages render without console errors or failed local requests", async () => {
  for (const route of routes) {
    const { context, page, errors, response } = await open(route);
    assert.equal(response.status(), 200, route);
    await scrollThrough(page);
    assert.deepEqual(errors, [], `${route}: ${errors.join("; ")}`);
    await context.close();
  }
});

test("main content and H1 are visible without JavaScript or interaction", async () => {
  for (const route of routes) {
    const { context, page } = await open(route, { js: false });
    const h1 = page.locator("h1");
    assert.equal(await h1.count(), 1, route);
    assert.ok(await h1.isVisible(), `${route}: h1 visible without JS`);
    const opacity = await page.evaluate(() => {
      // Gallery captions are hover-revealed on pointer devices (always shown on touch); the image alt carries the same text.
      const hidden = [...document.querySelectorAll("main *:not(.gallery__overlay)")].filter((el) => getComputedStyle(el).opacity === "0");
      return hidden.length;
    });
    assert.equal(opacity, 0, `${route}: ${opacity} elements are invisible without JS`);
    const textLength = await page.evaluate(() => document.querySelector("main").innerText.length);
    assert.ok(textLength > 1200, `${route}: only ${textLength} chars of visible text`);
    await context.close();
  }
});

test("mobile layout has no horizontal overflow and tap targets are large enough", async () => {
  for (const route of routes) {
    const { context, page } = await open(route, { width: 375, height: 812 });
    await scrollThrough(page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.ok(overflow <= 1, `${route}: horizontal overflow of ${overflow}px on mobile`);
    const small = await page.evaluate(() =>
      [...document.querySelectorAll(".btn, .float-btn, .nav__toggle")]
        .filter((el) => el.offsetParent !== null)
        .map((el) => ({ el: el.textContent.trim() || el.getAttribute("aria-label"), h: el.getBoundingClientRect().height, w: el.getBoundingClientRect().width }))
        .filter((r) => r.h < 44 || r.w < 44)
    );
    assert.deepEqual(small, [], `${route}: small tap targets ${JSON.stringify(small)}`);
    await context.close();
  }
});

test("mobile navigation opens, is keyboard-closable and exposes all main links", async () => {
  const { context, page } = await open("/", { width: 375, height: 812 });
  const toggle = page.locator("#navToggle");
  assert.equal(await toggle.getAttribute("aria-expanded"), "false");
  await toggle.click();
  assert.equal(await toggle.getAttribute("aria-expanded"), "true");
  const links = page.locator("#navOverlay a");
  assert.ok((await links.count()) >= 7);
  await links.first().waitFor({ state: "visible", timeout: 2000 });
  await links.nth(1).click({ trial: true });
  await page.keyboard.press("Escape");
  assert.equal(await toggle.getAttribute("aria-expanded"), "false");
  await context.close();
});

test("all local images load (WebP/AVIF sources resolve)", async () => {
  const { context, page } = await open("/", { width: 1280 });
  await scrollThrough(page);
  await page.waitForTimeout(500);
  const broken = await page.evaluate(() =>
    [...document.images].filter((img) => img.currentSrc.startsWith(location.origin) && (!img.complete || img.naturalWidth === 0)).map((img) => img.currentSrc)
  );
  assert.deepEqual(broken, []);
  await context.close();
});

test("open-status badge and enquiry form work", async () => {
  const { context, page } = await open("/contact/");
  const status = page.locator("[data-open-status]").first();
  assert.ok(await status.isVisible());
  assert.match(await status.innerText(), /^(Open now|Closed now)/);

  await page.evaluate(() => {
    window.open = (url) => {
      window.__opened = url;
      return {};
    };
  });
  await page.fill("#enq-name", "Test Customer");
  await page.fill("#enq-message", "Do you have atta today?");
  await page.click(".enquiry-form button[type=submit]");
  const url = await page.evaluate(() => window.__opened);
  assert.match(decodeURIComponent(url), /^https:\/\/wa\.me\/917992464636\?text=.*Test Customer.*Do you have atta today\?/s);
  await context.close();
});

test("conversion events reach the GA4 dataLayer when an ID is configured", async () => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  await page.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
  // Test-only ID injected in memory; the committed build ships without any GA4 ID.
  await page.route(`${base}/contact/`, async (r) => {
    const res = await r.fetch();
    r.fulfill({ response: res, body: (await res.text()).replace("<body", '<body data-ga4="G-TEST00000"') });
  });
  await page.goto(`${base}/contact/`);
  await page.evaluate(() => {
    document.addEventListener("click", (e) => e.target.closest("a") && e.preventDefault());
    window.open = () => ({});
  });
  for (const track of ["phone_click", "whatsapp_click", "directions_click"]) {
    await page.locator(`main [data-track="${track}"]`).first().click();
  }
  await page.fill("#enq-name", "Test");
  await page.fill("#enq-message", "Stock check");
  await page.click(".enquiry-form button[type=submit]");
  const events = await page.evaluate(() =>
    window.dataLayer.filter((args) => args[0] === "event").map((args) => ({ name: args[1], params: args[2] }))
  );
  assert.deepEqual(events.map((e) => e.name), ["phone_click", "whatsapp_click", "directions_click", "enquiry_form_submit"]);
  assert.equal(events[0].params.page_path, "/contact/");
  assert.match(events[0].params.link_url, /^tel:\+917992464636$/);
  assert.ok(events[0].params.link_text.length > 0);
  assert.ok(events[3].params.topic);
  await context.close();
});

test("sitemap.xml parses as XML in the browser", async () => {
  const { context, page } = await open("/sitemap.xml");
  const result = await page.evaluate(async () => {
    const text = await (await fetch("/sitemap.xml")).text();
    const doc = new DOMParser().parseFromString(text, "application/xml");
    return { error: !!doc.querySelector("parsererror"), urls: doc.getElementsByTagName("url").length };
  });
  assert.equal(result.error, false);
  assert.ok(result.urls >= 10);
  await context.close();
});

test("basic accessibility: names, labels, landmarks and colour contrast", async () => {
  for (const route of routes) {
    const { context, page } = await open(route);
    await scrollThrough(page);
    const issues = await page.evaluate(() => {
      const out = [];
      const name = (el) => (el.getAttribute("aria-label") || el.innerText || el.title || "").trim();
      document.querySelectorAll("a[href], button").forEach((el) => {
        if (el.offsetParent !== null && !name(el)) out.push(`no accessible name: ${el.outerHTML.slice(0, 80)}`);
      });
      document.querySelectorAll("img").forEach((img) => {
        if (!img.hasAttribute("alt")) out.push(`img without alt: ${img.src}`);
      });
      document.querySelectorAll("iframe").forEach((f) => {
        if (!f.title) out.push("iframe without title");
      });
      if (!document.querySelector("main")) out.push("no <main> landmark");
      if (!document.querySelector("header nav, nav[aria-label]")) out.push("no navigation landmark");

      const parse = (c) => {
        const m = c.match(/rgba?\(([^)]+)\)/);
        if (!m) return null;
        const [r, g, b, a = 1] = m[1].split(",").map((v) => parseFloat(v));
        return { r, g, b, a };
      };
      const blend = (top, bottom) => ({
        r: top.r * top.a + bottom.r * (1 - top.a),
        g: top.g * top.a + bottom.g * (1 - top.a),
        b: top.b * top.a + bottom.b * (1 - top.a),
        a: 1,
      });
      const lum = ({ r, g, b }) => {
        const f = (v) => {
          v /= 255;
          return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
        };
        return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
      };
      const background = (el) => {
        const layers = [];
        for (let n = el; n; n = n.parentElement) {
          const cs = getComputedStyle(n);
          if (cs.backgroundImage !== "none" && !/gradient/.test(cs.backgroundImage)) return null;
          const c = parse(cs.backgroundColor);
          if (c && c.a > 0) {
            layers.push(c);
            if (c.a === 1) break;
          }
        }
        return layers.reduceRight((acc, layer) => blend(layer, acc), { r: 255, g: 255, b: 255, a: 1 });
      };

      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const seen = new Set();
      while (walker.nextNode()) {
        const el = walker.currentNode.parentElement;
        if (!walker.currentNode.textContent.trim() || seen.has(el) || el.offsetParent === null) continue;
        if (el.closest(".hero__bg, .gallery__overlay, [aria-hidden=true], .sr-only, .skip-link, .about__image-wrapper")) continue;
        seen.add(el);
        const cs = getComputedStyle(el);
        if (parseFloat(cs.opacity) < 1) continue;
        const fg = parse(cs.color);
        const bg = background(el);
        if (!fg || !bg) continue;
        const color = fg.a < 1 ? blend(fg, bg) : fg;
        const [l1, l2] = [lum(color), lum(bg)].sort((a, b) => b - a);
        const ratio = (l1 + 0.05) / (l2 + 0.05);
        const size = parseFloat(cs.fontSize);
        const large = size >= 24 || (size >= 18.66 && parseInt(cs.fontWeight, 10) >= 700);
        if (ratio < (large ? 3 : 4.5)) out.push(`contrast ${ratio.toFixed(2)} "${el.textContent.trim().slice(0, 40)}"`);
      }
      return out;
    });
    assert.deepEqual(issues, [], `${route}: ${issues.join(" | ")}`);
    await context.close();
  }
});

test("layout stability: CLS stays under 0.1 during load and scroll", async () => {
  for (const route of ["/", "/grocery-store-in-dhawas-jaipur/", "/guides/monthly-grocery-checklist/"]) {
    const { context, page } = await open(route, { width: 375, height: 812 });
    await page.evaluate(() => {
      window.__cls = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    await scrollThrough(page);
    const cls = await page.evaluate(() => window.__cls);
    assert.ok(cls < 0.1, `${route}: CLS ${cls.toFixed(3)}`);
    await context.close();
  }
});

test("page weight: HTML, CSS and JS stay lightweight", async () => {
  const { context, page } = await open("/");
  const sizes = await page.evaluate(() =>
    performance.getEntriesByType("resource").concat(performance.getEntriesByType("navigation"))
      .filter((e) => e.name.startsWith(location.origin) && /(\.css|\.js|\/)(\?|$)/.test(e.name))
      .map((e) => ({ url: e.name.replace(location.origin, ""), kb: e.decodedBodySize / 1024 }))
  );
  for (const s of sizes) assert.ok(s.kb < 120, `${s.url} is ${s.kb.toFixed(1)} KB`);
  await context.close();
});

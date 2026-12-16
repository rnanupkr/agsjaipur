#!/usr/bin/env node
/** Visual check: node scripts/screenshot.js /path/ [width] [outfile] — full-page screenshot via the local server. */

const { createServer } = require("../tests/server");
const { launch } = require("../tests/browser");

(async () => {
  const [route = "/", width = "1280", out = "/tmp/ags-shot.png"] = process.argv.slice(2);
  const server = createServer().listen(0);
  const port = server.address().port;
  const browser = await launch();
  const page = await browser.newPage({ viewport: { width: Number(width), height: 900 }, deviceScaleFactor: 1 });
  page.on("console", (m) => m.type() === "error" && console.log("console error:", m.text()));
  await page.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
  await page.goto(`http://localhost:${port}${route}`, { waitUntil: "load" });
  await page.evaluate(() => document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale").forEach((e) => e.classList.add("visible")));
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);
  const slices = Number(process.env.SLICES || 0);
  if (slices) {
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    const step = Math.ceil(height / slices);
    for (let i = 0; i < slices; i++) {
      const file = out.replace(/\.png$/, `-${i + 1}.png`);
      await page.screenshot({ path: file, fullPage: true, clip: { x: 0, y: i * step, width: Number(width), height: Math.min(step, height - i * step) } });
      console.log(file);
    }
  } else {
    await page.screenshot({ path: out, fullPage: true });
  }
  await browser.close();
  server.close();
  console.log(out);
})();

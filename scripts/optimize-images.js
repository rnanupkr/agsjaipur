#!/usr/bin/env node
/**
 * Generates optimised image variants (macOS: sips + cwebp + avifenc).
 *
 *   npm run images
 *
 * - Gallery JPEGs  -> 450w/900w WebP + AVIF
 * - Logo           -> small nav logo (PNG + WebP, 1x/2x), favicons, PWA icons
 * - Social image   -> 1200×630 JPEG for Open Graph / Twitter cards
 *
 * Outputs are committed, so this only needs re-running when source images change.
 */

const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const IMG = path.join(ROOT, "images");
const ICONS = path.join(IMG, "icons");
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "ags-img-"));

const run = (cmd, args) => execFileSync(cmd, args, { stdio: ["ignore", "ignore", "inherit"] });
const sips = (...args) => run("sips", args);
const webp = (src, out, q = 78) => run("cwebp", ["-quiet", "-q", String(q), "-m", "6", src, "-o", out]);
const avif = (src, out) => run("avifenc", ["-q", "55", "-s", "6", src, out]);

fs.mkdirSync(ICONS, { recursive: true });

const GALLERY = ["gallery-grocery", "gallery-shelves", "gallery-dairy", "gallery-personal-care", "gallery-snacks", "gallery-essentials"];

for (const name of GALLERY) {
  const src = path.join(IMG, `${name}.jpg`);
  const small = path.join(TMP, `${name}-450.jpg`);
  sips("--resampleWidth", "450", src, "--out", small);
  webp(src, path.join(IMG, `${name}.webp`));
  webp(small, path.join(IMG, `${name}-450.webp`));
  avif(src, path.join(IMG, `${name}.avif`));
  avif(small, path.join(IMG, `${name}-450.avif`));
  console.log(`  ✓ ${name} (webp, avif × 2 sizes)`);
}

const logo = path.join(IMG, "logo.png");

/* Nav logo shown at 46px tall (aspect 634:490). */
sips("--resampleHeight", "46", logo, "--out", path.join(IMG, "logo-nav.png"));
sips("--resampleHeight", "92", logo, "--out", path.join(IMG, "logo-nav@2x.png"));
webp(path.join(IMG, "logo-nav.png"), path.join(IMG, "logo-nav.webp"), 90);
webp(path.join(IMG, "logo-nav@2x.png"), path.join(IMG, "logo-nav@2x.webp"), 90);
console.log("  ✓ nav logo");

/* Square icons: pad the logo onto a white square, then resize. */
const square = path.join(TMP, "logo-square.png");
sips("--padToHeightWidth", "700", "700", "--padColor", "FFFFFF", logo, "--out", square);
for (const [file, size] of [
  ["icon-512.png", 512],
  ["icon-192.png", 192],
  ["apple-touch-icon.png", 180],
]) {
  sips("-z", String(size), String(size), square, "--out", path.join(ICONS, file));
}
const fav32 = path.join(TMP, "favicon-32.png");
sips("-z", "32", "32", square, "--out", fav32);
sips("-s", "format", "ico", fav32, "--out", path.join(ROOT, "favicon.ico"));
console.log("  ✓ favicon.ico + PWA icons");

/* Open Graph image: logo centred on a white 1200×630 canvas. */
const ogLogo = path.join(TMP, "og-logo.png");
sips("--resampleHeight", "520", logo, "--out", ogLogo);
const ogPng = path.join(TMP, "og.png");
sips("--padToHeightWidth", "630", "1200", "--padColor", "FFFFFF", ogLogo, "--out", ogPng);
sips("-s", "format", "jpeg", "-s", "formatOptions", "85", ogPng, "--out", path.join(IMG, "og-avantika-general-store.jpg"));
console.log("  ✓ og-avantika-general-store.jpg (1200×630)");

fs.rmSync(TMP, { recursive: true, force: true });

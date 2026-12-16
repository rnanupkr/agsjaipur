/** Lightweight HTML inspection helpers for the static SEO test suite (no dependencies). */

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const ORIGIN = "https://www.agsjaipur.in";

function loadPages() {
  const { PAGE_MODULES } = require("../src/build");
  return PAGE_MODULES.map((m) => {
    const page = require(`../src/pages/${m}`);
    const file = page.output
      ? path.join(ROOT, page.output)
      : page.path === "/"
        ? path.join(ROOT, "index.html")
        : path.join(ROOT, page.path.replace(/^\/|\/$/g, ""), "index.html");
    return { ...page, file, html: fs.readFileSync(file, "utf8") };
  });
}

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"));
  return m ? decode(m[1]) : null;
};

const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, "gi")) || [];

const metaContent = (html, key, value) => {
  const tag = tags(html, "meta").find((t) => attr(t, key) === value);
  return tag ? attr(tag, "content") : null;
};

const title = (html) => {
  const m = html.match(/<title>([\s\S]*?)<\/title>/i);
  return m ? decode(m[1].trim()) : null;
};

const canonical = (html) => {
  const tag = tags(html, "link").find((t) => attr(t, "rel") === "canonical");
  return tag ? attr(tag, "href") : null;
};

function headings(html) {
  const out = [];
  const re = /<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi;
  let m;
  while ((m = re.exec(html))) out.push({ level: Number(m[1]), text: visibleText(m[2]) });
  return out;
}

function jsonLd(html) {
  const out = [];
  const re = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) out.push(JSON.parse(m[1]));
  return out;
}

function bodyHtml(html) {
  const m = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  return m ? m[1] : "";
}

function visibleText(html) {
  return decode(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
      .replace(/<[^>]+>/g, " ")
  )
    .replace(/\s+/g, " ")
    .trim();
}

function resolveInternal(href) {
  const clean = href.split("#")[0].split("?")[0];
  if (!clean) return null;
  let file = path.join(ROOT, decodeURIComponent(clean));
  if (clean.endsWith("/")) file = path.join(file, "index.html");
  return file;
}

module.exports = { ROOT, ORIGIN, loadPages, attr, tags, metaContent, title, canonical, headings, jsonLd, bodyHtml, visibleText, resolveInternal, decode };

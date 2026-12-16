/** Launches Chromium via playwright-core, falling back to locally cached / system browsers. */

const fs = require("fs");
const os = require("os");
const path = require("path");
const { chromium } = require("playwright-core");

function candidates() {
  const cache = path.join(os.homedir(), "Library", "Caches", "ms-playwright");
  const list = [process.env.CHROMIUM_PATH];
  try {
    list.push(chromium.executablePath());
  } catch (_) {
    /* not installed in the default location */
  }
  if (fs.existsSync(cache)) {
    for (const dir of fs.readdirSync(cache).sort().reverse()) {
      if (dir.startsWith("chromium_headless_shell-")) {
        for (const arch of ["chrome-headless-shell-mac-arm64", "chrome-headless-shell-mac-x64", "chrome-headless-shell-linux64"]) {
          list.push(path.join(cache, dir, arch, "chrome-headless-shell"));
        }
      }
    }
  }
  list.push("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium");
  return list.filter((p) => p && fs.existsSync(p));
}

async function launch() {
  const [executablePath] = candidates();
  if (!executablePath) throw new Error("No Chromium found. Run `npx playwright install chromium-headless-shell` or set CHROMIUM_PATH.");
  return chromium.launch({ executablePath, headless: true });
}

module.exports = { launch };

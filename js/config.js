/**
 * Host configuration loader
 * Reads host.cfg at runtime and updates all POS portal links
 */

const POS_FALLBACK_URL = "http://localhost:6003/login";
const POS_PORT = 6003;
const POS_PATH = "/login";

/**
 * Parse host.cfg content into a key-value map
 * @param {string} text - Raw config file content
 * @returns {Record<string, string>}
 */
function parseHostConfig(text) {
  const config = {};
  const lines = text.split("\n");

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;

    const key = trimmed.slice(0, eqIndex).trim();
    const value = trimmed.slice(eqIndex + 1).trim();
    if (key && value) {
      config[key] = value;
    }
  }

  return config;
}

/**
 * Build POS portal URL from host value
 * @param {string} host
 * @returns {string}
 */
function buildPosUrl(host) {
  return `http://${host}:${POS_PORT}${POS_PATH}`;
}

/**
 * Apply URL to all elements with class "pos-link"
 * @param {string} url
 */
function updatePosLinks(url) {
  const links = document.querySelectorAll(".pos-link");
  links.forEach((link) => {
    link.href = url;
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "nofollow noopener noreferrer");
  });
}

/**
 * Load host configuration and update POS portal links
 * @returns {Promise<string>} Resolved portal URL
 */
async function loadHostConfig() {
  let portalUrl = POS_FALLBACK_URL;

  try {
    const response = await fetch("/host.cfg");

    if (!response.ok) {
      throw new Error(`Failed to load host.cfg: ${response.status}`);
    }

    const text = await response.text();
    const config = parseHostConfig(text);

    if (config.HOST) {
      portalUrl = buildPosUrl(config.HOST);
    }
  } catch (error) {
    console.warn("Using fallback POS portal URL:", error.message);
  }

  updatePosLinks(portalUrl);
  return portalUrl;
}

/* Export for module usage if needed */
if (typeof window !== "undefined") {
  window.loadHostConfig = loadHostConfig;
}

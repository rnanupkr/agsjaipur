/**
 * Main entry point — initializes all modules
 */

(function () {
  "use strict";

  /** Loading screen handler */
  function hideLoader() {
    const loader = document.getElementById("loader");
    const body = document.body;

    if (loader) {
      loader.classList.add("hidden");
    }
    body.classList.remove("loading");
  }

  const body = document.body;

  /** Initialize application */
  async function init() {
    body.classList.add("loading");

    /* Load POS portal configuration */
    if (typeof loadHostConfig === "function") {
      await loadHostConfig();
    }

    /* Hide loader after minimum display time for premium feel */
    const minLoadTime = window.matchMedia("(max-width: 768px)").matches ? 700 : 1000;
    const startTime = performance.now();

    window.addEventListener("load", () => {
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, minLoadTime - elapsed);
      setTimeout(hideLoader, remaining);
    });

    /* Fallback if load event already fired */
    if (document.readyState === "complete") {
      setTimeout(hideLoader, minLoadTime);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

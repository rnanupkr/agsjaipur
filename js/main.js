/**
 * Main entry point — loads the POS portal link configuration
 */

(function () {
  "use strict";

  if (typeof loadHostConfig === "function") {
    loadHostConfig();
  }
})();

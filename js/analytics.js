/**
 * Google Analytics 4 + conversion events.
 * Only active when the build sets <body data-ga4="G-XXXX"> (GA4_MEASUREMENT_ID env var).
 * Tracked: phone_click, whatsapp_click, directions_click, review_click, enquiry_form_submit.
 */

(function () {
  "use strict";

  const id = document.body.dataset.ga4;
  if (!id) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id);

  function send(name, params) {
    window.gtag("event", name, Object.assign({ page_path: location.pathname }, params));
  }

  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-track]");
    if (!link) return;
    send(link.dataset.track, {
      link_url: link.href || "",
      link_text: (link.getAttribute("aria-label") || link.textContent || "").trim().slice(0, 100),
    });
  });

  document.addEventListener("ags:track", (e) => send(e.detail.name, e.detail.params || {}));
})();

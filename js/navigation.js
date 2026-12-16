/**
 * Navigation — sticky header, mobile menu, smooth scroll for in-page links
 */

(function () {
  "use strict";

  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const overlay = document.getElementById("navOverlay");

  if (!nav) return;

  function setMenuOpen(isOpen) {
    toggle?.classList.toggle("active", isOpen);
    overlay?.classList.toggle("open", isOpen);
    toggle?.setAttribute("aria-expanded", String(isOpen));
    toggle?.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  function handleNavScroll() {
    nav.classList.toggle("nav--scrolled", window.scrollY > 20);
  }

  function closeMobileNav() {
    setMenuOpen(false);
  }

  function handleSmoothScroll(e) {
    const href = this.getAttribute("href");
    if (!href || !href.startsWith("#") || href.length < 2) return;

    const target = document.getElementById(href.slice(1));
    if (!target) return;

    e.preventDefault();
    closeMobileNav();

    const top = target.getBoundingClientRect().top + window.scrollY - nav.offsetHeight - 8;
    window.scrollTo({ top, behavior: "smooth" });
    history.replaceState(null, "", href);
  }

  window.addEventListener("scroll", handleNavScroll, { passive: true });

  toggle?.addEventListener("click", () => setMenuOpen(!overlay?.classList.contains("open")));

  overlay?.addEventListener("click", (e) => {
    if (e.target === overlay || e.target.closest("a")) closeMobileNav();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay?.classList.contains("open")) {
      closeMobileNav();
      toggle?.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) closeMobileNav();
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener("click", handleSmoothScroll));

  handleNavScroll();
})();

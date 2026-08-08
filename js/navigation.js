/**
 * Navigation — sticky header, mobile menu, smooth scroll
 */

(function () {
  "use strict";

  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const overlay = document.getElementById("navOverlay");
  const navLinks = document.querySelectorAll(".nav__link, .nav__overlay .nav__link");
  const sections = document.querySelectorAll("section[id]");

  if (!nav) return;

  function setMenuOpen(isOpen) {
    toggle?.classList.toggle("active", isOpen);
    overlay?.classList.toggle("open", isOpen);
    toggle?.setAttribute("aria-expanded", String(isOpen));
    toggle?.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    overlay?.setAttribute("aria-hidden", String(!isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  function handleNavScroll() {
    nav.classList.toggle("nav--scrolled", window.scrollY > 20);
  }

  function updateActiveLink() {
    const scrollPos = window.scrollY + nav.offsetHeight + 80;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  function toggleMobileNav() {
    setMenuOpen(!overlay?.classList.contains("open"));
  }

  function closeMobileNav() {
    setMenuOpen(false);
  }

  function handleSmoothScroll(e) {
    const href = this.getAttribute("href");
    if (!href || !href.startsWith("#")) return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    closeMobileNav();

    const top = target.getBoundingClientRect().top + window.scrollY - nav.offsetHeight - 8;
    window.scrollTo({ top, behavior: "smooth" });
  }

  window.addEventListener("scroll", () => {
    handleNavScroll();
    updateActiveLink();
  }, { passive: true });

  toggle?.addEventListener("click", toggleMobileNav);

  overlay?.addEventListener("click", (e) => {
    if (e.target === overlay) closeMobileNav();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMobileNav();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) closeMobileNav();
  });

  navLinks.forEach((link) => link.addEventListener("click", handleSmoothScroll));

  handleNavScroll();
  updateActiveLink();
})();

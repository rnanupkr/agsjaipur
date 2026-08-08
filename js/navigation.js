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
    toggle?.classList.toggle("active");
    overlay?.classList.toggle("open");
    document.body.style.overflow = overlay?.classList.contains("open") ? "hidden" : "";
  }

  function closeMobileNav() {
    toggle?.classList.remove("active");
    overlay?.classList.remove("open");
    document.body.style.overflow = "";
  }

  function handleSmoothScroll(e) {
    const href = this.getAttribute("href");
    if (!href || !href.startsWith("#")) return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    closeMobileNav();

    const top = target.getBoundingClientRect().top + window.scrollY - nav.offsetHeight;
    window.scrollTo({ top, behavior: "smooth" });
  }

  window.addEventListener("scroll", () => {
    handleNavScroll();
    updateActiveLink();
  }, { passive: true });

  toggle?.addEventListener("click", toggleMobileNav);
  navLinks.forEach((link) => link.addEventListener("click", handleSmoothScroll));

  handleNavScroll();
  updateActiveLink();
})();

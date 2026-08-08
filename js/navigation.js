/**
 * Navigation module — sticky header, mobile menu, smooth scroll, active links
 */

(function () {
  "use strict";

  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const overlay = document.getElementById("navOverlay");
  const navLinks = document.querySelectorAll(".nav__link, .nav__overlay .nav__link");
  const sections = document.querySelectorAll("section[id]");

  if (!nav) return;

  /** Toggle transparent vs solid nav based on scroll position */
  function handleNavScroll() {
    const heroHeight = document.getElementById("home")?.offsetHeight || 600;
    const scrollY = window.scrollY;

    if (scrollY > heroHeight - nav.offsetHeight) {
      nav.classList.remove("nav--transparent");
      nav.classList.add("nav--solid");
    } else {
      nav.classList.add("nav--transparent");
      nav.classList.remove("nav--solid");
    }
  }

  /** Highlight active nav link based on visible section */
  function updateActiveLink() {
    const scrollPos = window.scrollY + nav.offsetHeight + 100;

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

  /** Open/close mobile navigation */
  function toggleMobileNav() {
    toggle?.classList.toggle("active");
    overlay?.classList.toggle("open");
    document.body.style.overflow = overlay?.classList.contains("open") ? "hidden" : "";
  }

  /** Close mobile nav */
  function closeMobileNav() {
    toggle?.classList.remove("active");
    overlay?.classList.remove("open");
    document.body.style.overflow = "";
  }

  /** Smooth scroll to anchor targets */
  function handleSmoothScroll(e) {
    const href = this.getAttribute("href");
    if (!href || !href.startsWith("#")) return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    closeMobileNav();

    const offset = nav.offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({ top, behavior: "smooth" });
  }

  /* Event listeners */
  window.addEventListener("scroll", () => {
    handleNavScroll();
    updateActiveLink();
  }, { passive: true });

  toggle?.addEventListener("click", toggleMobileNav);

  navLinks.forEach((link) => {
    link.addEventListener("click", handleSmoothScroll);
  });

  /* Initial state */
  handleNavScroll();
  updateActiveLink();
})();

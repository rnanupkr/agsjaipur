/**
 * Animations module — Intersection Observer, parallax, ripple effects
 */

(function () {
  "use strict";

  /* Intersection Observer for scroll reveal animations */
  const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-scale"
  );

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* Hero text animation on load — panel uses Intersection Observer reveal-scale */
  const heroPanel = document.querySelector(".hero__panel");
  if (heroPanel) {
    requestAnimationFrame(() => heroPanel.classList.add("visible"));
  }

  /* Parallax effect on hero background */
  const heroBg = document.querySelector(".hero__bg-image");
  const hero = document.getElementById("home");

  if (heroBg && hero) {
    window.addEventListener(
      "scroll",
      () => {
        const scrolled = window.scrollY;
        const heroHeight = hero.offsetHeight;

        if (scrolled <= heroHeight) {
          const scale = 1.1 + scrolled * 0.0002;
          const translateY = scrolled * 0.4;
          heroBg.style.transform = `scale(${scale}) translateY(${translateY}px)`;
        }
      },
      { passive: true }
    );
  }

  /* Button ripple effect */
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.classList.add("ripple");

      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

      this.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    });
  });

  /* Floating action buttons visibility */
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const fabCall = document.getElementById("fabCall");
  const fabWhatsapp = document.getElementById("fabWhatsapp");

  function updateFabVisibility() {
    const show = window.scrollY > 400;

    scrollTopBtn?.classList.toggle("visible", show);
    fabCall?.classList.toggle("visible", true);
    fabWhatsapp?.classList.toggle("visible", true);
  }

  window.addEventListener("scroll", updateFabVisibility, { passive: true });
  updateFabVisibility();

  scrollTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* Lazy load images with native loading="lazy" fallback observer */
  const lazyImages = document.querySelectorAll("img[data-src]");

  if (lazyImages.length > 0 && "IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute("data-src");
            imageObserver.unobserve(img);
          }
        });
      },
      { rootMargin: "200px" }
    );

    lazyImages.forEach((img) => imageObserver.observe(img));
  }
})();

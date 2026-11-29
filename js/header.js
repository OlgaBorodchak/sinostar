import { reduceMotion } from "./utils.js";

const HEADER_BLUR = "saturate(180%) blur(20px)";

export function initHeader({ blurHeader = false } = {}) {
  const header = document.querySelector("header");
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector(".nav-mobile-wrapper");
  const mobileLinks = document.querySelectorAll(".nav-item-mobile");

  const menuAnimation = gsap
    .timeline({ paused: true, reversed: true })
    .from(mobileMenu, {
      xPercent: -100,
      duration: reduceMotion ? 0 : 0.8,
      ease: "power2.out",
    });

  function setMenuOpen(isOpen) {
    menuToggle.classList.toggle("open-btn", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Schließen" : "Menü");
    menuToggle.setAttribute("aria-expanded", isOpen);
    mobileMenu.toggleAttribute("inert", !isOpen);
    isOpen ? menuAnimation.play() : menuAnimation.reverse();

    if (blurHeader) {
      const filter = isOpen ? "none" : HEADER_BLUR;
      header.style.backdropFilter = filter;
      header.style.webkitBackdropFilter = filter;
    }
  }

  menuToggle.addEventListener("click", () => {
    setMenuOpen(!menuToggle.classList.contains("open-btn"));
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  function updateHeaderPadding() {
    header.style.paddingBlock = window.scrollY > 100 ? "1.5em" : "2em";
  }

  window.addEventListener("scroll", updateHeaderPadding, { passive: true });
}

import { addHoverOrTap, rotateVisible } from "./utils.js";

const ARROW_SHIFT = [
  ["(min-width: 1200px)", 160],
  ["(min-width: 861px) and (max-width: 1199px)", 140],
  ["(max-width: 860px)", 100],
];

function initItemFive() {
  const link = document.querySelector(".item-5-title");
  const zoom = gsap.timeline({ paused: true });

  zoom.to(".item-5 img", {
    scale: 1.4,
    transformOrigin: "left 100%",
    duration: 0.6,
    ease: "none",
  });

  const mm = gsap.matchMedia();
  ARROW_SHIFT.forEach(([query, x]) => {
    mm.add(query, () => {
      zoom.to(".item-5-text-container svg", { x, duration: 0.6, ease: "none" }, "<");
    });
  });

  link.addEventListener("mouseenter", () => zoom.play());
  link.addEventListener("mouseleave", () => zoom.reverse());
}

function initItemThirteen() {
  const reveal = gsap
    .timeline({ paused: true })
    .fromTo(".item-13-title", { y: 100 }, { autoAlpha: 1, y: 0 })
    .fromTo(".item-13-title span", { y: 200 }, { y: 0, duration: 1 })
    .fromTo(".item-13-title img", { y: 200 }, { y: 4, duration: 1 });

  addHoverOrTap(document.querySelector(".item-13"), reveal);
}

function initItemFifteen() {
  const zoom = gsap
    .timeline({ paused: true })
    .to(".zoom-item-15", { scale: 1.3, duration: 1 })
    .fromTo(".item-15-icon", { y: 100 }, { autoAlpha: 1, y: 0 });

  addHoverOrTap(document.querySelector(".item-15"), zoom);
}

export function initGallery() {
  initItemFive();
  rotateVisible(document.querySelectorAll(".item-10-img"), 2000);
  initItemThirteen();
  initItemFifteen();
}

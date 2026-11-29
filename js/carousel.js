import { reduceMotion } from "./utils.js";

export function initCarousel() {
  new Swiper(".swiper-carousel", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    spaceBetween: 100,
    initialSlide: 2,
    speed: reduceMotion ? 0 : 300,
    coverflowEffect: { rotate: 0, stretch: 0, depth: 100, modifier: 2.5 },
    keyboard: { enabled: true },
    pagination: { el: ".swiper-pagination-dots", clickable: true },
    navigation: { nextEl: ".swiper-btn-next", prevEl: ".swiper-btn-prev" },
    breakpoints: {
      320: { spaceBetween: 40 },
      480: { spaceBetween: 80 },
    },
  });
}

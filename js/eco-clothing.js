import { canHover, reduceMotion, rotateVisible } from "./utils.js";

function initEcoVideo() {
  const video = document.querySelector(".eco-clothing-video");
  const playButton = document.querySelector(".eco-clothing-video-btn");

  const play = () => {
    video.play().catch(() => {});
    playButton.style.display = "none";
  };

  const pause = () => {
    video.pause();
    playButton.style.display = "block";
  };

  playButton.style.display = video.paused ? "block" : "none";

  if (canHover) {
    video.addEventListener("mouseenter", play);
    video.addEventListener("mouseleave", pause);
  } else {
    playButton.addEventListener("click", play);
    video.addEventListener("click", () => (video.paused ? play() : pause()));
  }
}

export function initEcoClothing() {
  rotateVisible(document.querySelectorAll(".hoody-img"), 1000);

  if (!reduceMotion) {
    gsap.to(".circular-text", { rotation: 360, duration: 9, repeat: -1, ease: "none" });
  }

  initEcoVideo();
}

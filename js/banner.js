import { reduceMotion } from "./utils.js";

const VIDEO_GAP = 16;

export function initBanner() {
  const header = document.querySelector("header");
  const video = document.querySelector(".welcome-video");
  const animatedText = document.querySelector(".animated-text");

  const bannerPaddingTop = () =>
    Math.max(0, header.offsetHeight + VIDEO_GAP - video.offsetHeight * 0.2) + "px";

  const videoEndState = { scaleX: 0.9, scaleY: 0.9, yPercent: 15, borderRadius: "2em" };
  const bannerEndState = { paddingTop: bannerPaddingTop, paddingBottom: "10%" };

  if (reduceMotion) {
    gsap.set(animatedText, { display: "none" });
    gsap.set(header, { opacity: 1 });
    gsap.set(video, videoEndState);
    gsap.set(".banner", bannerEndState);
    video.removeAttribute("autoplay");
    video.pause();
    return;
  }

  gsap
    .timeline()
    .to(animatedText, {
      scale: 100,
      xPercent: -240,
      opacity: 0,
      transformOrigin: "center center",
      delay: 3,
      duration: 4,
      ease: "expo.in",
      onComplete: () => (animatedText.style.display = "none"),
    })
    .to(header, { opacity: 1, duration: 2 }, ">")
    .to(video, { ...videoEndState, duration: 2, ease: "power1.inOut" }, ">")
    .to(".banner", { ...bannerEndState, duration: 2, ease: "none" }, "<");
}

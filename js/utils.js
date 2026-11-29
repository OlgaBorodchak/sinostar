export const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const canHover = window.matchMedia("(hover: hover)").matches;

export function addHoverOrTap(element, timeline) {
  if (canHover) {
    element.addEventListener("mouseenter", () => timeline.play());
    element.addEventListener("mouseleave", () => timeline.reverse());
  } else {
    element.addEventListener("click", () =>
      timeline.progress() > 0 && !timeline.reversed() ? timeline.reverse() : timeline.play()
    );
  }
}

export function rotateVisible(images, interval) {
  if (reduceMotion || images.length < 2) return;

  let index = [...images].findIndex((image) => image.classList.contains("is-visible"));

  setInterval(() => {
    images[index].classList.remove("is-visible");
    index = (index + 1) % images.length;
    images[index].classList.add("is-visible");
  }, interval);
}

export function initVideos() {
  const playButtons = document.querySelectorAll(".video-play-btn");
  const closeButtons = document.querySelectorAll(".video-close-btn");
  const players = document.querySelectorAll(".video-player");
  const videos = [...players].map((player) => player.querySelector(".video"));

  function updateLabel(index) {
    playButtons[index].setAttribute(
      "aria-label",
      videos[index].paused ? "Video abspielen" : "Video pausieren"
    );
  }

  function hide(index) {
    videos[index].pause();
    players[index].style.display = "none";
    playButtons[index].style.display = "block";
    updateLabel(index);
  }

  function show(index) {
    videos.forEach((_, other) => other !== index && hide(other));
    playButtons[index].style.display = "none";
    players[index].style.display = "block";
    videos[index].play().catch(() => {});
    updateLabel(index);
  }

  playButtons.forEach((button, index) => {
    button.addEventListener("click", () => show(index));
    closeButtons[index].addEventListener("click", () => hide(index));
    videos[index].addEventListener("ended", () => hide(index));
    updateLabel(index);
  });
}

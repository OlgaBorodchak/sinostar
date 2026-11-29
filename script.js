document.addEventListener("DOMContentLoaded", function () {
  // Nutzer, die in ihrem System "Bewegung reduzieren" eingestellt haben
  // (Windows: Animationseffekte aus, macOS/iOS: Bewegung reduzieren),
  // sehen die Seite ohne automatische Animationen.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover)").matches;

  function addHoverOrTap(element, timeline) {
    if (canHover) {
      element.addEventListener("mouseenter", () => timeline.play());
      element.addEventListener("mouseleave", () => timeline.reverse());
    } else {
      element.addEventListener("click", () =>
        timeline.progress() > 0 && !timeline.reversed() ? timeline.reverse() : timeline.play()
      );
    }
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const navMobile = document.querySelector(".nav-mobile-wrapper");
  const navItems = document.querySelectorAll(".nav-item-mobile");
  const header = document.querySelector("header");

  const navMobileAnimation = gsap
    .timeline({ paused: true, reversed: true })
    .from(".nav-mobile-wrapper", {
      xPercent: -100,
      duration: reduceMotion ? 0 : 0.8,
      ease: "power2.out",
    });

  function menuIn() {
    navMobileAnimation.reversed()
      ? navMobileAnimation.play()
      : navMobileAnimation.reverse();
  }

  function updateBackdropFilter() {
    const currentFilter = getComputedStyle(header).backdropFilter;
    const newFilter =
      currentFilter === "none" ? "saturate(180%) blur(20px)" : "none";

    header.style.backdropFilter = newFilter;
    header.style.webkitBackdropFilter = newFilter;
  }

  function updateAriaAttributes() {
    const isMenuOpen = menuToggle.classList.contains("open-btn");
    menuToggle.setAttribute("aria-label", isMenuOpen ? "Schließen" : "Menü");
    menuToggle.setAttribute("aria-expanded", isMenuOpen);
    // Geschlossenes Menü liegt außerhalb des Bildschirms: für Tastatur und Screenreader sperren
    navMobile.toggleAttribute("inert", !isMenuOpen);
  }

  menuToggle.addEventListener("click", () => {
    updateBackdropFilter();
    menuToggle.classList.toggle("open-btn");
    menuIn();
    updateAriaAttributes();
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      updateBackdropFilter();
      menuToggle.classList.toggle("open-btn");
      menuIn();
      updateAriaAttributes();
    });
  });

  //Header Animation - Animated Text
  // Abstand über dem Startvideo: nach der Animation ist das Video auf 90 % verkleinert
  // und um 15 % nach unten verschoben (Oberkante sinkt um 20 % der Höhe). Auf mittleren
  // Breiten reicht das nicht, und der feste Header verdeckt den oberen Rand des Videos.
  function bannerPaddingTop() {
    const header = document.querySelector("header");
    const video = document.querySelector(".welcome-video");
    const gap = 16;
    return Math.max(0, header.offsetHeight + gap - video.offsetHeight * 0.2) + "px";
  }

  if (reduceMotion) {
    // Ohne Animation sofort den Endzustand zeigen: Header sichtbar, Video verkleinert
    gsap.set(".animated-text", { display: "none" });
    gsap.set("header", { opacity: 1 });
    gsap.set(".welcome-video", { scaleY: 0.9, scaleX: 0.9, yPercent: 15, borderRadius: "2em" });
    gsap.set(".banner", { paddingTop: bannerPaddingTop, paddingBottom: "10%" });

    // Hintergrundvideo nicht automatisch abspielen
    const welcomeVideo = document.querySelector(".welcome-video");
    welcomeVideo.autoplay = false;
    welcomeVideo.removeAttribute("autoplay");
    welcomeVideo.pause();
  } else {
  const headerAnimation = gsap
    .timeline()

    .to(".animated-text", {
      scale: 100,
      duration: 4,
      transformOrigin: "center center",
      xPercent: -240,
      delay: 3,
      opacity: 0,
      ease: "expo.in",
    })

    .to(
      "header",
      {
        opacity: 1,
        duration: 2,
      },
      ">"
    )

    .to(
      ".welcome-video",
      {
        scaleY: 0.9,
        scaleX: 0.9,
        yPercent: 15,
        duration: 2,
        borderRadius: "2em",
        ease: "power1.inOut",
      },
      ">"
    )

    .to(
      ".banner",
      {
        paddingTop: bannerPaddingTop,
        paddingBottom: "10%",
        duration: 2,
        ease: "none",
      },
      "<"
    );

  const animatedText = document.querySelector(".animated-text");

  setTimeout(() => (animatedText.style.display = "none"), 8000);
  }

  //Change Header Height on Scroll
  window.addEventListener("scroll", headerHeight);

  const changeHeader = document.querySelector("header");

  function headerHeight() {
    if (
      document.body.scrollTop > 100 ||
      document.documentElement.scrollTop > 100
    ) {
      changeHeader.style.paddingBlock = "1.5em";
    } else {
      changeHeader.style.paddingBlock = "2em";
    }
  }

  // Courusel
  const swiper = new Swiper(".swiper", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    spaceBetween: 100,
    initialSlide: 2,
    speed: reduceMotion ? 0 : 300,
    coverflowEffect: {
      rotate: 0,
      stretch: 0,
      depth: 100,
      modifier: 2.5,
    },

    keyboard: {
      enabled: true,
    },

    pagination: {
      el: ".swiper-pagination-dots",
      clickable: true,
    },

    navigation: {
      nextEl: ".swiper-btn-next",
      prevEl: ".swiper-btn-prev",
    },

    breakpoints: {
      320: {
        spaceBetween: 40,
      },
      480: {
        spaceBetween: 80,
      },
    },
  });

  // Hoodies Animation New
  const hoodieImages = document.querySelectorAll(".hoody-img");
  let currentVisible = document.querySelector(".hoody-img.is-visible");

  function changeHoody() {
    for (const hi of hoodieImages) {
      hi.classList.remove("is-visible");
    }

    if (currentVisible.nextElementSibling.classList.contains("hoody-img")) {
      currentVisible.nextElementSibling.classList.add("is-visible");
      currentVisible = currentVisible.nextElementSibling;
    } else {
      hoodieImages[0].classList.add("is-visible");
      currentVisible = hoodieImages[0];
    }
  }

  if (!reduceMotion) setInterval(changeHoody, 1000);

  //Circular Text
  if (!reduceMotion) gsap.to(".circular-text", {
    rotation: 360,
    duration: 9,
    repeat: -1,
    ease: "none",
  });

  //Video on hover
const video = document.querySelector(".eco-clothing-video");
const videoPlayBtn = document.querySelector(".eco-clothing-video-btn");

if (video.paused) {
  videoPlayBtn.style.display = "block";
} else {
  videoPlayBtn.style.display = "none";
}

function playEcoVideo() {
  video.play();
  videoPlayBtn.style.display = "none";
}

function pauseEcoVideo() {
  video.pause();
  videoPlayBtn.style.display = "block";
}

if (canHover) {
  video.addEventListener("mouseenter", playEcoVideo);
  video.addEventListener("mouseleave", pauseEcoVideo);
} else {
  videoPlayBtn.addEventListener("click", playEcoVideo);
  video.addEventListener("click", () => (video.paused ? playEcoVideo() : pauseEcoVideo()));
}

  //Videos
  
  const playBtns = document.querySelectorAll('.video-play-btn');
  const closeBtns = document.querySelectorAll('.video-close-btn');
  const videoPlayers = document.querySelectorAll('.video-player');

  playBtns.forEach((btn, index) => {
  const video = videoPlayers[index].querySelector('.video');

  function updateAriaLabel() {
    btn.setAttribute("aria-label", video.paused ? "Video abspielen" : "Video pausieren");
  }

  btn.addEventListener('click', () => {
    playBtns.forEach((otherBtn, otherIndex) => {
      if (otherIndex !== index) {
        otherBtn.style.display = "block";
        const otherVideo = videoPlayers[otherIndex].querySelector('.video');
        otherVideo.pause();
        videoPlayers[otherIndex].style.display = 'none';
      }
    });

    btn.style.display = "none";
    videoPlayers[index].style.display = 'block';
    video.play();
    updateAriaLabel();
  });

  closeBtns[index].addEventListener('click', () => {
    video.pause();
    videoPlayers[index].style.display = 'none';
    btn.style.display = "block";
    updateAriaLabel(); // Update aria-label when video is paused
  });

  video.addEventListener('ended', () => {
    videoPlayers[index].style.display = 'none';
    btn.style.display = "block";
    updateAriaLabel(); // Update aria-label when video ends
  });

  updateAriaLabel();
});

  //Animation Item Five
  const itemFiveTitle = document.querySelector(".item-5-title");
  const itemFiveImg = document.querySelector(".item-5 img");

  const zoomItemFive = gsap.timeline({ paused: true });

  zoomItemFive.to(itemFiveImg, {
    scale: 1.4,
    transformOrigin: "left 100%",
    duration: 0.6,
    ease: "none",
  });

  gsap.matchMedia().add("(min-width: 1200px)", () => {
    zoomItemFive.to(
      ".item-5-text-container svg",
      {
        x: 160,
        ease: "none",
        duration: 0.6,
      },
      "<"
    );
  });

  gsap.matchMedia().add("(min-width: 861px) and (max-width: 1199px)", () => {
    zoomItemFive.to(
      ".item-5-text-container svg",
      {
        x: 140,
        ease: "none",
        duration: 0.6,
      },
      "<"
    );
  });

  gsap.matchMedia().add("(max-width: 860px)", () => {
    zoomItemFive.to(
      ".item-5-text-container svg",
      {
        x: 100,
        ease: "none",
        duration: 0.6,
      },
      "<"
    );
  });

  itemFiveTitle.addEventListener("mouseenter", function () {
    zoomItemFive.play();
  });

  itemFiveTitle.addEventListener("mouseleave", function () {
    zoomItemFive.reverse();
  });


  function startItemsLoop(isMobile) {
    const itemClass = isMobile ? "item-10-img-mobile" : "item-10-img";

    const itemTenImgs = document.querySelectorAll(`.${itemClass}`);
    let currentItemVisible = document.querySelector(`.${itemClass}.is-visible`);

    function changeItemTen() {
      for (const item of itemTenImgs) {
        item.classList.remove("is-visible");
      }

      if (currentItemVisible.nextElementSibling.classList.contains(itemClass)) {
        currentItemVisible.nextElementSibling.classList.add("is-visible");
        currentItemVisible = currentItemVisible.nextElementSibling;
      } else {
        itemTenImgs[0].classList.add("is-visible");
        currentItemVisible = itemTenImgs[0];
      }
    }

    if (!reduceMotion) setInterval(changeItemTen, 2000);
  }

  startItemsLoop(); // desktop
  startItemsLoop(true); // mobile

  //Animation Item Thirteen
  const itemThirteenTitle = document.querySelector(".item-13");
  const itemAnimation = gsap.timeline({ paused: true });

  itemAnimation.fromTo(".item-13-title", { y: 100 }, { autoAlpha: 1, y: 0 });
  itemAnimation.fromTo(
    ".item-13-title span",
    { y: 200 },
    { y: 0, duration: 1 }
  );
  itemAnimation.fromTo(".item-13-title img", { y: 200 }, { y: 4, duration: 1 });

  addHoverOrTap(itemThirteenTitle, itemAnimation);

  //Animation Item Fifteen
  const itemFifteen = document.querySelector(".item-15");
  const zoomItemFifteen = gsap.timeline({ paused: true });

  zoomItemFifteen.to(".zoom-item-15", {
    scale: 1.3,
    duration: 1,
  });
  zoomItemFifteen.fromTo(".item-15-icon", { y: 100 }, { autoAlpha: 1, y: 0 });

  addHoverOrTap(itemFifteen, zoomItemFifteen);
});

//Switch sources based on screen size
document.addEventListener("DOMContentLoaded", function () {
  const video = document.querySelector(".welcome-video");
  const sources = video.getElementsByTagName("source");

  function updateVideoSource() {
    if (window.innerWidth <= 480) {
      sources[0].src = "./assets/welcome_video_mobile.webm";
      sources[1].src = "./assets/welcome_video_mobile.mp4";
    } else {
      sources[0].src = "./assets/welcome_video.webm";
      sources[1].src = "./assets/welcome_video.mp4";
    }
    video.load();
  }

  updateVideoSource();
});

// reCAPTCHA v3
// - Das Google-Skript wird erst geladen, wenn jemand das Formular benutzt
//   (spart ~350 KB und sendet keine Daten an Google für alle anderen Besucher).
// - Das Token wird erst beim Absenden geholt: es ist nur 2 Minuten gültig.
document.addEventListener("DOMContentLoaded", function () {
  const RECAPTCHA_SITE_KEY = "6Lf9jhcqAAAAAMM1TIqC5Hs77S6sYV5Wzdg0wBy5";
  const form = document.querySelector('form[action="/form-handler.php"]');
  if (!form) return;

  let recaptchaLoading = null;
  function loadRecaptcha() {
    if (!recaptchaLoading) {
      recaptchaLoading = new Promise(function (resolve, reject) {
        const script = document.createElement("script");
        script.src =
          "https://www.google.com/recaptcha/api.js?render=" + RECAPTCHA_SITE_KEY;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    }
    return recaptchaLoading;
  }

  form.addEventListener("focusin", loadRecaptcha, { once: true });

  form.addEventListener("submit", function (event) {
    if (form.dataset.tokenReady === "1") return;
    event.preventDefault();

    loadRecaptcha().then(function () {
      grecaptcha.ready(function () {
        grecaptcha
          .execute(RECAPTCHA_SITE_KEY, { action: "submit" })
          .then(function (token) {
            document.getElementById("g-recaptcha-response").value = token;
            form.dataset.tokenReady = "1";
            form.submit();
          });
      });
    }).catch(function () {
      alert("Der Spamschutz konnte nicht geladen werden. Bitte schreiben Sie uns direkt per E-Mail.");
    });
  });
});

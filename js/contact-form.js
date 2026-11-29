const RECAPTCHA_SITE_KEY = "6Lf9jhcqAAAAAMM1TIqC5Hs77S6sYV5Wzdg0wBy5";

let recaptchaLoading = null;

function loadRecaptcha() {
  recaptchaLoading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://www.google.com/recaptcha/api.js?render=" + RECAPTCHA_SITE_KEY;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
  return recaptchaLoading;
}

function getToken() {
  return new Promise((resolve) =>
    grecaptcha.ready(() =>
      grecaptcha.execute(RECAPTCHA_SITE_KEY, { action: "submit" }).then(resolve)
    )
  );
}

export function initContactForm() {
  const form = document.querySelector('form[action="/form-handler.php"]');
  if (!form) return;

  form.addEventListener("focusin", loadRecaptcha, { once: true });

  form.addEventListener("submit", async (event) => {
    if (form.dataset.tokenReady === "1") return;
    event.preventDefault();

    try {
      await loadRecaptcha();
      document.getElementById("g-recaptcha-response").value = await getToken();
      form.dataset.tokenReady = "1";
      form.submit();
    } catch {
      alert("Der Spamschutz konnte nicht geladen werden. Bitte schreiben Sie uns direkt per E-Mail.");
    }
  });
}

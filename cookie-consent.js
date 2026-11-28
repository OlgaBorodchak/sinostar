// Cookie-Einwilligung für Google Analytics (DSGVO / TKG 2021).
// Google Analytics wird NUR geladen, nachdem der Besucher zugestimmt hat.
// "Ablehnen" ist genauso einfach wie "Akzeptieren".
(function () {
  const GA_ID = "G-1C35GF40MK";
  const STORAGE_KEY = "sinostar-consent";
  const MAX_AGE_DAYS = 365; // nach einem Jahr erneut fragen

  function readConsent() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved || typeof saved.analytics !== "boolean") return null;
      const ageDays = (Date.now() - saved.date) / 86400000;
      return ageDays > MAX_AGE_DAYS ? null : saved;
    } catch (e) {
      return null;
    }
  }

  function saveConsent(analytics) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ analytics: analytics, date: Date.now() })
      );
    } catch (e) {
      /* privater Modus: Wahl gilt nur für diesen Besuch */
    }
  }

  let gaLoaded = false;
  function loadGoogleAnalytics() {
    if (gaLoaded) return;
    gaLoaded = true;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
  }

  // Bei Widerruf: GA-Cookies löschen
  function deleteGoogleAnalyticsCookies() {
    const domains = ["", location.hostname, "." + location.hostname.replace(/^www\./, "")];
    document.cookie.split(";").forEach(function (cookie) {
      const name = cookie.split("=")[0].trim();
      if (name === "_ga" || name.indexOf("_ga_") === 0 || name === "_gid") {
        domains.forEach(function (domain) {
          document.cookie =
            name + "=; Max-Age=0; path=/" + (domain ? "; domain=" + domain : "");
        });
      }
    });
  }

  let banner = null;
  function showBanner() {
    if (banner) {
      banner.hidden = false;
      banner.querySelector(".cookie-btn").focus();
      return;
    }
    banner = document.createElement("section");
    banner.className = "cookie-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-labelledby", "cookie-banner-title");
    banner.setAttribute("aria-describedby", "cookie-banner-text");
    banner.innerHTML =
      '<h2 id="cookie-banner-title" class="cookie-banner-title">Cookies &amp; Statistik</h2>' +
      '<p id="cookie-banner-text" class="cookie-banner-text">' +
      "Mit Ihrer Zustimmung verwenden wir Google Analytics, um zu verstehen, wie unsere Website genutzt wird. " +
      "Dabei können Daten an Google (auch in die USA) übertragen werden. " +
      "Sie können Ihre Wahl jederzeit über „Cookie-Einstellungen“ im Footer ändern. " +
      '<a href="privacy-policy.html">Mehr in der Datenschutzerklärung</a>.' +
      "</p>" +
      '<div class="cookie-banner-buttons">' +
      '<button type="button" class="cookie-btn" data-consent="reject">Ablehnen</button>' +
      '<button type="button" class="cookie-btn" data-consent="accept">Akzeptieren</button>' +
      "</div>";

    banner.addEventListener("click", function (event) {
      const choice = event.target.getAttribute("data-consent");
      if (!choice) return;
      const accepted = choice === "accept";
      const wasAccepted = (readConsent() || {}).analytics === true;
      saveConsent(accepted);
      banner.hidden = true;

      if (accepted) {
        loadGoogleAnalytics();
      } else if (wasAccepted || gaLoaded) {
        // Widerruf: Cookies löschen und neu laden, damit GA nicht mehr läuft
        deleteGoogleAnalyticsCookies();
        location.reload();
      }
    });

    document.body.appendChild(banner);
  }

  function init() {
    const consent = readConsent();
    if (consent === null) {
      showBanner();
    } else if (consent.analytics) {
      loadGoogleAnalytics();
    }

    document.querySelectorAll("[data-cookie-settings]").forEach(function (el) {
      el.addEventListener("click", function (event) {
        event.preventDefault();
        showBanner();
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

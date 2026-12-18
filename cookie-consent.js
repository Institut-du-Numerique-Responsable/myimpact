/* globals tarteaucitron */

(function () {
  "use strict";

  var language = document.documentElement.lang || "en";
  var legalPages = {
    en: "/legal-notice.html",
    fr: "/fr/mentions-legales.html",
    nl: "/nl/wettelijke-vermeldingen.html",
    de: "/de/rechtliche-hinweise.html",
    es: "/es/aviso-legal.html",
    it: "/it/note-legali.html"
  };
  var cookiePages = {
    en: "/cookies.html",
    fr: "/fr/gestion-cookies.html",
    nl: "/nl/cookiebeheer.html",
    de: "/de/cookie-verwaltung.html",
    es: "/es/gestion-cookies.html",
    it: "/it/gestione-cookie.html"
  };

  var matomoHost = "https://analytic.institutnr.org:8443/";

  // Service Matomo INR. Il remplace « matomocloud » de tarteaucitron, dont le
  // repli (fallback) téléchargeait matomo.js (69 Ko) avant tout consentement
  // et appelait le conteneur Tag Manager sans accord. Ici, rien ne se charge
  // tant que le visiteur n'a pas accepté.
  tarteaucitron.services.matomoinr = {
    key: "matomoinr",
    type: "analytic",
    name: "Matomo (INR)",
    uri: "https://matomo.org/guide/manage-matomo/privacy/",
    needConsent: true,
    cookies: ["_pk_ref", "_pk_cvar", "_pk_id", "_pk_ses", "_pk_hsr", "mtm_consent", "matomo_ignore", "matomo_sessid"],
    js: function () {
      var paq = window._paq = window._paq || [];
      paq.push(["requireConsent"]);
      paq.push(["setConsentGiven"]);
      paq.push(["setSiteId", 6]);
      paq.push(["setTrackerUrl", matomoHost + "matomo.php"]);
      paq.push(["enableLinkTracking"]);
      paq.push(["trackPageView"]);
      tarteaucitron.addScript(matomoHost + "matomo.js", "", "", true, "defer", true);

      // Conteneur Matomo Tag Manager INR : événements (lecture, formulaires,
      // boutons clés), sans page vue ni cookie. Conteneur partagé par les sites INR.
      var mtm = window._mtm = window._mtm || [];
      mtm.push({"mtm.startTime": new Date().getTime(), event: "mtm.Start"});
      tarteaucitron.addScript(matomoHost + "js/container_6cIda3yV.js", "", "", true, "async", true);
    },
    fallback: function () {}
  };

  tarteaucitron.init({
    privacyUrl: legalPages[language] || legalPages.en,
    hashtag: "#tarteaucitron",
    cookieName: "tarteaucitron",
    orientation: "bottom",
    groupServices: false,
    showAlertSmall: false,
    cookieslist: false,
    closePopup: false,
    showIcon: false,
    iconPosition: "BottomRight",
    adblocker: false,
    DenyAllCta: true,
    AcceptAllCta: true,
    highPrivacy: true,
    handleBrowserDNTRequest: true,
    removeCredit: false,
    moreInfoLink: true,
    useExternalCss: false,
    // Langue et services chargés par la page : ni tarteaucitron.services.js
    // (275 Ko pour un seul service), ni chargement dynamique.
    useExternalJs: true,
    readmoreLink: cookiePages[language] || cookiePages.en,
    mandatory: true
  });

  (tarteaucitron.job = tarteaucitron.job || []).push("matomoinr");

  // Boutons « Gérer mes cookies » des pages cookies : la CSP refuse les
  // attributs onclick.
  document.addEventListener("click", function (event) {
    if (event.target.closest && event.target.closest("[data-tac-open]")) {
      event.preventDefault();
      tarteaucitron.userInterface.openPanel();
    }
  });
}());

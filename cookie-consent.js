// Consentement à la mesure d'audience. Rien ne se charge depuis Matomo tant que
// le visiteur n'a pas accepté.
(function () {
  "use strict";

  var matomoHost = "https://analytic.institutnr.org:8443/";
  // Nom et format hérités de tarteaucitron.js : les choix déjà faits restent valables.
  var cookieName = "tarteaucitron";
  var texts = {
    en: {
      title: "Audience measurement",
      body: "The Institute for Sustainable IT (INR) would like to measure visits and how pages are read with Matomo, hosted on its own servers. Nothing is measured without your consent, and you can change your mind at any time.",
      accept: "Accept", deny: "Refuse", more: "Cookie management", page: "/cookies.html",
      accepted: "Current choice: accepted.", denied: "Current choice: refused."
    },
    fr: {
      title: "Mesure d'audience",
      body: "L'Institut du Numérique Responsable (INR) souhaite mesurer les visites et la lecture des pages avec Matomo, hébergé sur ses propres serveurs. Rien n'est mesuré sans votre accord et vous pouvez changer d'avis à tout moment.",
      accept: "Accepter", deny: "Refuser", more: "Gestion des cookies", page: "/fr/gestion-cookies.html",
      accepted: "Choix actuel : accepté.", denied: "Choix actuel : refusé."
    },
    nl: {
      title: "Bezoekersmeting",
      body: "Het Institut du Numérique Responsable (INR) wil met Matomo, gehost op eigen servers, meten hoe vaak de site wordt bezocht en hoe pagina’s worden gelezen. Zonder uw toestemming wordt niets gemeten en u kunt uw keuze altijd wijzigen.",
      accept: "Accepteren", deny: "Weigeren", more: "Cookiebeheer", page: "/nl/cookiebeheer.html",
      accepted: "Huidige keuze: geaccepteerd.", denied: "Huidige keuze: geweigerd."
    },
    de: {
      title: "Reichweitenmessung",
      body: "Das Institut du Numérique Responsable (INR) möchte mit Matomo, gehostet auf eigenen Servern, Besuche und das Lesen der Seiten messen. Ohne Ihre Einwilligung wird nichts gemessen, und Sie können Ihre Wahl jederzeit ändern.",
      accept: "Akzeptieren", deny: "Ablehnen", more: "Cookie-Verwaltung", page: "/de/cookie-verwaltung.html",
      accepted: "Aktuelle Wahl: akzeptiert.", denied: "Aktuelle Wahl: abgelehnt."
    },
    es: {
      title: "Medición de audiencia",
      body: "El Institut du Numérique Responsable (INR) desea medir las visitas y la lectura de las páginas con Matomo, alojado en sus propios servidores. No se mide nada sin su consentimiento y puede cambiar de opinión en cualquier momento.",
      accept: "Aceptar", deny: "Rechazar", more: "Gestión de cookies", page: "/es/gestion-cookies.html",
      accepted: "Elección actual: aceptada.", denied: "Elección actual: rechazada."
    },
    it: {
      title: "Misurazione delle visite",
      body: "L'Institut du Numérique Responsable (INR) desidera misurare le visite e la lettura delle pagine con Matomo, ospitato sui propri server. Nulla viene misurato senza il Suo consenso e Lei può cambiare idea in qualsiasi momento.",
      accept: "Accetta", deny: "Rifiuta", more: "Gestione dei cookie", page: "/it/gestione-cookie.html",
      accepted: "Scelta attuale: accettata.", denied: "Scelta attuale: rifiutata."
    }
  };
  var text = texts[document.documentElement.lang] || texts.en;
  var banner = null;
  var opener = null;

  // "true", "false" ou "" tant que le visiteur n'a pas répondu.
  function readChoice() {
    var match = document.cookie.match(new RegExp("(?:^|; )" + cookieName + "=[^;]*!matomoinr=(true|false)"));
    return match ? match[1] : "";
  }

  function saveChoice(choice) {
    document.cookie = cookieName + "=!matomoinr=" + choice + "; max-age=31536000; path=/; samesite=lax" +
      (location.protocol === "https:" ? "; Secure" : "");
  }

  function loadScript(url) {
    var script = document.createElement("script");
    script.src = url;
    script.async = true;
    document.head.appendChild(script);
  }

  function startMatomo() {
    var paq = window._paq = window._paq || [];
    paq.push(["requireConsent"]);
    paq.push(["setConsentGiven"]);
    paq.push(["setSiteId", 6]);
    paq.push(["setTrackerUrl", matomoHost + "matomo.php"]);
    paq.push(["enableLinkTracking"]);
    paq.push(["trackPageView"]);
    loadScript(matomoHost + "matomo.js");

    // Conteneur Matomo Tag Manager INR : événements (lecture, formulaires,
    // boutons clés), sans page vue ni cookie. Conteneur partagé par les sites INR.
    var mtm = window._mtm = window._mtm || [];
    mtm.push({"mtm.startTime": new Date().getTime(), event: "mtm.Start"});
    loadScript(matomoHost + "js/container_6cIda3yV.js");
  }

  // Les cookies Matomo portent un suffixe (_pk_id.6.xxxx) et peuvent viser le domaine parent.
  function deleteMatomoCookies() {
    var parent = location.hostname.split(".").slice(-2).join(".");
    document.cookie.split("; ").forEach(function (cookie) {
      var name = cookie.split("=")[0];
      if (!/^(_pk_|mtm_)/.test(name)) return;
      ["", "; domain=" + location.hostname, "; domain=" + parent].forEach(function (domain) {
        document.cookie = name + "=; max-age=0; path=/" + domain;
      });
    });
  }

  function closeBanner() {
    banner.remove();
    banner = null;
    if (opener) opener.focus();
    opener = null;
  }

  function choose(choice) {
    var previous = readChoice();
    saveChoice(choice);
    closeBanner();
    if (choice === previous) return;
    if (choice === "true") {
      startMatomo();
    } else if (previous === "true") {
      deleteMatomoCookies();
      // Matomo tourne déjà dans cette page : seul un rechargement l'arrête.
      location.reload();
    }
  }

  function add(parent, tag, content) {
    var element = document.createElement(tag);
    element.textContent = content;
    parent.appendChild(element);
    return element;
  }

  function openBanner() {
    if (banner) return;
    var choice = readChoice();
    banner = document.createElement("section");
    banner.className = "consent";
    banner.tabIndex = -1;
    banner.setAttribute("aria-label", text.title);
    var message = add(banner, "p", text.body + " ");
    if (choice) add(message, "strong", (choice === "true" ? text.accepted : text.denied) + " ");
    add(message, "a", text.more).href = text.page;
    add(banner, "button", text.deny).addEventListener("click", function () { choose("false"); });
    add(banner, "button", text.accept).addEventListener("click", function () { choose("true"); });
    // En tête de page : premier élément atteint au clavier, affiché en bas de l'écran.
    document.body.insertBefore(banner, document.body.firstChild);
  }

  // Boutons « Gérer mes cookies » des pages cookies.
  document.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest("[data-tac-open]");
    if (!button) return;
    openBanner();
    opener = button;
    banner.focus();
  });

  if (readChoice() === "true") {
    startMatomo();
  } else if (!readChoice()) {
    // Do Not Track vaut refus, comme l'annoncent les pages cookies.
    if (navigator.doNotTrack === "1") saveChoice("false");
    else openBanner();
  }
}());

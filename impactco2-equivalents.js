/* globals CO2kmvoiture, CO2kmtrain, CO2kmavion */

(function () {
  "use strict";

  var API_ROOT = "https://impactco2.fr/api/v1/thematiques/ecv/";

  // Impact CO₂/ADEME values used when the API is unavailable, copied from
  // the API on 2026-12-28 (https://impactco2.fr/doc/api).
  window.impactCO2Factors = {
    mealBeef: 4.97,
    car: 0.2556524832222503,
    train: 0.00293,
    planeMedium: 0.184661,
    planeLong: 0.177894,
    laptop: 151.201,
    smartphone: 55.401
  };

  // Mix français retenu par l'ADEME pour l'usage : il sert à retrouver les kWh
  // et ne suit pas electricity-mixes.js.
  var ADEME_FRENCH_MIX = 0.052;

  function findValue(data, slug, fallback, field) {
    var item = data.find(function (entry) { return entry.slug === slug; });
    var value = item && Number(item[field || "ecv"]);
    return value > 0 ? value : fallback;
  }

  function getCategory(category, detail) {
    var fetchOpts = {
      method: "GET",
      mode: "cors",
      credentials: "omit",
      headers: { "Accept": "application/json" }
    };
    var timeoutId = null;
    if (typeof AbortController !== "undefined") {
      var controller = new AbortController();
      fetchOpts.signal = controller.signal;
      timeoutId = setTimeout(function () { controller.abort(); }, 8000);
    }
    return fetch(API_ROOT + category + "?language=fr" + (detail ? "&detail=1" : ""), fetchOpts).then(function (response) {
      if (timeoutId) clearTimeout(timeoutId);
      if (!response.ok) throw new Error("Impact CO2 API: " + response.status);
      return response.json();
    }).then(function (payload) {
      return Array.isArray(payload.data) ? payload.data : [];
    }).catch(function () {
      // Une catégorie en panne garde ses valeurs de repli, sans bloquer les autres.
      if (timeoutId) clearTimeout(timeoutId);
      return [];
    });
  }

  window.impactCO2Ready = Promise.all([
    getCategory("alimentation"),
    getCategory("numerique", true),
    getCategory("transport")
  ]).then(function (categories) {
    var factors = window.impactCO2Factors;
    var food = categories[0];
    var digital = categories[1];
    var transport = categories[2];

    factors.mealBeef = findValue(food, "repasavecduboeuf", factors.mealBeef);
    factors.laptop = findValue(digital, "ordinateurportable", factors.laptop, "footprint");
    factors.smartphone = findValue(digital, "smartphone", factors.smartphone, "footprint");
    factors.car = findValue(transport, "voiturethermique", factors.car);
    factors.train = findValue(transport, "tgv", factors.train);
    factors.planeMedium = findValue(transport, "avion-moyencourrier", factors.planeMedium);
    factors.planeLong = findValue(transport, "avion-longcourrier", factors.planeLong);

    var laptop = digital.find(function (entry) { return entry.slug === "ordinateurportable"; });
    var smartphone = digital.find(function (entry) { return entry.slug === "smartphone"; });
    var equipment = window.impactCO2EquipmentDevices;
    if (equipment && laptop && smartphone) {
      if (Number(laptop.footprint) > 0) equipment.laptop.production = Number(laptop.footprint);
      if (laptop.usage && Number(laptop.usage.peryear) > 0) {
        equipment.laptop.usage = Number(laptop.usage.peryear) / ADEME_FRENCH_MIX;
      }
      if (Number(smartphone.footprint) > 0) equipment.smartphone.production = Number(smartphone.footprint);
      if (smartphone.usage && Number(smartphone.usage.peryear) > 0) {
        equipment.smartphone.usage = Number(smartphone.usage.peryear) / ADEME_FRENCH_MIX;
      }
    }

    if (typeof CO2kmvoiture !== "undefined") CO2kmvoiture = factors.car;
    if (typeof CO2kmtrain !== "undefined") CO2kmtrain = factors.train;
    if (typeof CO2kmavion !== "undefined") CO2kmavion = factors.planeMedium;

    return factors;
  }).catch(function () {
    return window.impactCO2Factors;
  });
}());

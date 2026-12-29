/* globals deviceTypes, aiModels, countries, storageMixes */

// Calculateur MyImpact, commun aux six langues, sans dépendance.
// devices.js fournit les équipements, equipment-additions.js les complète et
// electricity-mixes.js définit countries avant DOMContentLoaded.
//
// Ces variables restent globales : impactco2-equivalents.js met à jour
// CO2kmvoiture, CO2kmtrain et CO2kmavion quand l'API Impact CO₂ répond.
var visioTools = [
    {"key": "google-meet", "name": "Google Meet", "usage": 0.16},
    {"key": "microsoft-teams", "name": "Microsoft Teams", "usage": 0.17},
    {"key": "bigblue-buttons", "name": "BigBlue Buttons", "usage": 0.18},
    {"key": "go-to-meeting", "name": "Go To Meeting", "usage": 0.18},
    {"key": "skype", "name": "Skype", "usage": 0.2},
    {"key": "cisco-webex", "name": "Cisco Webex", "usage": 0.21},
    {"key": "zoom", "name": "Zoom", "usage": 0.22},
    {"key": "click-meeting", "name": "Click Meeting", "usage": 0.22},
    {"key": "jitsi", "name": "JITSI", "usage": 0.23},
    {"key": "infomaniak-kmeet", "name": "Infomaniak (Kmeet)", "usage": 0.28},
    {"key": "whereby", "name": "Whereby", "usage": 0.31},
    {"key": "discord", "name": "Discord", "usage": 0.42}
  ],
  numWeeks = 46,
  // Rapport MesoNET hal-04728710, trois services de stockage, par Go et par an :
  // fixed = part hors électricité en kg CO2e, kwh = électricité, PUE compris.
  // Valeur affichée : service médian (MCIA). Fourchette : Saclay à GRICAD Summer.
  STORAGE = [{fixed: 0.0078, kwh: 0.0614}, {fixed: 0.0122, kwh: 0.122}, {fixed: 0.0295, kwh: 0.216}],
  // Nos Gestes Climat : moyenne de deux scénarios de l'étude ADEME-Arcom 2024.
  C02navigation_web = 19.2, // g CO2 eq / heure
  // Greenspector 2021, moyennes d'une minute : 0,237 g sur trois situations,
  // 0,403 g avec caméra et 2,6 fois moins en audio seul. Les valeurs par outil
  // sont des moyennes des trois situations : ces rapports les ramènent à chacune.
  VISIO_CAMERA = 0.403 / 0.237,
  VISIO_AUDIO = 0.403 / 2.6 / 0.237,
  // Sans outil précisé : médiane des douze valeurs de visioTools, en g par minute.
  VISIO_MEDIAN = 0.215,
  CO2kmvoiture = window.impactCO2Factors.car,
  CO2kmtrain = window.impactCO2Factors.train,
  CO2kmavion = window.impactCO2Factors.planeMedium;

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  var lastDeviceId = 1;
  var currentEnergyMix;

  function byId(id) {
    return document.getElementById(id);
  }

  var lang = document.documentElement.lang || "en";

  // Un nombre s'affiche selon la langue de la page (« 1 234,5 » en français).
  // data-raw garde la valeur que les totaux relisent.
  function setText(id, text, digits) {
    var element = byId(id);
    if (!element) return;
    if (text === "" || isNaN(text)) {
      element.textContent = text;
      return;
    }
    if (digits === undefined) digits = (String(text).split(".")[1] || "").length;
    element.dataset.raw = text;
    element.textContent = Number(text).toLocaleString(lang, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  }

  function rawNumber(element) {
    return element ? Number(element.dataset.raw || element.textContent) : 0;
  }

  function readNumber(id) {
    return rawNumber(byId(id));
  }

  // À zéro ou au-delà de 100 kg, les décimales n'apportent rien.
  function setTotal(id, value) {
    setText(id, value.toFixed(2), value >= 100 || value === 0 ? 0 : 2);
  }

  function positiveNumber(value) {
    return Math.max(0, Number(value) || 0);
  }

  function fireChange(element) {
    element.dispatchEvent(new Event("change", {bubbles: true}));
  }

  function fillModels(select) {
    deviceTypes.forEach(function (type, index) {
      var group = document.createElement("optgroup");
      group.label = type.name;
      group.dataset.type = index;
      type.devices.forEach(function (device) {
        group.appendChild(new Option(device.name, device.name));
      });
      select.appendChild(group);
    });
  }

  function fillTools(group, tools) {
    tools.forEach(function (tool) {
      var label = document.createElement("label");
      var box = document.createElement("input");
      box.type = "checkbox";
      box.value = tool.key;
      label.appendChild(box);
      label.appendChild(document.createTextNode(tool.name));
      group.insertBefore(label, byId(group.id + "_split"));
    });
  }

  // Part de chaque choix coché, en % entiers dont la somme fait toujours 100.
  var splits = {"visio_tool": {}, "ai_model": {}};
  var splitColors = {"visio_tool": {}, "ai_model": {}};
  // Huit teintes distinguables ; au-delà, gris. Le nom et le % restent affichés.
  var SPLIT_COLORS = ["#0369a1", "#b98200", "#be123c", "#0d9488", "#6d5ae6", "#c2570c", "#0e7fc0", "#a3348f"];

  // Partage total entre keys selon leurs parts actuelles, ou à égalité si elles sont nulles.
  function spread(shares, keys, total) {
    var sum = keys.reduce(function (acc, key) { return acc + shares[key]; }, 0);
    var run = 0;
    var given = 0;
    keys.forEach(function (key) {
      run += sum ? shares[key] / sum : 1 / keys.length;
      var next = Math.round(run * total);
      shares[key] = next - given;
      given = next;
    });
  }

  function paintSplit(id) {
    var box = byId(id + "_split");
    var from = 0;
    var stops = [];
    (box.rows || []).forEach(function (row) {
      var share = splits[id][row.key];
      var text = (share / 100).toLocaleString(lang, { style: "percent" });
      row.range.value = share;
      row.range.setAttribute("aria-valuetext", text);
      row.value.textContent = text;
      if (share > 0) {
        stops.push("#fff " + from + "% " + (from + 0.6) + "%", row.color + " " + (from + 0.6) + "% " + (from + share) + "%");
      }
      from += share;
    });
    if (box.pie) box.pie.style.background = "conic-gradient(" + stops.join(",") + ")";
  }

  function buildSplit(id, tools) {
    var box = byId(id + "_split");
    var shares = splits[id];
    var colors = splitColors[id];
    Object.keys(colors).forEach(function (key) {
      if (!(key in shares)) delete colors[key];
    });
    box.textContent = "";
    box.hidden = tools.length < 2;
    box.pie = document.createElement("div");
    box.pie.className = "split__pie";
    box.appendChild(box.pie);
    var list = document.createElement("div");
    list.className = "split__rows";
    box.appendChild(list);
    box.rows = tools.map(function (tool) {
      if (!colors[tool.key]) {
        var used = Object.keys(colors).map(function (key) { return colors[key]; });
        colors[tool.key] = SPLIT_COLORS.filter(function (color) { return used.indexOf(color) < 0; })[0] || "#6b7280";
      }
      var row = {key: tool.key, color: colors[tool.key]};
      var line = document.createElement("div");
      var name = document.createElement("span");
      row.range = document.createElement("input");
      row.value = document.createElement("span");
      line.className = "split__row";
      line.style.setProperty("--color", row.color);
      name.textContent = tool.name.replace(/ \(.*\)$/, "");
      row.range.type = "range";
      row.range.min = 0;
      row.range.max = 100;
      row.range.setAttribute("aria-label", tool.name);
      row.range.addEventListener("input", function () {
        var others = Object.keys(shares).filter(function (key) { return key !== tool.key; });
        shares[tool.key] = Number(row.range.value);
        spread(shares, others, 100 - shares[tool.key]);
        paintSplit(id);
        fireChange(byId(id));
      });
      [name, row.range, row.value].forEach(function (part) { line.appendChild(part); });
      list.appendChild(line);
      return row;
    });
    paintSplit(id);
  }

  // Choix cochés. Un ajout prend une part égale, un retrait rend la sienne aux autres.
  function checkedTools(id, tools) {
    var shares = splits[id];
    var keys = Array.from(document.querySelectorAll("#" + id + " input:checked"), function (box) { return box.value; });
    var picked = tools.filter(function (tool) { return keys.indexOf(tool.key) >= 0; });
    var fresh = keys.filter(function (key) { return !(key in shares); });
    if (fresh.length || Object.keys(shares).length !== keys.length) {
      Object.keys(shares).forEach(function (key) {
        if (keys.indexOf(key) < 0) delete shares[key];
      });
      var kept = Object.keys(shares);
      var keptTotal = Math.round(100 * kept.length / keys.length);
      spread(shares, kept, keptTotal);
      fresh.forEach(function (key) { shares[key] = 0; });
      spread(shares, fresh, 100 - keptTotal);
      buildSplit(id, picked);
    }
    return picked;
  }

  function weighted(id, tools, valueOf) {
    return tools.reduce(function (sum, tool) {
      return sum + valueOf(tool) * splits[id][tool.key] / 100;
    }, 0);
  }

  // Une quantité saisie sans outil choisi compte pour zéro : le dire.
  function showHint(id, missing) {
    byId(id + "_hint").hidden = !missing;
  }

  function updateGauge(id, percent) {
    setText(id, (percent / 100).toLocaleString(lang, { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 }));
    byId(id).parentElement.style.setProperty("--share", String(Math.min(percent / 100, 1)));
  }

  // Une décimale sous 10 : « 0 » masquerait l'ordre de grandeur.
  function countOf(value) {
    return value.toFixed(value > 0 && value < 10 ? 1 : 0);
  }

  // Équivalent affiché à côté du total, sur le principe de l'étiquette Impact CO₂
  // de l'ADEME. L'iframe officielle recevrait le total saisi : le calcul reste ici.
  var equivalents = ["car_km", "beef_meal", "plane_km", "laptop", "smartphone"];
  var shownEquivalent = 0;

  function updateEquivalent() {
    var value = byId("impact_eq_" + equivalents[shownEquivalent]);
    setText("total_equivalent_text", value.textContent + " " + value.nextElementSibling.firstChild.textContent.trim());
    byId("total_equivalent").hidden = !(readNumber("total_impact") > 0);
  }

  // Champ de 200 points, rempli de bas en haut : l'aire colorée suit les kg.
  // Une rubrique finit souvent sur un point partiel, dessiné plus petit.
  var DOT_COUNT = 200;
  var DOT_COLUMNS = 20;
  var TARGET_2050 = 2000;
  var dots = [];
  var dotsLine;

  function svgNode(name) {
    return document.createElementNS("http://www.w3.org/2000/svg", name);
  }

  function buildDots() {
    for (var i = 0; i < DOT_COUNT; i += 1) {
      var dot = svgNode("circle");
      dot.setAttribute("cx", i % DOT_COLUMNS + 0.5);
      dot.setAttribute("cy", DOT_COUNT / DOT_COLUMNS - Math.floor(i / DOT_COLUMNS) - 0.5);
      byId("dots").appendChild(dot);
      dots.push(dot);
    }
    dotsLine = svgNode("line");
    dotsLine.setAttribute("x2", DOT_COLUMNS);
    byId("dots").appendChild(dotsLine);
  }

  function dotsFor(parts, unit) {
    var cells = [];
    Object.keys(parts).forEach(function (id) {
      for (var left = parts[id] / unit; left > 0.005 && cells.length <= DOT_COUNT; left -= 1) {
        cells.push({part: id, area: Math.min(left, 1)});
      }
    });
    return cells;
  }

  function paintDots(parts) {
    // Ces paliers placent le trait des 2 t entre deux rangées.
    // shortcut: au-delà de 20 t le champ reste plein, ajouter un palier si ce cas devient courant.
    var unit = [10, 50, 100].filter(function (kg) { return dotsFor(parts, kg).length <= DOT_COUNT; })[0] || 100;
    var cells = dotsFor(parts, unit);
    setText("dot_unit", unit);
    dots.forEach(function (dot, index) {
      var cell = cells[index];
      dot.setAttribute("class", cell ? "dot -" + cell.part : "dot");
      dot.style.setProperty("--size", String(cell ? Math.max(Math.sqrt(cell.area), 0.3) : 0.2));
    });
    var y = (DOT_COUNT - TARGET_2050 / unit) / DOT_COLUMNS;
    dotsLine.setAttribute("y1", y);
    dotsLine.setAttribute("y2", y);
  }

  function updateBreakdown(parts, total) {
    byId("breakdown_empty").hidden = total > 0;
    byId("equivalents_block").hidden = !(total > 0);
    Object.keys(parts).forEach(function (id) {
      byId("part_" + id).textContent = parts[id].toLocaleString(lang, { maximumFractionDigits: parts[id] >= 100 ? 0 : 1 }) + " kg";
      byId("share_" + id).textContent = total > 0 ? (parts[id] / total).toLocaleString(lang, { style: "percent" }) : "";
      // Une rubrique sans résultat masque ses cases à zéro.
      byId(id).classList.toggle("is-empty", !(parts[id] > 0));
    });
    paintDots(parts);
  }

  // Usages d'IA d'une année avec un seul modèle, en kg ; side : 0 minimum, 1 maximum.
  function aiYear(model, side) {
    return ["chat", "report", "code"].reduce(function (sum, task) {
      return sum + positiveNumber(byId("ai_" + task).value) * model[task][side];
    }, 0) * 5 * numWeeks / 1000;
  }

  // Annonce vocale du total une seconde après la dernière frappe.
  var announceTimer;

  function announceTotal() {
    clearTimeout(announceTimer);
    announceTimer = setTimeout(function () {
      byId("total_announce").textContent = document.querySelector(".total-bar p").textContent;
    }, 1000);
  }

  // Économies annuelles calculées sur la saisie ; les trois plus fortes s'affichent.
  function updateLevers() {
    var list = byId("levers");
    var lifetime = 0;
    document.querySelectorAll(".groupe[data-device-id]").forEach(function (group) {
      var years = Number(group.querySelector('[data-device-field="lifetime"]').value);
      lifetime += readNumber("device_production_" + group.dataset.deviceId) * (1 / years - 1 / (years + 2));
    });
    var savings = {
      lifetime: lifetime,
      camera: byId("visio_camera").value === "on" ? readNumber("impact_visio_annuel") * (1 - 1 / 2.6) : 0,
      ai: readNumber("impact_ai_annuel") - Math.min.apply(null, aiModels.map(function (model) {
        return (aiYear(model, 0) + aiYear(model, 1)) / 2;
      })),
      // Hypothèse : un e-mail avec lien pèse autant qu'un e-mail sans pièce jointe.
      attachments: readNumber("impact_emails_with_attachments_annuel") * (1 - 4 / 35),
      hosting: positiveNumber(byId("storage_google").value) * STORAGE[1].kwh *
        (storageMixes[byId("storage_region").value] - storageMixes.fr),
      train: positiveNumber(byId("deplacement_car").value) * (CO2kmvoiture - CO2kmtrain)
    };
    var shown = Object.keys(savings).filter(function (key) {
      return savings[key] >= 1;
    }).sort(function (a, b) {
      return savings[b] - savings[a];
    }).slice(0, 3);
    Object.keys(savings).forEach(function (key) {
      byId("lever_" + key).hidden = shown.indexOf(key) < 0;
    });
    shown.forEach(function (key) {
      byId("lever_" + key + "_value").textContent = "−" + savings[key].toLocaleString(lang, { maximumFractionDigits: 0 }) + " kg";
      list.appendChild(byId("lever_" + key));
    });
    byId("levers_block").hidden = shown.length === 0;
  }

  function updateTotals() {
    var devices = 0;
    document.querySelectorAll('[id^="device_impact_annuel_"]').forEach(function (element) {
      devices += rawNumber(element);
    });
    var travel = readNumber("impact_plane_annuel") + readNumber("impact_train_annuel") + readNumber("impact_car_annuel");
    var parts = {
      "device": devices,
      "online": readNumber("impact_visio_annuel") + readNumber("impact_surf_annuel"),
      "ai": readNumber("impact_ai_annuel"),
      "cloud": readNumber("storage_google_annuel"),
      "emails": readNumber("impact_emails_without_attachments_annuel") + readNumber("impact_emails_with_attachments_annuel"),
      "business-trips": travel
    };
    var digital = parts.device + parts.online + parts.ai + parts.cloud + parts.emails;
    var total = digital + travel;
    var factors = window.impactCO2Factors;

    setTotal("total_impact_numerique", digital);
    setTotal("total_impact_deplacement", travel);
    setTotal("total_impact", total);
    setTotal("total_bar", total);
    updateLevers();
    // 8,3 t : empreinte moyenne d'un habitant en France en 2025 (SDES, Insee) ;
    // 2 t : cible 2050.
    updateGauge("p_carbon_footprint_per_resident", total / 1000 / 8.3 * 100);
    updateGauge("p_target_2050", total / 1000 / 2 * 100);

    setText("impact_eq_beef_meal", countOf(total / factors.mealBeef));
    setText("impact_eq_car_km", (total / factors.car).toFixed());
    // Trajet de référence selon la langue : Paris–Bruxelles (309 km) ou
    // Lille–Marseille (1 000 km).
    setText("impact_eq_paris_brussels", (total / factors.car / 309).toFixed(1));
    setText("impact_eq_lille_marseille", (total / factors.car / 1000).toFixed(1));
    setText("impact_eq_plane_km", (total / factors.planeMedium).toFixed());
    setText("impact_eq_ar_paris_nyc", (total / factors.planeLong / 5800 / 2).toFixed(1));
    setText("impact_eq_laptop", countOf(total / factors.laptop));
    setText("impact_eq_smartphone", countOf(total / factors.smartphone));
    updateEquivalent();
    updateBreakdown(parts, total);
    announceTotal();
  }

  function updateCountry() {
    var indicator = byId("select_country").value;
    currentEnergyMix = countries.filter(function (country) {
      return country.indicator === indicator;
    })[0].energyMix;
    document.querySelectorAll('[data-device-field="model"]').forEach(fireChange);
  }

  function updateDevice(field) {
    var group = field.closest(".groupe[data-device-id]");
    var id = group.getAttribute("data-device-id");
    var model = group.querySelector('[data-device-field="model"]');
    var lifetime = 0;
    var usage = 0;
    var device = {production: 0};
    if (model.value !== "placeholder") {
      var typeKey = model.options[model.selectedIndex].parentElement.dataset.type;
      device = deviceTypes[typeKey].devices.filter(function (candidate) {
        return candidate.name === model.value;
      })[0];
      lifetime = group.querySelector('[data-device-field="lifetime"]').value;
      usage = currentEnergyMix * device.usage * lifetime;
    }
    // Champ vidé pendant la frappe : un seul appareil.
    var quantity = group.querySelector('[data-device-field="quantity"]').value;
    var count = quantity === "" ? 1 : Math.round(positiveNumber(quantity));
    var production = device.production * count;
    usage *= count;
    setText("device_total_" + id, (usage + production).toFixed(2));
    setText("device_production_" + id, production.toFixed(2));
    setText("device_use_" + id, usage.toFixed(2));
    setText("device_impact_annuel_" + id, Number(lifetime) === 0 ? "0.00" : ((usage + production) / lifetime).toFixed(2));
    updateTotals();
  }

  function updateVisio() {
    var annual = 0;
    var tools = checkedTools("visio_tool", visioTools);
    var usage = tools.length ? weighted("visio_tool", tools, function (tool) { return tool.usage; }) : VISIO_MEDIAN;
    var hours = byId("visio_hours").value;
    if (hours !== "") {
      annual = positiveNumber(hours) * 60 * usage / 1000 *
        (byId("visio_camera").value === "on" ? VISIO_CAMERA : VISIO_AUDIO) * numWeeks;
    }
    setText("impact_visio_annuel", annual.toFixed(2));
    updateTotals();
  }

  function updateEmails(event) {
    var field = event.currentTarget;
    var key = field.id.replace("num_", "");
    var annual = 0;
    if (field.value !== "") {
      var gramsPerEmail = field.id.includes("without") ? 4 : 35;
      annual = positiveNumber(field.value) * gramsPerEmail / 1000 * numWeeks * 5;
    }
    setText("impact_" + key + "_annuel", annual.toFixed(2));
    updateTotals();
  }

  function updateSurf() {
    var hours = byId("surf_hours").value;
    if (hours !== "") {
      var weekly = positiveNumber(hours) * C02navigation_web / 1000;
      setText("impact_surf_annuel", (weekly * numWeeks).toFixed(2));
    } else {
      setText("impact_surf_annuel", "0");
    }
    updateTotals();
  }

  // Fourchette EcoLogits, pondérée par la part de chaque modèle ; le total retient son milieu.
  function updateAi() {
    var tasks = ["chat", "report", "code"];
    var models = checkedTools("ai_model", aiModels);
    var bounds = [0, 1].map(function (side) {
      return weighted("ai_model", models, function (model) { return aiYear(model, side); });
    });
    showHint("ai_model", !models.length && tasks.some(function (task) {
      return positiveNumber(byId("ai_" + task).value) > 0;
    }));
    setText("impact_ai_min", bounds[0].toFixed(2));
    setText("impact_ai_max", bounds[1].toFixed(2));
    setText("impact_ai_annuel", ((bounds[0] + bounds[1]) / 2).toFixed(2));
    updateTotals();
  }

  function updateStorage() {
    var size = positiveNumber(byId("storage_google").value) || 0;
    var mix = storageMixes[byId("storage_region").value];
    ["storage_min", "storage_google_annuel", "storage_max"].forEach(function (id, level) {
      setText(id, size ? (size * (STORAGE[level].fixed + STORAGE[level].kwh * mix)).toFixed(2) : "0");
    });
    updateTotals();
  }

  // Le facteur est relu à chaque calcul : l'API Impact CO₂ peut le modifier.
  function travelUpdater(mode, factor) {
    return function () {
      var value = byId("deplacement_" + mode).value;
      setText("impact_" + mode + "_annuel", value !== "" ? (positiveNumber(value) * factor()).toFixed(2) : "0");
      updateTotals();
    };
  }

  // Boutons − et + autour de chaque nombre. Au clavier, les flèches du champ
  // font déjà ce travail : les boutons restent hors de l'ordre de tabulation.
  function addSteppers() {
    document.querySelectorAll('input[type="number"]').forEach(function (input) {
      var label = document.querySelector('label[for="' + input.id + '"]').textContent.trim();
      [-1, 1].forEach(function (direction) {
        var step = direction * (Number(input.dataset.step) || 1);
        var button = document.createElement("button");
        button.type = "button";
        button.className = "step";
        button.tabIndex = -1;
        button.dataset.add = step;
        button.textContent = direction < 0 ? "−" : "+";
        button.setAttribute("aria-label", (direction < 0 ? "−" : "+") + Math.abs(step) + " " + label);
        input.parentElement.insertBefore(button, direction < 0 ? input : null);
      });
      input.parentElement.classList.add("-stepper");
    });
  }

  function stepNumber(button) {
    var input = button.parentElement.querySelector("input");
    var step = Number(button.dataset.add);
    // Arrondi au centième : 0,1 + 0,2 ne doit pas afficher 0,30000000000000004.
    var next = Math.round((positiveNumber(input.value) + step) * 100) / 100;
    input.value = Math.max(Number(input.min) || 0, next);
    fireChange(input);
  }

  var deviceCells = ["device_production_", "device_use_", "device_total_", "device_impact_annuel_"];

  // Numéros affichés sans trou après un retrait ; les id, eux, ne changent pas.
  function numberDevices() {
    document.querySelectorAll(".groupe[data-device-id]").forEach(function (group, index) {
      var title = group.querySelector(".device-title");
      title.textContent = title.textContent.replace(/\d+\s*$/, index + 1);
      deviceCells.forEach(function (prefix) {
        byId(prefix + group.dataset.deviceId).parentElement.querySelector(".box__label").textContent = title.textContent.match(/\S+\s?\d+$/)[0];
      });
    });
  }

  function addDevice() {
    var addButton = this;
    var newId = lastDeviceId += 1;
    deviceCells.forEach(function (prefix) {
      var first = byId(prefix + 1).parentElement;
      var cell = first.cloneNode(true);
      cell.querySelector("[id]").id = prefix + newId;
      first.parentElement.appendChild(cell);
    });

    var copy = document.querySelector('.groupe[data-device-id="1"]').cloneNode(true);
    copy.setAttribute("data-device-id", newId);
    [["model", "model_" + newId], ["lifetime", "lifetime_" + newId], ["quantity", "quantity_" + newId]].forEach(function (pair) {
      var field = copy.querySelector('[data-device-field="' + pair[0] + '"]');
      field.id = pair[1];
      field.setAttribute("name", pair[1]);
      var label = copy.querySelector('label[for="' + pair[0] + '"]');
      if (label) label.htmlFor = pair[1];
    });
    copy.querySelector('[data-device-field="quantity"]').value = 1;
    var remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-device";
    remove.textContent = addButton.dataset.removeLabel;
    remove.addEventListener("click", function () {
      deviceCells.forEach(function (prefix) { byId(prefix + newId).parentElement.remove(); });
      copy.remove();
      numberDevices();
      updateTotals();
      addButton.focus();
    });
    copy.appendChild(remove);
    addButton.before(copy);
    numberDevices();

    var model = copy.querySelector('[data-device-field="model"]');
    fireChange(model);
    model.focus();
  }

  // Le choix explicite de l'anglais empêche la redirection automatique de /.
  document.querySelectorAll("[data-lang-choice]").forEach(function (link) {
    link.addEventListener("click", function () {
      sessionStorage.setItem("lang-chosen", link.getAttribute("data-lang-choice"));
    });
  });

  buildDots();
  addSteppers();
  document.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest(".step");
    if (button) stepNumber(button);
  });
  document.querySelectorAll('[data-device-field="model"]').forEach(fillModels);
  fillTools(byId("visio_tool"), visioTools);
  fillTools(byId("ai_model"), aiModels);
  document.addEventListener("change", function (event) {
    if (event.target.id === "select_country") updateCountry();
    if (event.target.matches("[data-device-field]")) updateDevice(event.target);
  });
  // Résultat mis à jour pendant la frappe, sans attendre la sortie du champ.
  document.addEventListener("input", function (event) {
    if (event.target.matches('input[type="number"]')) fireChange(event.target);
  });
  numberDevices();

  ["visio_tool", "visio_hours", "visio_camera"].forEach(function (id) {
    byId(id).addEventListener("change", updateVisio);
  });
  ["ai_model", "ai_chat", "ai_report", "ai_code"].forEach(function (id) {
    byId(id).addEventListener("change", updateAi);
  });
  byId("surf_hours").addEventListener("change", updateSurf);
  byId("storage_google").addEventListener("change", updateStorage);
  byId("storage_region").addEventListener("change", updateStorage);
  byId("num_emails_without_attachments").addEventListener("change", updateEmails);
  byId("num_emails_with_attachments").addEventListener("change", updateEmails);
  byId("deplacement_plane").addEventListener("change", travelUpdater("plane", function () { return CO2kmavion; }));
  byId("deplacement_train").addEventListener("change", travelUpdater("train", function () { return CO2kmtrain; }));
  byId("deplacement_car").addEventListener("change", travelUpdater("car", function () { return CO2kmvoiture; }));
  document.querySelector(".add-device").addEventListener("click", addDevice);
  byId("next_equivalent").addEventListener("click", function () {
    shownEquivalent = (shownEquivalent + 1) % equivalents.length;
    updateEquivalent();
    byId("total_announce").textContent = byId("total_equivalent_text").textContent;
  });

  function recalculateAll() {
    ["select_country", "visio_hours", "surf_hours", "ai_chat", "storage_google", "num_emails_without_attachments",
      "num_emails_with_attachments", "deplacement_plane", "deplacement_train", "deplacement_car"].forEach(function (id) {
      fireChange(byId(id));
    });
  }

  recalculateAll();
  // Retour arrière ou rechargement : le navigateur remet les saisies après ce premier calcul.
  window.addEventListener("pageshow", recalculateAll);
  if (window.impactCO2Ready) window.impactCO2Ready.then(recalculateAll);
});

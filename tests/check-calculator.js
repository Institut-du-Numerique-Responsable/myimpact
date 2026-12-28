// Exécute le vrai calculateur sur un DOM minimal et compare les totaux à des
// valeurs calculées à la main avec les facteurs de repli (API hors ligne).
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const elements = {};
const documentListeners = {};
const windowListeners = {};

function element(id) {
  const listeners = {};
  return {
    id, value: "", textContent: "", nextElementSibling: { firstChild: { textContent: " km " } }, dataset: {}, style: { setProperty(name, value) { this[name] = value; } }, attributes: {},
    parentElement: { style: { setProperty() {} } }, classList: { toggle(name, on) { this[name] = on; } },
    appendChild() {}, insertBefore() {}, setAttribute(name, value) { this.attributes[name] = value; },
    matches: () => id === "model" || id === "lifetime" || id === "quantity",
    addEventListener(type, listener) { (listeners[type] = listeners[type] || []).push(listener); },
    dispatchEvent(event) {
      event.target = event.currentTarget = this;
      (listeners[event.type] || []).concat(documentListeners[event.type] || []).forEach((listener) => listener(event));
    }
  };
}

const byId = (id) => (elements[id] = elements[id] || element(id));
const set = (id, value) => {
  byId(id).value = value;
  byId(id).dispatchEvent({ type: "change" });
};
const read = (id) => Number(byId(id).dataset.raw || byId(id).textContent);
const near = (id, expected) => assert.ok(Math.abs(read(id) - expected) < 0.011, `${id} : ${read(id)} au lieu de ${expected}`);

const created = [];
const dots = [];
// Règle le curseur de rang donné parmi ceux de la dernière répartition construite.
const slide = (count, rank, value) => {
  const range = created.filter((item) => item.type === "range").slice(-count)[rank];
  range.value = String(value);
  range.dispatchEvent({ type: "input" });
};
const checked = { visio_tool: [], ai_model: [] };
const pick = (id, ...tools) => {
  checked[id] = tools;
  byId(id).dispatchEvent({ type: "change" });
};
const model = byId("model");
const lifetime = byId("lifetime");
const quantity = byId("quantity");
const group = {
  getAttribute: () => "1",
  querySelector: (selector) => (selector.includes("model") ? model : selector.includes("quantity") ? quantity : lifetime)
};
model.closest = lifetime.closest = quantity.closest = () => group;
model.value = "placeholder";
lifetime.value = "3";
byId("select_country").value = "fr";

const context = {
  document: {
    documentElement: { lang: "en" }, readyState: "loading",
    getElementById: byId, createElementNS: () => dots[dots.push(element()) - 1], createElement: () => created[created.push(element()) - 1], createTextNode: (text) => text,
    querySelector: byId,
    querySelectorAll: (selector) => {
      const tools = selector.match(/^#(\w+) input:checked$/);
      if (tools) return checked[tools[1]].map((value) => ({ value }));
      if (selector.includes('"model"')) return [model];
      if (selector.includes("device_impact_annuel_")) return [byId("device_impact_annuel_1")];
      return [];
    },
    addEventListener(type, listener) { (documentListeners[type] = documentListeners[type] || []).push(listener); }
  },
  Event: function (type) { this.type = type; },
  Option: function () {},
  AbortController, setTimeout, clearTimeout,
  fetch: () => Promise.reject(new Error("offline"))
};
context.window = context;
context.addEventListener = (type, listener) => { windowListeners[type] = listener; };
vm.createContext(context);
// Même ordre que dans les pages.
["impactco2-equivalents.js", "devices-en.js", "ai-models.js", "calculator.js", "equipment-additions.js", "electricity-mixes.js"]
  .forEach((file) => vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context));

function choose(type, prefix) {
  const device = context.deviceTypes[type].devices.find((candidate) => candidate.name.startsWith(prefix));
  model.options = [{ parentElement: { dataset: { type } } }];
  model.selectedIndex = 0;
  set("model", device.name);
  return device;
}

(async () => {
  documentListeners.DOMContentLoaded.forEach((listener) => listener());
  await context.impactCO2Ready;
  await null;
  assert.equal(read("total_impact"), 0);

  // Dell Latitude 7450 : 85,58 kg + 13,5 kWh/an × 0,031 × 3 ans, sur 3 ans.
  choose(1, "Dell Latitude 7450");
  near("device_total_1", 85.58 + 13.5 * 0.031 * 3);
  near("device_impact_annuel_1", (85.58 + 13.5 * 0.031 * 3) / 3);
  set("quantity", "2");
  near("device_impact_annuel_1", 2 * (85.58 + 13.5 * 0.031 * 3) / 3);
  set("quantity", "0");
  near("device_impact_annuel_1", 0);
  set("quantity", "1.6");
  near("device_impact_annuel_1", 2 * (85.58 + 13.5 * 0.031 * 3) / 3);
  set("quantity", "");
  near("device_impact_annuel_1", (85.58 + 13.5 * 0.031 * 3) / 3);
  // Le changement de pays recalcule l'équipement.
  set("select_country", "de");
  near("device_use_1", 13.5 * 0.342 * 3);
  set("select_country", "fr");
  set("model", "placeholder");
  near("total_impact", 0);

  // 10 e-mails sans et 2 avec pièce jointe par jour, 5 jours, 46 semaines.
  set("num_emails_without_attachments", "10");
  near("impact_emails_without_attachments_annuel", 9.2);
  set("num_emails_with_attachments", "2");
  near("impact_emails_with_attachments_annuel", 16.1);
  byId("visio_hours").value = "5";
  byId("visio_camera").value = "on";
  // Sans outil précisé : médiane des douze outils.
  pick("visio_tool");
  near("impact_visio_annuel", 5 * 60 * 0.215 / 1000 * 0.403 / 0.237 * 46);
  // Deux outils : moyenne de Teams (0,17) et Webex (0,21).
  pick("visio_tool", "microsoft-teams", "cisco-webex");
  near("impact_visio_annuel", 5 * 60 * 0.19 / 1000 * 0.403 / 0.237 * 46);
  // Teams à 80 % : Webex prend les 20 % restants.
  slide(2, 0, 80);
  near("impact_visio_annuel", 5 * 60 * (0.8 * 0.17 + 0.2 * 0.21) / 1000 * 0.403 / 0.237 * 46);
  pick("visio_tool", "zoom");
  // Caméra allumée : 0,403 / 0,237 ; éteinte : 2,6 fois moins.
  const visio = 5 * 60 * 0.22 / 1000 * 0.403 / 0.237 * 46;
  near("impact_visio_annuel", visio);
  byId("visio_camera").value = "off";
  pick("visio_tool", "zoom");
  near("impact_visio_annuel", visio / 2.6);
  byId("visio_camera").value = "on";
  pick("visio_tool", "zoom");
  set("surf_hours", "10");
  near("impact_surf_annuel", 10 * 19.2 / 1000 * 46);
  set("storage_google", "100");
  const stored = (level, mix) => 100 * ([0.0078, 0.0122, 0.0295][level] + [0.0614, 0.122, 0.216][level] * mix);
  byId("storage_region").value = "fr";
  set("storage_google", "100");
  near("storage_google_annuel", stored(1, 0.031));
  byId("storage_region").value = "ie";
  set("storage_google", "100");
  const storage = stored(1, 0.301);
  near("storage_google_annuel", storage);
  near("storage_min", stored(0, 0.301));
  near("storage_max", stored(2, 0.301));
  const digital = 9.2 + 16.1 + visio + 8.832 + storage;
  near("total_impact_numerique", digital);

  // IA : 20 conversations et 1 rapport par jour, 230 jours, milieu de la fourchette.
  const model55 = context.aiModels.find((candidate) => candidate.key === "gpt-5.5");
  assert.deepEqual([...model55.chat, ...model55.report], [0.6929, 1.399, 8.31, 17.14]);
  byId("ai_chat").value = "20";
  byId("ai_report").value = "1";
  pick("ai_model");
  assert.equal(byId("ai_model_hint").hidden, false);
  pick("ai_model", "gpt-5.5");
  assert.equal(byId("ai_model_hint").hidden, true);
  near("impact_ai_min", (20 * 0.6929 + 8.31) * 230 / 1000);
  near("impact_ai_max", (20 * 1.399 + 17.14) * 230 / 1000);
  near("impact_ai_annuel", 7.74);
  near("total_impact_numerique", digital + 7.74);
  set("ai_code", "-1");
  near("impact_ai_annuel", 7.74);
  // Deux modèles à parts égales, puis 80 / 20.
  const other = context.aiModels.find((candidate) => candidate.key === "claude-opus-5-5");
  const yearly = (candidate, side) => (20 * candidate.chat[side] + candidate.report[side]) * 230 / 1000;
  pick("ai_model", "gpt-5.5", "claude-opus-5-5");
  near("impact_ai_min", (yearly(model55, 0) + yearly(other, 0)) / 2);
  slide(2, 0, 80);
  near("impact_ai_min", 0.8 * yearly(model55, 0) + 0.2 * yearly(other, 0));
  near("impact_ai_max", 0.8 * yearly(model55, 1) + 0.2 * yearly(other, 1));
  pick("ai_model");
  near("impact_ai_annuel", 0);

  set("deplacement_car", "1000");
  near("impact_car_annuel", 255.65);
  // Levier : la voiture remplacée par le train, 1000 km × (0,25565 − 0,00293).
  assert.equal(byId("lever_train").hidden, false);
  assert.equal(byId("lever_train_value").textContent, "−253 kg");
  assert.equal(byId("levers_block").hidden, false);
  set("deplacement_train", "1000");
  near("impact_train_annuel", 2.93);
  set("deplacement_plane", "1000");
  near("impact_plane_annuel", 184.66);
  near("total_impact", digital + 255.65 + 2.93 + 184.66);
  // Répartition : chaque rubrique affiche ses kg, et l'aire des points les suit.
  assert.equal(byId("part_business-trips").textContent, "443 kg");
  assert.equal(byId("part_device").textContent, "0 kg");
  const filled = () => dots.filter((dot) => / -/.test(dot.attributes.class));
  assert.equal(dots.length, 201);
  assert.equal(byId("dot_unit").textContent, "10");
  assert.equal(filled().filter((dot) => dot.attributes.class === "dot -business-trips").length, 45);
  const area = filled().reduce((sum, dot) => sum + dot.style["--size"] ** 2, 0) * 10;
  assert.ok(Math.abs(area - read("total_impact")) < 1, `aire des points : ${area}`);
  assert.equal(byId("breakdown_empty").hidden, true);
  assert.equal(byId("equivalents_block").hidden, false);
  assert.equal(byId("cloud").classList["is-empty"], false);

  assert.equal(read("total_bar"), read("total_impact"));
  assert.equal(byId("total_equivalent").hidden, false);
  assert.equal(byId("total_equivalent_text").textContent, byId("impact_eq_car_km").textContent + " km");
  byId("next_equivalent").dispatchEvent({ type: "click" });
  assert.equal(byId("total_equivalent_text").textContent, byId("impact_eq_beef_meal").textContent + " km");

  // Au-delà de 2 t, le point change de valeur et le trait descend.
  set("deplacement_plane", "20000");
  assert.equal(byId("dot_unit").textContent, "50");
  assert.equal(dots[200].attributes.y1, 8);
  set("deplacement_plane", "1000");

  // Boutons − et + : pas du bouton, arrêt au minimum du champ.
  const press = (id, add) => {
    const button = { dataset: { add: String(add) }, parentElement: { querySelector: () => byId(id) }, closest: () => button };
    documentListeners.click.forEach((listener) => listener({ target: button }));
  };
  press("deplacement_train", 100);
  assert.equal(Number(byId("deplacement_train").value), 1100);
  near("impact_train_annuel", 1100 * 0.00293);
  byId("surf_hours").min = "0";
  set("surf_hours", "0.5");
  press("surf_hours", -1);
  assert.equal(Number(byId("surf_hours").value), 0);
  byId("quantity").min = "1";
  set("quantity", "1");
  press("quantity", -1);
  assert.equal(Number(byId("quantity").value), 1);

  // Saisies remises par le navigateur sans événement : pageshow recalcule tout.
  byId("surf_hours").value = "10";
  byId("num_emails_with_attachments").value = "4";
  windowListeners.pageshow();
  near("impact_surf_annuel", 8.832);
  near("impact_emails_with_attachments_annuel", 32.2);

  // Une saisie négative ne réduit pas le total.
  set("deplacement_car", "-1000");
  near("impact_car_annuel", 0);

  // Les modèles à valeur générique suivent la catégorie ADEME.
  const generic = context.impactCO2EquipmentDevices;
  generic.smartphone.production = 60;
  generic.smartphone.usage = 9;
  const oppo = context.deviceTypes[2].devices.find((device) => device.name.startsWith("OPPO"));
  assert.deepEqual([oppo.production, oppo.usage], [60, 9]);
  console.log("OK : calcul des équipements, usages et déplacements contrôlé");
})().catch((error) => {
  console.error(error);
  process.exit(1);
});

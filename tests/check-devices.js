// Équipements : mêmes facteurs partout, noms génériques traduits dans chaque langue.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "devices.js"), "utf8");

function load(lang) {
  const context = { document: { documentElement: { lang } } };
  vm.runInNewContext(source, context);
  return context.deviceTypes;
}

const factors = (types) => JSON.stringify(types.map((type) => type.devices.map((device) => [device.production, device.usage])));
const english = load("en");

["fr", "nl", "de", "es", "it"].forEach((lang) => {
  const types = load(lang);
  assert.equal(factors(types), factors(english));
  types.forEach((type) => type.devices.forEach((device) => {
    assert.doesNotMatch(device.name, /\b(other|inches|printers?)\b/, `nom non traduit en ${lang}`);
  }));
});

console.log("OK : équipements contrôlés dans les six langues");

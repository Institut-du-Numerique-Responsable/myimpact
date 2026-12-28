// SPDX-License-Identifier: ODbL-1.0
// Intensité carbone moyenne de l'électricité en 2025, en kg CO₂e/kWh.
// Source : Electricity Maps (https://www.electricitymaps.com/), données
// republiées par CO2.js 0.19.0 (yearly_2025) sous Open Database License.
// Mise à jour annuelle : docs/maintenance.md.
var countries = [
  {"indicator": "fr", "energyMix": 0.031},
  {"indicator": "be", "energyMix": 0.18},
  {"indicator": "ch", "energyMix": 0.05},
  {"indicator": "de", "energyMix": 0.342},
  {"indicator": "at", "energyMix": 0.163},
  {"indicator": "es", "energyMix": 0.136},
  {"indicator": "it", "energyMix": 0.286},
  {"indicator": "lu", "energyMix": 0.212},
  {"indicator": "nl", "energyMix": 0.253},
  {"indicator": "ma", "energyMix": 0.516},
  {"indicator": "tn", "energyMix": 0.483},
  {"indicator": "gb", "energyMix": 0.176},
  {"indicator": "pl", "energyMix": 0.565},
  {"indicator": "ro", "energyMix": 0.3},
  {"indicator": "pt", "energyMix": 0.117}
];
// Lieux d'hébergement proposés pour le stockage cloud, même source et même année.
// "ie" (Irlande) représente l'Europe hors France.
var storageMixes = {"fr": 0.031, "ie": 0.301, "us": 0.414};

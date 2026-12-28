// Équipements d'origine, communs aux six langues : fabrication en kg CO₂e, usage en kWh par an.
// Logique de calcul : calculator.js.
var deviceTypes = [
  {
    "name": "Desktop Computer",
    "devices": [
      {"name": "Apple iMac 21,5 inches", "production": 406.16, "usage": 151},
      {"name": "Apple iMac 27 inches", "production": 589.98, "usage": 151},
      {"name": "Apple iMac Pro", "production": 674.28, "usage": 151},
      {"name": "Apple Mac Mini", "production": 486.6, "usage": 151},
      {"name": "Lenovo ThinkStation", "production": 994.38, "usage": 151},
      {"name": "Lenovo Ideacentre", "production": 487.79, "usage": 151},
      {"name": "Lenovo Legion", "production": 499.03, "usage": 151},
      {"name": "Lenovo other", "production": 420.32, "usage": 151},
      {"name": "HP Thin", "production": 111.13, "usage": 151},
      {"name": "HP Workstation", "production": 807.01, "usage": 151},
      {"name": "HP other", "production": 484.74, "usage": 151},
      {"name": "Fujitsu Primergy", "production": 2536.74, "usage": 151},
      {"name": "Fujitsu other", "production": 478.11, "usage": 151},
      {"name": "Dell", "production": 320.86, "usage": 151},
      {"name": "Desktop other", "production": 294.93, "usage": 151}
    ]
  },
  {
    "name": "Laptop",
    "devices": [
      {"name": "Dell Latitude", "production": 266.02, "usage": 48},
      {"name": "HP", "production": 301.98, "usage": 48},
      {"name": "Lenovo Thinkpad & X1", "production": 314.41, "usage": 48},
      {"name": "Lenovo Ideapad", "production": 271.4, "usage": 48},
      {"name": "Lenovo Chromebook", "production": 225.58, "usage": 48},
      {"name": "Lenovo Legion / Yoga", "production": 279.94, "usage": 48},
      {"name": "Lenovo other", "production": 264.28, "usage": 48},
      {"name": "Laptop other", "production": 331.48, "usage": 48}
    ]
  },
  {
    "name": "Smartphone",
    "devices": [
      {"name": "Phone other < 128Go", "production": 44.07, "usage": 1.5},
      {"name": "Phone other > 128Go", "production": 58.33, "usage": 1.5}
    ]
  },
  {
    "name": "Tablet",
    "devices": [
      {"name": "Apple iPad", "production": 123.23, "usage": 5},
      {"name": "Dell", "production": 180.05, "usage": 5},
      {"name": "HP Elite", "production": 161.15, "usage": 5},
      {"name": "Tablet other", "production": 135.39, "usage": 5}
    ]
  },
  {
    "name": "Screen",
    "devices": [
      {"name": "Apple LED Cinema", "production": 485.2, "usage": 50},
      {"name": "Screen other", "production": 348.6, "usage": 50}
    ]
  },
  {
    "name": "Printer",
    "devices": [
      {"name": "Large size printer", "production": 717.79, "usage": 71},
      {"name": "Office multifunction printers", "production": 234.4, "usage": 71}
    ]
  }
];

// Noms traduits ; un nom absent d'une langue reste tel quel.
(function () {
  "use strict";

  var names = {
    fr: {
      "Desktop Computer": "PC bureau",
      "Apple iMac 21,5 inches": "Apple iMac 21,5 pouces",
      "Apple iMac 27 inches": "Apple iMac 27 pouces",
      "Lenovo other": "Lenovo autre",
      "HP other": "HP autre",
      "Fujitsu other": "Fujitsu autre",
      "Desktop other": "Desktop autre",
      "Laptop": "PC portable",
      "Laptop other": "Laptop autre",
      "Phone other < 128Go": "Téléphone autre < 128Go",
      "Phone other > 128Go": "Téléphone autre > 128Go",
      "Tablet": "Tablette",
      "Tablet other": "Tablette autre",
      "Screen": "Écran",
      "Screen other": "Écran autre",
      "Printer": "Imprimante",
      "Large size printer": "Télécopieur grande taille",
      "Office multifunction printers": "Imprimantes multifonction de bureau"
    },
    nl: {
      "Desktop Computer": "Desktopcomputer",
      "Apple iMac 21,5 inches": "Apple iMac 21,5 inch",
      "Apple iMac 27 inches": "Apple iMac 27 inch",
      "Lenovo other": "Lenovo overig",
      "HP other": "HP overig",
      "Fujitsu other": "Fujitsu overig",
      "Desktop other": "Desktop overig",
      "Laptop other": "Laptop overig",
      "Phone other < 128Go": "Smartphone overig < 128 GB",
      "Phone other > 128Go": "Smartphone overig > 128 GB",
      "Tablet other": "Tablet overig",
      "Screen": "Beeldscherm",
      "Screen other": "Beeldscherm overig",
      "Large size printer": "Grootformaatprinter",
      "Office multifunction printers": "Multifunctionele kantoorprinter"
    },
    de: {
      "Desktop Computer": "Desktop-Computer",
      "Apple iMac 21,5 inches": "Apple iMac 21,5 Zoll",
      "Apple iMac 27 inches": "Apple iMac 27 Zoll",
      "Lenovo other": "Lenovo andere",
      "HP other": "HP andere",
      "Fujitsu other": "Fujitsu andere",
      "Desktop other": "Desktop-Computer andere",
      "Laptop other": "Laptop andere",
      "Phone other < 128Go": "Smartphone andere < 128Go",
      "Phone other > 128Go": "Smartphone andere > 128Go",
      "Tablet other": "Tablet andere",
      "Screen": "Bildschirm",
      "Screen other": "Bildschirm andere",
      "Printer": "Drucker",
      "Large size printer": "Großformatdrucker",
      "Office multifunction printers": "Büro-Multifunktionsdrucker"
    },
    es: {
      "Desktop Computer": "Ordenador de sobremesa",
      "Apple iMac 21,5 inches": "Apple iMac 21,5 pulgadas",
      "Apple iMac 27 inches": "Apple iMac 27 pulgadas",
      "HP other": "HP otro",
      "Fujitsu other": "Fujitsu otro",
      "Desktop other": "Sobremesa otro",
      "Laptop": "Portátil",
      "Lenovo other": "Lenovo otro",
      "Laptop other": "Portátil otro",
      "Phone other < 128Go": "Teléfono otro < 128Go",
      "Phone other > 128Go": "Teléfono otro > 128Go",
      "Tablet": "Tableta",
      "Tablet other": "Tableta otro",
      "Screen": "Pantalla",
      "Screen other": "Pantalla otro",
      "Printer": "Impresora",
      "Large size printer": "Impresora gran formato",
      "Office multifunction printers": "Impresora multifunción de oficina"
    },
    it: {
      "Desktop Computer": "Computer fisso",
      "Apple iMac 21,5 inches": "Apple iMac 21,5 pollici",
      "Apple iMac 27 inches": "Apple iMac 27 pollici",
      "Lenovo other": "Lenovo altro",
      "HP other": "HP altro",
      "Fujitsu other": "Fujitsu altro",
      "Desktop other": "Computer fisso altro",
      "Laptop other": "Laptop altro",
      "Phone other < 128Go": "Telefono altro < 128Go",
      "Phone other > 128Go": "Telefono altro > 128Go",
      "Tablet other": "Tablet altro",
      "Screen": "Monitor",
      "Screen other": "Monitor altro",
      "Printer": "Stampante",
      "Large size printer": "Stampante grande formato",
      "Office multifunction printers": "Stampante multifunzione da ufficio"
    }
  }[document.documentElement.lang] || {};

  deviceTypes.forEach(function (type) {
    type.name = names[type.name] || type.name;
    type.devices.forEach(function (device) { device.name = names[device.name] || device.name; });
  });
}());

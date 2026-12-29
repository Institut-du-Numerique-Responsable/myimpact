<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Institut-du-Numerique-Responsable/.github/main/profile/assets/inr-logo-horizontal-blanc.svg">
    <img src="https://raw.githubusercontent.com/Institut-du-Numerique-Responsable/.github/main/profile/assets/inr-logo-horizontal-couleur.svg" alt="Institut du Numérique Responsable" width="300">
  </picture>
</p>

🇫🇷 [Lire en français](README.fr.md)

# MyImpact — Digital Environmental Footprint Calculator

MyImpact is a free, open-source, browser-based calculator that helps individuals estimate the annual climate impact of their professional digital equipment, online activities, generative AI use, cloud storage, email and business travel.

The calculator reports results in kilograms of carbon-dioxide equivalent (`kgCO₂e`). All calculations run locally in the browser: answers entered in the calculator are not sent to a backend.

Live website: [myimpact.isit-europe.org](https://myimpact.isit-europe.org)

![French MyImpact interface showing equipment inputs, the yearly total and its breakdown as coloured dots](img/myimpact-interface-fr.png)

## Version 2.0.0

Version 2.0.0 is the new 2027 version. It redesigns the interface: a field of 200 dots fills up as you type, the results stay visible next to the form, and the layout uses the full width of the screen. Emission factors and formulas are the same as in version 1.4.

## Version 1.4.0

Version 1.4.0 adds a generative AI section based on EcoLogits, aligns the car, train and generic equipment factors with the Impact CO₂ API, and documents how to integrate other open projects.

## Version 1.3.0

Version 1.3.0 improves privacy, accessibility and input reliability, and extends the equipment catalogue with:

- Internet box / Wi-Fi router;
- USB flash drive;
- external SSD;
- external hard drive;
- external webcam, manufacturing impact only.

The webcam hardware footprint is deliberately separated from video-conferencing usage. Network transfer and service usage remain calculated in the video-conferencing section, preventing the hardware and usage scopes from being confused.

## Available languages

| Language | Path |
|---|---|
| English | `/` |
| French | `/fr/` |
| Dutch | `/nl/` |
| German | `/de/` |
| Spanish | `/es/` |
| Italian | `/it/` |

## What MyImpact calculates

The calculator covers seven areas:

1. **Equipment** — manufacturing and electricity use of computers, phones, tablets, displays, printers, network equipment, external storage and webcam hardware.
2. **Online activity** — video conferencing and web browsing.
3. **Generative AI** — text conversations, reports and coding tasks, for eight models.
4. **Cloud storage** — annual footprint estimated per stored gigabyte.
5. **Email** — messages sent with and without attachments.
6. **Business travel** — plane, train and car travel.
7. **Results** — annual totals, comparisons and illustrative equivalents.

The result is an estimate, not a product-level life-cycle assessment. Hardware declarations, electricity mixes, lifetimes and usage patterns all carry uncertainty.

## Reading the interface

<img src="img/myimpact-interface-mobile-fr.png" alt="MyImpact on a phone, in French: field of dots and category list at the top, total fixed at the bottom of the screen" width="260" align="right">

- **Field of dots.** It holds 200 dots. One dot is 10 kg CO₂e and the line marks 2 tonnes a year, the 2050 target per person. When the total overflows, a dot becomes 50 then 100 kg and the line moves down. Above 20 tonnes the field stays full; the total in figures remains exact.
- **Colours.** Each category keeps the same colour in its heading, the category list and the field. Hovering over a category in the list isolates its dots.
- **Category list.** It shows the kg and share of each category, and each row links to its inputs.
- **Inputs.** The − and + buttons adjust each number. On a keyboard, the up and down arrows change the value by one.
- **What I can reduce.** The three largest yearly savings, calculated from the inputs.
- **Screens.** From 1000 px wide, the results stay visible to the right of the form. Below that, the total stays at the bottom of the screen.

<br clear="right">

## Equipment model

For each device, MyImpact stores:

- `production`: embodied climate impact in `kgCO₂e`;
- `usage`: estimated annual electricity consumption in `kWh`;
- the user-selected lifetime;
- the electricity mix of the selected country.

The annual impact is calculated as:

```text
(production + annual electricity × electricity factor × lifetime) / lifetime
```

New version 1.3 equipment factors are maintained in [`equipment-additions.js`](equipment-additions.js). The selector combines generic ADEME archetypes with recent manufacturer examples. Manufacturer declarations use different configurations, geographies and life-cycle methods: these entries support an estimate and must not be used to rank products or brands.

### Version 1.3 equipment factors

| Equipment | Embodied impact | Annual electricity | Main source |
|---|---:|---:|---|
| Internet box / Wi-Fi router | 36.1 kgCO₂e | 87.6 kWh | BoaviztAPI / ADEME Base Empreinte |
| USB flash drive | 6.25 kgCO₂e | 0.1314 kWh | BoaviztAPI / ADEME Base Empreinte |
| External SSD | 109 kgCO₂e | 1.095 kWh | BoaviztAPI / ADEME Base Empreinte |
| External hard drive | 15.8 kgCO₂e | 3.3945 kWh | BoaviztAPI / ADEME Base Empreinte |
| External webcam | 3.17 kgCO₂e | Not included | Logitech C920e PCF, manufacturing phase |

The webcam value represents 56% of the verified 5.66 kgCO₂e product footprint published for the Logitech C920e. Its electricity and video traffic are excluded from this equipment entry. Video-conferencing usage is calculated separately.

The equipment selector also provides two current generic choices: **recent laptop, including MacBook** and **recent smartphone, including iPhone**. Their embodied values come from the detailed Impact CO₂/ADEME categories (`ordinateurportable` and `smartphone`) and are refreshed through the API. Impact CO₂ expresses use as `kgCO₂e/year`; MyImpact converts that value to annual electricity using its French electricity factor (`0.052 kgCO₂e/kWh`) before applying the location selected by the user. The Apple names in these two generic entries are only family-selection examples.

Entries explicitly dated from 2010 to 2014 have been removed from the lists. The following recent examples cover computers from Apple, Dell, HP and Lenovo, and phones from Apple, Samsung and OPPO:

| Model | Year | Manufacturing | Annual electricity | Data scope |
|---|---:|---:|---:|---|
| Apple MacBook Air 13-inch M4 | 2025 | 85.2 kgCO₂e | 27.016 kWh | Apple production; generic ADEME use |
| Apple MacBook Air M2 256GB | 2022 | 101.43 kgCO₂e | 27.016 kWh | Boavizta/Apple production; generic ADEME use |
| Dell Latitude 7450 | 2024 | 85.58 kgCO₂e | 13.5 kWh | Dell model data |
| Dell XPS 9320 | 2022 | 334.78 kgCO₂e | 16 kWh | Boavizta/Dell model data |
| HP EliteBook 8 G2i 14-inch | 2026 | 159.31 kgCO₂e | 13 kWh | HP European model data |
| HP Spectre x360 16-inch | 2022 | 182.16 kgCO₂e | 26.41 kWh | Boavizta/HP model data |
| Lenovo ThinkPad X1 Carbon Gen 8 | 2020 | 151.2 kgCO₂e | 18.4 kWh | Generic ADEME production; Lenovo/ENERGY STAR use |
| Apple iPhone 16 128GB | 2024 | 44.8 kgCO₂e | 8.077 kWh | Apple production; generic ADEME use |
| Samsung Galaxy S25 | 2025 | 40.216 kgCO₂e | 8.077 kWh | Samsung European production; generic ADEME use |
| OPPO Find X5 Pro | 2022 | 55.4 kgCO₂e | 8.077 kWh | Generic ADEME smartphone values; model name only |

Apple and Samsung manufacturing figures are calculated from the total product footprint multiplied by the manufacturing share disclosed in their reports. HP follows the same calculation using its European total and manufacturing share. Dell reports manufacturing and annual TEC directly. The three 2022 entries sourced through Boavizta use the same formula (`gwp_total × gwp_manufacturing_ratio`); their values are 147 × 0.69, 380 × 0.881 and 264 × 0.69 respectively. The Dell and HP rows provide annual TEC, while Apple does not, so the Apple use value remains generic. Lenovo publishes a product footprint and ENERGY STAR use value but does not isolate manufacturing, while OPPO states that it conducts product LCAs without publishing a per-model result for the Find X5 Pro; MyImpact therefore labels their substituted ADEME values as generic.

The Boavizta database itself warns that manufacturer PCFs have large uncertainties and differing methods. MyImpact consequently exposes their provenance and does not present cross-brand comparisons as precise measurements.

### Electricity mixes

Each factor is the average carbon intensity of the country in 2025, from [Electricity Maps](https://www.electricitymaps.com/). MyImpact takes these values from [CO2.js 0.19.0](https://developers.thegreenwebfoundation.org/co2js/data/electricity-maps/), which republishes them under the [ODbL](LICENSES/ODbL-1.0.txt). The file [`electricity-mixes.js`](electricity-mixes.js) stays under that licence.

| Location | Electricity factor |
|---|---:|
| France | 0.031 kgCO₂e/kWh |
| Switzerland | 0.05 kgCO₂e/kWh |
| Portugal | 0.117 kgCO₂e/kWh |
| Spain | 0.136 kgCO₂e/kWh |
| Austria | 0.163 kgCO₂e/kWh |
| United Kingdom | 0.176 kgCO₂e/kWh |
| Belgium | 0.18 kgCO₂e/kWh |
| Luxembourg | 0.212 kgCO₂e/kWh |
| Netherlands | 0.253 kgCO₂e/kWh |
| Italy | 0.286 kgCO₂e/kWh |
| Romania | 0.3 kgCO₂e/kWh |
| Germany | 0.342 kgCO₂e/kWh |
| Tunisia | 0.483 kgCO₂e/kWh |
| Morocco | 0.516 kgCO₂e/kWh |
| Poland | 0.565 kgCO₂e/kWh |

## Other calculation factors

| Activity | Factor |
|---|---:|
| Email without attachment | 4 gCO₂e/message |
| Email with attachment | 35 gCO₂e/message |
| Cloud storage | 16.0 gCO₂e/GB/year in France, 48.9 in Europe outside France, 62.7 in the United States |
| Web browsing | 19.2 gCO₂e/hour |
| Thermal car | 0.255652 kgCO₂e/km |
| Train (TGV) | 0.00293 kgCO₂e/km |
| Medium-haul flight | 0.184661 kgCO₂e/km |

Video-conferencing factors vary by platform. When no tool is specified, the calculation uses the median of the twelve tools, 0.215 g per minute. Each value is the average of three situations measured by Greenspector. The calculation multiplies it by 0.65 for audio only and by 1.70 with the camera on, a ratio of 2.6 between the two. These coefficients concern service usage and do not represent webcam manufacturing.

## Generative AI

[`ai-models.js`](ai-models.js) holds the climate impact, in gCO₂e, of three uses defined by the [EcoLogits calculator](https://calculator.ecologits.ai/): a short conversation (400 generated tokens), a five-page report (5,000) and a coding task (100,000). [`tools/build-ai-models.py`](tools/build-ai-models.py) computes these values with the EcoLogits 0.12.0 library. The browser multiplies them by the daily number of uses and 230 working days, without contacting EcoLogits.

EcoLogits counts server electricity and a share of server manufacturing, using the electricity mix of the provider's location. It excludes model training, network transfer and the user's device. It estimates the size of proprietary models and returns a range: MyImpact displays the range and adds its midpoint to the total. Image and video generation are not covered.

## Impact CO₂ API and carbon equivalents

MyImpact retrieves the current comparison and travel factors from the public [Impact CO₂ API](https://impactco2.fr/doc/api), published by ADEME:

- `/api/v1/thematiques/ecv/alimentation` for a meal with beef;
- `/api/v1/thematiques/ecv/numerique` for laptops and smartphones;
- `/api/v1/thematiques/ecv/transport` for thermal cars, high-speed trains (TGV) and medium- and long-haul flights.

The total in `kgCO₂e` is divided by the corresponding API factor to produce each illustrative equivalent. The Paris–New York return-trip comparison uses the long-haul flight factor; the generic flight-distance comparison and business-travel calculation use the medium-haul factor.

MyImpact is a static website and does not expose an API key. Anonymous API requests are supported at the time of this release but may be restricted by Impact CO₂ in the future. [`impactco2-equivalents.js`](impactco2-equivalents.js) therefore embeds the following fallback values, copied from the API on 28 December 2026, so the calculator remains available if the API cannot be reached:

| Equivalent or activity | Fallback factor |
|---|---:|
| Meal with beef | 4.97 kgCO₂e/meal |
| Thermal car | 0.2556524832 kgCO₂e/km |
| Train (TGV) | 0.00293 kgCO₂e/km |
| Medium-haul flight | 0.184661 kgCO₂e/km |
| Long-haul flight | 0.177894 kgCO₂e/km |
| Laptop, manufacturing only | 151.201 kgCO₂e/device |
| Smartphone, manufacturing only | 55.401 kgCO₂e/device |

Users can inspect the [Impact CO₂ carbon comparator](https://impactco2.fr/outils/comparateur#simulateur) and the [downloadable equivalent list](https://impactco2.fr/equivalents.csv). These comparisons are illustrative orders of magnitude, not avoided-emission claims.

## Sources and methodological references

We reread these sources on 28 December 2026. [`docs/sources.md`](docs/sources.md), in French, gives the status of each factor, the three corrections made that day (average footprint in France, web browsing, video conferencing calculation), the remaining limits and the scientific publications consulted on arXiv and HAL.

- [ADEME — Digital purchasing footprint calculator](https://agirpourlatransition.ademe.fr/particuliers/evaluer-son-impact/calculer-impact-achats/calculez-empreinte-carbone-achats-numeriques)
- [ADEME — La face cachée du numérique](https://librairie.ademe.fr/consommer-autrement/5226-guide-pratique-la-face-cachee-du-numerique.html)
- [ADEME Base Empreinte](https://base-empreinte.ademe.fr/)
- [BoaviztAPI routes and equipment archetypes](https://doc.api.boavizta.org/Reference/routes/)
- [Boavizta environmental footprint methodology](https://doc.api.boavizta.org/Explanations/embedded_methodology/)
- [Boavizta environmental-footprint-data (ODbL)](https://github.com/Boavizta/environmental-footprint-data)
- [Datavizta data explorer](https://dataviz.boavizta.org/)
- [EcoDiag by EcoInfo/CNRS](https://ecoinfo.cnrs.fr/ecodiag-calcul/)
- [EcoDiag source code](https://gitlab.in2p3.fr/ecoinfo/ecodiag)
- [EcoInfo overview of digital environmental impacts](https://ecoinfo.cnrs.fr/2019/04/30/introduction-aux-impacts-environnementaux-du-numerique/)
- [Logitech C920e verified product carbon footprint](https://www.logitech.com/content/dam/logitech/en/sustainability/carbon-labeling-messaging/carbon-clarity/pdf/carbon-footprint-webcam-c920e.pdf)
- [Apple MacBook Air M4 Product Environmental Report (2025)](https://www.apple.com/in/environment/pdf/products/notebooks/M4_MacBook_Air_PER_March2025.pdf)
- [Dell Latitude 7450 Life Cycle Assessment (2024)](https://www.delltechnologies.com/asset/en-us/products/laptops-and-2-in-1s/technical-support/latitude-7450-pcf-report.pdf)
- [HP EliteBook 8 G2i 14-inch Product Carbon Footprint (2026)](https://h20195.www2.hp.com/v2/getpdf.aspx/c09270910.pdf)
- [Lenovo ThinkPad X1 Carbon Gen 8 Product Carbon Footprint (2020)](https://static.lenovo.com/ww/docs/regulatory/eco-declaration/pcf-thinkpad-x1-carbon-8th-update.pdf)
- [Apple iPhone 16 Product Environmental Report (2024)](https://www.apple.com/environment/pdf/products/iphone/iPhone_16_and_iPhone_16_Plus_PER_Sept2024.pdf)
- [Samsung Galaxy S25 Product Environmental Report (2025)](https://www.samsung.com/global/sustainability/landing_hub-file/AZUXQCVKIiwALYMV/Galaxy_S25_Environmental_Report_EN_2503.pdf)
- [OPPO 2025 Sustainability Report announcement](https://www.oppo.com/en/newsroom/press/oppo-2025-sustainability-report/)
- [Rapport MesoNET - GT GES — GENCI, 2024](https://hal.science/hal-04728710)
- [EcoLogits](https://ecologits.ai/) and its [source code](https://github.com/mlco2/ecologits)
- [Greenspector video-conferencing study](https://greenspector.com/fr/quelle-application-mobile-de-visioconference-pour-reduire-votre-impact-edition-2021/)
- [ENERGY STAR](https://www.energystar.gov/)
- [Nos Gestes Climat — Internet](https://nosgestesclimat.fr/documentation/num%C3%A9rique/internet)
- [Electricity Maps — annual carbon intensity of electricity, republished by CO2.js (ODbL)](https://developers.thegreenwebfoundation.org/co2js/data/electricity-maps/)
- [Impact CO₂ carbon comparator](https://impactco2.fr/outils/comparateur#simulateur)
- [Impact CO₂ API documentation](https://impactco2.fr/doc/api)

EcoDiag is included as a methodological reference for equipment inventory, stock/flow approaches and lifetime allocation. Its historical `2020.043` data file uses generic factors (not product-level declarations), including 210 kgCO₂e and 48 kWh/year for a laptop and 63 kgCO₂e and 5 kWh/year for a smartphone. MyImpact therefore retains the newer Impact CO₂/ADEME generic categories and manufacturer reports for the selector. Boavizta and EcoDiag share part of their manufacturer-data collection work; these sources should not be treated as independent measurements when assessing uncertainty. The [Rémi Cailletaud EcoDiag repository](https://gitlab.in2p3.fr/remi.cailletaud/ecodiag) is a historical mirror/fork; the [EcoInfo repository](https://gitlab.in2p3.fr/ecoinfo/ecodiag) remains the canonical project referenced here.

## Privacy

- Calculator answers remain in the browser.
- The browser contacts `impactco2.fr` to refresh seven public carbon factors. These requests expose ordinary connection metadata such as the IP address and user agent to Impact CO₂/ADEME, but contain none of the answers entered in MyImpact. See the [Impact CO₂ privacy policy](https://impactco2.fr/politique-de-confidentialite) and [legal notice](https://impactco2.fr/mentions-legales).
- Matomo is hosted by INR at `analytic.institutnr.org`.
- Analytics are loaded only after explicit consent.
- Privacy and cookie-management links are localized for every supported language.
- DPO contact: [dpo@institutnr.org](mailto:dpo@institutnr.org).

## Accessibility and validation

Version 1.3 restores browser zoom, visible keyboard focus and accessible disclosure state. Dynamically added equipment fields receive unique identifiers. Negative and invalid numeric inputs are normalized to zero.

## Ecodesign

The [ecodesign page](https://myimpact.isit-europe.org/ecodesign.html) gives the audit results for the site, measured with [nr-analysis-cli](https://github.com/Institut-du-Numerique-Responsable/nr-analysis-cli) 2.2.0, the open-source audit tool of the Institut du Numérique Responsable.

## Technical stack

- static HTML5, CSS and JavaScript;
- plain JavaScript without framework or library: `calculator.js` holds the logic shared by the six languages;
- self-hosted Matomo analytics;
- the public Impact CO₂ API, with local fallback factors;
- self-hosted Montserrat variable font;
- no application backend and no build step.

## Run locally

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

## Verification

Ruby and Node.js are required for the static checks:

```bash
ruby tests/check-static.rb   # also runs the two Node.js tests
```

The checks cover local links, the accessible viewport, consent configuration, direct Matomo loading, input validation, dynamic identifiers, JavaScript syntax for all six calculators, and the computed totals. GitHub Actions runs them on every pull request.

## Project structure

```text
myimpact/
├── index.html
├── calculator.js
├── devices.js
├── equipment-additions.js
├── cookie-consent.js
├── stylesheet-inr.css
├── impactco2-equivalents.js
├── fr/ nl/ de/ es/ it/
├── tests/
├── tools/build-seo.py
├── docs/
├── sitemap.xml
├── robots.txt
├── llms.txt
└── llms-full.txt
```

## Search engines and answer engines

`hreflang` links, structured data, `sitemap.xml` and `llms-full.txt` are
**generated** across the 29 pages and six languages:

```bash
python3 tools/build-seo.py
```

Run it after adding or renaming a page, and after revising the impact factors.
The site also ships `llms.txt` and `CITATION.cff` so that answer engines can
quote it accurately. See [`docs/seo.md`](docs/seo.md).

## Operations documentation

Written in French, for the team that maintains the site:

| Document | Contents |
|---|---|
| [`docs/architecture.md`](docs/architecture.md) | File layout, calculation flow, analytics, security headers and CSP |
| [`docs/deploiement.md`](docs/deploiement.md) | Publishing to production, post-deployment checks, rollback, prod/repository comparison |
| [`docs/seo.md`](docs/seo.md) | SEO generator, files for answer engines, attribution, IndexNow |
| [`docs/sources.md`](docs/sources.md) | Source register, in French: value, file, source and status of each factor, known gaps |
| [`docs/audit-rgaa-2026-12-29.md`](docs/audit-rgaa-2026-12-29.md) | RGAA 4.1 accessibility pre-audit, in French: 106-criteria grid, fixes, points to confirm |
| [`docs/maintenance.md`](docs/maintenance.md) | Third-party library updates, impact factors, adding a language, legal notices, schedule |

## Contributors and history

| Version | Date | Main changes |
|---|---|---|
| 1.0 | 2020 | Initial architecture by Julien Gontier (Decathlon) |
| 1.1 | July 2022 | Updated indicators and new sections by athom |
| 1.2 | 2026 | Updated sources, German/Spanish/Italian translations, privacy and SEO work by Guillaume Gallon / INR France |
| 1.3 | 2026 | Consent, accessibility, validation, tests and additional equipment families |
| 1.4 | 2026 | Generative AI section (EcoLogits), factors aligned with Impact CO₂, licence rules for integrated projects, 2025 electricity mixes (Electricity Maps) |
| 2.0 | 2027 | New interface: field of dots, results panel, full-width responsive layout |

MyImpact is maintained by:

- [Institut du Numérique Responsable — INR France](https://institutnr.org)
- [ISIT Belgium](https://isit-be.org)
- [ISIT Switzerland](https://isit-ch.org/)

## Acknowledgements

We warmly thank everyone who has helped create, maintain and improve MyImpact:

- **Julien Gontier (Decathlon)** for the original calculator architecture released to INR in 2020;
- **athom** for the 2022 indicator update and additional sections;
- **Guillaume Gallon and INR France** for the 2026 maintenance, translations, privacy, accessibility, validation and equipment updates;
- the **INR France, ISIT Belgium and ISIT Switzerland** communities for maintaining and reviewing the project;
- **EcoInfo/CNRS and the EcoDiag contributors** for their open methodology and work on IT equipment inventories;
- the **EcoLogits contributors and GenAI Impact** for their open library and methodology on generative AI;
- the **Boavizta contributors** for their open data, documented archetypes and environmental-impact methodology;
- the **Impact CO₂ team and ADEME** for maintaining a free API, an open comparator and regularly updated carbon-equivalent data;
- **Umweltbundesamt**, **Greenspector**, **ENERGY STAR** and the manufacturers publishing reviewed product environmental reports for making the underlying studies available.

The complete commit history remains the authoritative record of individual code contributions. Thank you to every contributor who reports an issue, improves a translation, reviews a factor or submits a signed contribution.

Contributions must follow [`CONTRIBUTING.md`](CONTRIBUTING.md), including the Developer Certificate of Origin sign-off.

## License and third-party material

MyImpact source code is released under the [EUPL-1.2](LICENSES/EUPL-1.2.txt) and its content (texts, translations, documentation, screenshots) under [CC BY 4.0](LICENSES/CC-BY-4.0.txt): organisations may use, adapt and redistribute the calculator, including commercially, provided they credit "MyImpact, Institut du Numérique Responsable (INR)". INR and ISIT names, logos and trademarks are not covered (see [LICENSE](LICENSE)). Versions published before 2 September 2026 remain reusable under CC0 1.0 Universal. `ai-models.js`, computed with EcoLogits, is under [MPL-2.0](LICENSES/MPL-2.0.txt). [`CONTRIBUTING.md`](CONTRIBUTING.md#integrating-third-party-open-projects) explains how to integrate other open projects. Third-party libraries, fonts, icons, logos, trademarks and source data are excluded from this licence and remain subject to their respective terms. See [Third-party notices](THIRD_PARTY_NOTICES.md).

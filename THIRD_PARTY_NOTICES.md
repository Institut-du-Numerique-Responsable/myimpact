# Third-party notices

The repository-level `LICENSE` applies only to material for which the MyImpact contributors hold the necessary rights. Third-party components remain subject to their own licenses below.

## Font Awesome Free icons

The decorative `plus`, `chart-pie`, `burger`, `car`, `plane-departure`, `laptop` and `mobile-screen-button` SVG icons embedded in the calculator pages come from **Font Awesome Free 7.3.1**, copyright Fonticons, Inc.

The SVG icons are licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Source: [Font Awesome Free](https://fontawesome.com/).

No Font Awesome Pro asset is distributed by this repository.

## Montserrat

The self-hosted Montserrat variable font is copyright 2024 The Montserrat.Git Project Authors and is distributed under the SIL Open Font License 1.1. See [`fonts/OFL.txt`](fonts/OFL.txt).

## tarteaucitron.js

tarteaucitron.js is copyright AmauriC and is distributed under the MIT License. Its complete notice is retained in [`tarteaucitron/LICENSE`](tarteaucitron/LICENSE).

## Boavizta environmental footprint data

Selected manufacturer Product Carbon Footprint records are adapted from the [Boavizta environmental-footprint-data database](https://github.com/Boavizta/environmental-footprint-data), made available under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Individual database contents are licensed under the Database Contents License. MyImpact identifies the adapted entries and documents the calculations applied to them in the README.

## Electricity Maps

The values in `electricity-mixes.js` are the 2025 average carbon intensities published by [Electricity Maps](https://www.electricitymaps.com/). MyImpact extracted 15 countries, plus Ireland and the United States for cloud storage, from [CO2.js 0.19.0](https://github.com/thegreenwebfoundation/co2.js) (`yearly_2025`), which republishes them under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/), and converted them from grams to kilograms. MyImpact distributes `electricity-mixes.js` under the same licence. See [`LICENSES/ODbL-1.0.txt`](LICENSES/ODbL-1.0.txt).

## MesoNET report

The cloud storage calculation in `calculator.js` derives its factors from the « Rapport MesoNET - GT GES » by Gaël Guennebaud, Françoise Berthoud, David Benaben, Pierre-Emmanuel Guérin, Marco Leoni and Marc Odunlami (GENCI, 2024, [hal-04728710](https://hal.science/hal-04728710)), published under the [Creative Commons Attribution 4.0 licence](https://creativecommons.org/licenses/by/4.0/). MyImpact split each published value into a share without electricity and an electricity consumption. [`docs/sources.md`](docs/sources.md) describes the calculation.

## EcoLogits

The values in `ai-models.js` are computed with [EcoLogits 0.12.0](https://github.com/mlco2/ecologits), a library by GenAI Impact distributed under the [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/). See [`LICENSES/MPL-2.0.txt`](LICENSES/MPL-2.0.txt). MyImpact distributes `ai-models.js` under the same licence, because its values derive from the EcoLogits model data.

The EcoLogits methodology and the [EcoLogits calculator](https://github.com/mlco2/ecologits-calculator) are licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). MyImpact cites them and reuses the token counts of three calculator scenarios (400, 5,000 and 100,000). This repository contains neither their text nor their code.

Reference: Rincé, S. and Banse, A. (2025). *EcoLogits: Evaluating the Environmental Impacts of Generative AI*. Journal of Open Source Software, 10(111), 7471. <https://doi.org/10.21105/joss.07471>

## Trademarks

INR, ISIT and product or company names cited by the calculator are trademarks or trade names of their respective owners. Their descriptive use identifies organisations, equipment families, software or documented sources and does not imply sponsorship or endorsement.

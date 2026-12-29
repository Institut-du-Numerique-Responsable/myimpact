<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Institut-du-Numerique-Responsable/.github/main/profile/assets/inr-logo-horizontal-blanc.svg">
    <img src="https://raw.githubusercontent.com/Institut-du-Numerique-Responsable/.github/main/profile/assets/inr-logo-horizontal-couleur.svg" alt="Institut du Numérique Responsable" width="300">
  </picture>
</p>

🇬🇧 [English version](README.md)

# MyImpact — Calculatrice d'empreinte environnementale du numérique

MyImpact est une calculatrice gratuite et open source, utilisable dans le navigateur. Elle aide chacun à estimer l'impact climatique annuel de ses équipements numériques professionnels, de ses activités en ligne, de son usage de l'IA générative, de son stockage cloud, de ses emails et de ses déplacements professionnels.

La calculatrice exprime les résultats en kilogrammes d'équivalent dioxyde de carbone (`kgCO₂e`). Tous les calculs s'exécutent localement dans le navigateur : les réponses saisies dans la calculatrice ne sont pas envoyées à un serveur.

Site en ligne : [myimpact.isit-europe.org](https://myimpact.isit-europe.org)

![Interface française de MyImpact montrant la saisie des équipements, le total annuel et sa répartition en points de couleur](img/myimpact-interface-fr.png)

## Version 2.0.0

La version 2.0.0 est la nouvelle version 2027. Elle refond l'interface : un champ de 200 points se remplit pendant la saisie, le bilan reste visible à côté du formulaire et la page occupe toute la largeur de l'écran. Les facteurs d'émission et les formules sont ceux de la version 1.4.

## Version 1.4.0

La version 1.4.0 ajoute une section consacrée à l'IA générative, fondée sur EcoLogits. Elle aligne les facteurs de la voiture, du train et des équipements génériques sur l'API Impact CO₂, et documente l'intégration d'autres projets libres.

## Version 1.3.0

La version 1.3.0 améliore la confidentialité, l'accessibilité et la fiabilité des saisies, et ajoute au catalogue d'équipements :

- box Internet / routeur Wi-Fi ;
- clé USB ;
- SSD externe ;
- disque dur externe ;
- webcam externe, impact de fabrication uniquement.

L'empreinte matérielle de la webcam est volontairement séparée de l'usage de la visioconférence. Le transfert réseau et l'usage du service restent calculés dans la section visioconférence, ce qui évite de confondre le périmètre du matériel et celui de l'usage.

## Langues disponibles

| Langue | Chemin |
|---|---|
| Anglais | `/` |
| Français | `/fr/` |
| Néerlandais | `/nl/` |
| Allemand | `/de/` |
| Espagnol | `/es/` |
| Italien | `/it/` |

## Ce que calcule MyImpact

La calculatrice couvre sept domaines :

1. **Équipements** — fabrication et consommation électrique des ordinateurs, téléphones, tablettes, écrans, imprimantes, équipements réseau, supports de stockage externes et webcams (matériel).
2. **Usage Online** — visioconférence et navigation web.
3. **IA générative** — conversations, rapports et tâches de code, pour huit modèles.
4. **Stockage Cloud** — empreinte annuelle estimée par gigaoctet stocké.
5. **Envoi d'emails** — messages envoyés avec et sans pièce jointe.
6. **Déplacements Pro** — trajets en avion, en train et en voiture.
7. **Mon impact** — totaux annuels, comparaisons et équivalences illustratives.

Le résultat est une estimation, et non une analyse du cycle de vie à l'échelle d'un produit. Les déclarations sur le matériel, les mix électriques, les durées de vie et les habitudes d'usage comportent tous une part d'incertitude.

## Lire l'interface

<img src="img/myimpact-interface-mobile-fr.png" alt="MyImpact sur téléphone : le champ de points et le sommaire en haut, le total collé en bas de l'écran" width="260" align="right">

- **Champ de points.** Il compte 200 points. Un point vaut 10 kg CO₂e et le trait marque 2 tonnes par an, l'objectif 2050 par personne. Quand le total déborde, un point vaut 50 puis 100 kg et le trait descend. Au-delà de 20 tonnes le champ reste plein ; le total chiffré reste exact.
- **Couleurs.** Chaque rubrique garde la même couleur dans son titre, le sommaire et le champ. Le survol d'une rubrique du sommaire isole ses points.
- **Sommaire.** Il affiche les kg et la part de chaque rubrique, et chaque ligne mène à la saisie.
- **Saisie.** Les boutons − et + ajustent chaque nombre. Au clavier, les flèches haut et bas changent la valeur d'une unité.
- **Ce que je peux réduire.** Les trois économies annuelles les plus fortes, calculées sur la saisie.
- **Écrans.** À partir de 1000 px, le bilan reste visible à droite du formulaire. En dessous, le total reste collé en bas.

<br clear="right">

## Modèle de calcul des équipements

Pour chaque appareil, MyImpact enregistre :

- `production` : impact climatique intrinsèque, en `kgCO₂e` ;
- `usage` : consommation électrique annuelle estimée, en `kWh` ;
- la durée d'utilisation choisie par l'utilisateur ;
- le mix électrique du pays sélectionné.

L'impact annuel se calcule ainsi :

```text
(production + électricité annuelle × facteur d'électricité × durée d'utilisation) / durée d'utilisation
```

Les nouveaux facteurs d'équipement de la version 1.3 sont tenus à jour dans [`equipment-additions.js`](equipment-additions.js). Le sélecteur combine des archétypes génériques de l'ADEME et des exemples récents de constructeurs. Les déclarations des constructeurs reposent sur des configurations, des zones géographiques et des méthodes de cycle de vie différentes : ces entrées servent à établir une estimation et ne doivent pas être utilisées pour classer des produits ou des marques.

### Facteurs d'équipement de la version 1.3

| Équipement | Impact intrinsèque | Électricité annuelle | Source principale |
|---|---:|---:|---|
| Box Internet / routeur Wi-Fi | 36.1 kgCO₂e | 87.6 kWh | BoaviztAPI / ADEME Base Empreinte |
| Clé USB | 6.25 kgCO₂e | 0.1314 kWh | BoaviztAPI / ADEME Base Empreinte |
| SSD externe | 109 kgCO₂e | 1.095 kWh | BoaviztAPI / ADEME Base Empreinte |
| Disque dur externe | 15.8 kgCO₂e | 3.3945 kWh | BoaviztAPI / ADEME Base Empreinte |
| Webcam externe | 3.17 kgCO₂e | Non incluse | PCF de la Logitech C920e, phase de fabrication |

La valeur de la webcam représente 56 % de l'empreinte produit vérifiée de 5,66 kgCO₂e publiée pour la Logitech C920e. Cette entrée exclut son électricité et le trafic vidéo. L'usage de la visioconférence est calculé séparément.

Le sélecteur d'équipements propose aussi deux choix génériques actuels : **ordinateur portable récent, dont MacBook** et **smartphone récent, dont iPhone**. Leurs valeurs intrinsèques proviennent des catégories détaillées d'Impact CO₂/ADEME (`ordinateurportable` et `smartphone`) et sont actualisées par l'API. Impact CO₂ exprime l'usage en `kgCO₂e/year` ; MyImpact convertit cette valeur en électricité annuelle avec son facteur d'électricité français (`0.052 kgCO₂e/kWh`), avant d'appliquer la localisation choisie par l'utilisateur. Les noms Apple de ces deux entrées génériques ne sont que des exemples pour aider à choisir une famille.

Les entrées explicitement datées de 2010 à 2014 ont été retirées des listes. Les exemples récents ci-dessous couvrent des ordinateurs Apple, Dell, HP et Lenovo, et des téléphones Apple, Samsung et OPPO :

| Modèle | Année | Fabrication | Électricité annuelle | Portée des données |
|---|---:|---:|---:|---|
| Apple MacBook Air 13 pouces M4 | 2025 | 85.2 kgCO₂e | 27.016 kWh | Production Apple ; usage générique ADEME |
| Apple MacBook Air M2 256GB | 2022 | 101.43 kgCO₂e | 27.016 kWh | Production Boavizta/Apple ; usage générique ADEME |
| Dell Latitude 7450 | 2024 | 85.58 kgCO₂e | 13.5 kWh | Données Dell du modèle |
| Dell XPS 9320 | 2022 | 334.78 kgCO₂e | 16 kWh | Données Boavizta/Dell du modèle |
| HP EliteBook 8 G2i 14 pouces | 2026 | 159.31 kgCO₂e | 13 kWh | Données européennes HP du modèle |
| HP Spectre x360 16 pouces | 2022 | 182.16 kgCO₂e | 26.41 kWh | Données Boavizta/HP du modèle |
| Lenovo ThinkPad X1 Carbon Gen 8 | 2020 | 151.2 kgCO₂e | 18.4 kWh | Production générique ADEME ; usage Lenovo/ENERGY STAR |
| Apple iPhone 16 128GB | 2024 | 44.8 kgCO₂e | 8.077 kWh | Production Apple ; usage générique ADEME |
| Samsung Galaxy S25 | 2025 | 40.216 kgCO₂e | 8.077 kWh | Production européenne Samsung ; usage générique ADEME |
| OPPO Find X5 Pro | 2022 | 55.4 kgCO₂e | 8.077 kWh | Valeurs génériques ADEME pour un smartphone ; nom du modèle uniquement |

Les chiffres de fabrication d'Apple et de Samsung s'obtiennent en multipliant l'empreinte totale du produit par la part de fabrication indiquée dans leurs rapports. HP suit le même calcul, avec son total européen et sa part de fabrication. Dell publie directement la fabrication et la TEC annuelle. Les trois entrées de 2022 issues de Boavizta utilisent la même formule (`gwp_total × gwp_manufacturing_ratio`) ; leurs valeurs sont respectivement 147 × 0,69, 380 × 0,881 et 264 × 0,69. Les lignes Dell et HP fournissent la TEC annuelle, contrairement à Apple, dont la valeur d'usage reste donc générique. Lenovo publie une empreinte produit et une valeur d'usage ENERGY STAR, mais n'isole pas la fabrication. OPPO déclare réaliser des ACV de ses produits, sans publier de résultat propre au Find X5 Pro. MyImpact signale donc comme génériques les valeurs ADEME qui les remplacent.

La base de données Boavizta avertit elle-même que les PCF des constructeurs comportent de fortes incertitudes et reposent sur des méthodes différentes. MyImpact indique donc leur provenance et ne présente pas les comparaisons entre marques comme des mesures précises.

### Mix électriques

Chaque facteur est l'intensité carbone moyenne du pays en 2025, d'après [Electricity Maps](https://www.electricitymaps.com/). MyImpact reprend ces valeurs de [CO2.js 0.19.0](https://developers.thegreenwebfoundation.org/co2js/data/electricity-maps/), qui les republie sous licence [ODbL](LICENSES/ODbL-1.0.txt). Le fichier [`electricity-mixes.js`](electricity-mixes.js) reste sous cette licence.

| Localisation | Facteur d'électricité |
|---|---:|
| France | 0.031 kgCO₂e/kWh |
| Suisse | 0.05 kgCO₂e/kWh |
| Portugal | 0.117 kgCO₂e/kWh |
| Espagne | 0.136 kgCO₂e/kWh |
| Autriche | 0.163 kgCO₂e/kWh |
| Royaume-Uni | 0.176 kgCO₂e/kWh |
| Belgique | 0.18 kgCO₂e/kWh |
| Luxembourg | 0.212 kgCO₂e/kWh |
| Pays-Bas | 0.253 kgCO₂e/kWh |
| Italie | 0.286 kgCO₂e/kWh |
| Roumanie | 0.3 kgCO₂e/kWh |
| Allemagne | 0.342 kgCO₂e/kWh |
| Tunisie | 0.483 kgCO₂e/kWh |
| Maroc | 0.516 kgCO₂e/kWh |
| Pologne | 0.565 kgCO₂e/kWh |

## Autres facteurs de calcul

| Activité | Facteur |
|---|---:|
| Email sans pièce jointe | 4 gCO₂e/message |
| Email avec pièce jointe | 35 gCO₂e/message |
| Stockage cloud | 16.0 gCO₂e/Go/an en France, 48.9 en Europe hors France, 62.7 aux États-Unis |
| Navigation web | 19.2 gCO₂e/heure |
| Voiture thermique | 0.255652 kgCO₂e/km |
| Train (TGV) | 0.00293 kgCO₂e/km |
| Vol moyen-courrier | 0.184661 kgCO₂e/km |

Les facteurs de visioconférence varient selon la plateforme. Sans outil précisé, le calcul retient la médiane des douze outils, 0,215 g par minute. Chaque valeur est la moyenne de trois situations mesurées par Greenspector. Le calcul la multiplie par 0,65 en audio seul et par 1,70 avec caméra, soit un rapport de 2,6 entre les deux. Ces coefficients portent sur l'usage du service et ne représentent pas la fabrication de la webcam.

## IA générative

[`ai-models.js`](ai-models.js) contient l'impact climatique, en gCO₂e, de trois usages définis par la [calculatrice EcoLogits](https://calculator.ecologits.ai/) : une conversation courte (400 tokens générés), un rapport de cinq pages (5 000) et une tâche de code (100 000). [`tools/build-ai-models.py`](tools/build-ai-models.py) calcule ces valeurs avec la bibliothèque EcoLogits 0.12.0. Le navigateur les multiplie par le nombre d'usages par jour et par 230 jours travaillés, sans contacter EcoLogits.

EcoLogits compte l'électricité des serveurs et une part de leur fabrication, avec le mix électrique du pays du fournisseur. L'entraînement des modèles, le transfert réseau et l'appareil de l'utilisateur sont exclus. EcoLogits estime la taille des modèles propriétaires et renvoie une fourchette : MyImpact l'affiche et ajoute son milieu au total. La génération d'images et de vidéos n'est pas couverte.

## API Impact CO₂ et équivalences carbone

MyImpact récupère les facteurs de comparaison et de déplacement en vigueur depuis l'[API publique Impact CO₂](https://impactco2.fr/doc/api), publiée par l'ADEME :

- `/api/v1/thematiques/ecv/alimentation` pour un repas contenant de la viande bovine ;
- `/api/v1/thematiques/ecv/numerique` pour les ordinateurs portables et les smartphones ;
- `/api/v1/thematiques/ecv/transport` pour les voitures thermiques, les trains à grande vitesse (TGV) et les vols moyen-courriers et long-courriers.

Chaque équivalence illustrative s'obtient en divisant le total en `kgCO₂e` par le facteur correspondant de l'API. La comparaison avec un aller-retour Paris–New York utilise le facteur du vol long-courrier ; la comparaison générique en distance de vol et le calcul des déplacements professionnels utilisent le facteur moyen-courrier.

MyImpact est un site statique et n'expose aucune clé d'API. Les requêtes anonymes à l'API sont acceptées au moment de cette version, mais Impact CO₂ pourrait les restreindre à l'avenir. [`impactco2-equivalents.js`](impactco2-equivalents.js) embarque donc les valeurs de repli suivantes, copiées depuis l'API le 28 décembre 2026, afin que la calculatrice reste disponible si l'API est injoignable :

| Équivalence ou activité | Facteur de repli |
|---|---:|
| Repas contenant de la viande bovine | 4.97 kgCO₂e/repas |
| Voiture thermique | 0.2556524832 kgCO₂e/km |
| Train (TGV) | 0.00293 kgCO₂e/km |
| Vol moyen-courrier | 0.184661 kgCO₂e/km |
| Vol long-courrier | 0.177894 kgCO₂e/km |
| Ordinateur portable, fabrication seule | 151.201 kgCO₂e/appareil |
| Smartphone, fabrication seule | 55.401 kgCO₂e/appareil |

Les utilisateurs peuvent consulter le [comparateur carbone Impact CO₂](https://impactco2.fr/outils/comparateur#simulateur) et la [liste téléchargeable des équivalences](https://impactco2.fr/equivalents.csv). Ces comparaisons sont des ordres de grandeur illustratifs, et non des allégations d'émissions évitées.

## Sources et références méthodologiques

Nous avons relu ces sources le 28 décembre 2026. [`docs/sources.md`](docs/sources.md) donne le statut de chaque facteur, les trois corrections du jour (empreinte moyenne en France, navigation web, calcul de la visioconférence), les limites qui restent et les publications scientifiques consultées sur arXiv et HAL.

- [ADEME — Calculatrice de l'empreinte des achats numériques](https://agirpourlatransition.ademe.fr/particuliers/evaluer-son-impact/calculer-impact-achats/calculez-empreinte-carbone-achats-numeriques)
- [ADEME — La face cachée du numérique](https://librairie.ademe.fr/consommer-autrement/5226-guide-pratique-la-face-cachee-du-numerique.html)
- [ADEME Base Empreinte](https://base-empreinte.ademe.fr/)
- [Routes et archétypes d'équipements de BoaviztAPI](https://doc.api.boavizta.org/Reference/routes/)
- [Méthodologie d'empreinte environnementale de Boavizta](https://doc.api.boavizta.org/Explanations/embedded_methodology/)
- [Boavizta environmental-footprint-data (ODbL)](https://github.com/Boavizta/environmental-footprint-data)
- [Explorateur de données Datavizta](https://dataviz.boavizta.org/)
- [EcoDiag par EcoInfo/CNRS](https://ecoinfo.cnrs.fr/ecodiag-calcul/)
- [Code source d'EcoDiag](https://gitlab.in2p3.fr/ecoinfo/ecodiag)
- [Présentation des impacts environnementaux du numérique par EcoInfo](https://ecoinfo.cnrs.fr/2019/04/30/introduction-aux-impacts-environnementaux-du-numerique/)
- [Empreinte carbone produit vérifiée de la Logitech C920e](https://www.logitech.com/content/dam/logitech/en/sustainability/carbon-labeling-messaging/carbon-clarity/pdf/carbon-footprint-webcam-c920e.pdf)
- [Rapport environnemental produit de l'Apple MacBook Air M4 (2025)](https://www.apple.com/in/environment/pdf/products/notebooks/M4_MacBook_Air_PER_March2025.pdf)
- [Analyse du cycle de vie du Dell Latitude 7450 (2024)](https://www.delltechnologies.com/asset/en-us/products/laptops-and-2-in-1s/technical-support/latitude-7450-pcf-report.pdf)
- [Empreinte carbone produit du HP EliteBook 8 G2i 14 pouces (2026)](https://h20195.www2.hp.com/v2/getpdf.aspx/c09270910.pdf)
- [Empreinte carbone produit du Lenovo ThinkPad X1 Carbon Gen 8 (2020)](https://static.lenovo.com/ww/docs/regulatory/eco-declaration/pcf-thinkpad-x1-carbon-8th-update.pdf)
- [Rapport environnemental produit de l'Apple iPhone 16 (2024)](https://www.apple.com/environment/pdf/products/iphone/iPhone_16_and_iPhone_16_Plus_PER_Sept2024.pdf)
- [Rapport environnemental produit du Samsung Galaxy S25 (2025)](https://www.samsung.com/global/sustainability/landing_hub-file/AZUXQCVKIiwALYMV/Galaxy_S25_Environmental_Report_EN_2503.pdf)
- [Annonce du rapport de développement durable 2025 d'OPPO](https://www.oppo.com/en/newsroom/press/oppo-2025-sustainability-report/)
- [Rapport MesoNET - GT GES — GENCI, 2024](https://hal.science/hal-04728710)
- [EcoLogits](https://ecologits.ai/) et son [code source](https://github.com/mlco2/ecologits)
- [Étude Greenspector sur la visioconférence](https://greenspector.com/fr/quelle-application-mobile-de-visioconference-pour-reduire-votre-impact-edition-2021/)
- [ENERGY STAR](https://www.energystar.gov/)
- [Nos Gestes Climat — Internet](https://nosgestesclimat.fr/documentation/num%C3%A9rique/internet)
- [Electricity Maps — intensité carbone annuelle de l'électricité, republiée par CO2.js (ODbL)](https://developers.thegreenwebfoundation.org/co2js/data/electricity-maps/)
- [Comparateur carbone Impact CO₂](https://impactco2.fr/outils/comparateur#simulateur)
- [Documentation de l'API Impact CO₂](https://impactco2.fr/doc/api)

EcoDiag figure ici comme référence méthodologique pour l'inventaire des équipements, les approches par stock ou par flux et la répartition sur la durée de vie. Son fichier de données historique `2020.043` utilise des facteurs génériques (et non des déclarations par produit), dont 210 kgCO₂e et 48 kWh/an pour un ordinateur portable, et 63 kgCO₂e et 5 kWh/an pour un smartphone. MyImpact conserve donc pour le sélecteur les catégories génériques Impact CO₂/ADEME, plus récentes, et les rapports des constructeurs. Boavizta et EcoDiag partagent une partie de leur travail de collecte des données constructeurs ; il ne faut pas traiter ces sources comme des mesures indépendantes pour évaluer l'incertitude. Le [dépôt EcoDiag de Rémi Cailletaud](https://gitlab.in2p3.fr/remi.cailletaud/ecodiag) est un miroir/fork historique ; le [dépôt EcoInfo](https://gitlab.in2p3.fr/ecoinfo/ecodiag) reste le projet de référence cité ici.

## Confidentialité

- Les réponses saisies dans la calculatrice restent dans le navigateur.
- Le navigateur contacte `impactco2.fr` pour actualiser sept facteurs carbone publics. Ces requêtes exposent à Impact CO₂/ADEME des métadonnées de connexion ordinaires, comme l'adresse IP et le user agent, mais ne contiennent aucune des réponses saisies dans MyImpact. Voir la [politique de confidentialité d'Impact CO₂](https://impactco2.fr/politique-de-confidentialite) et ses [mentions légales](https://impactco2.fr/mentions-legales).
- L'INR héberge Matomo sur `analytic.institutnr.org`.
- La mesure d'audience ne se charge qu'après un consentement explicite.
- Les liens vers la confidentialité et la gestion des cookies sont traduits dans chaque langue prise en charge.
- Contact du DPO : [dpo@institutnr.org](mailto:dpo@institutnr.org).

## Accessibilité et validation

La version 1.3 rétablit le zoom du navigateur, la visibilité du focus clavier et l'accessibilité de l'état des zones dépliables. Les champs d'équipement ajoutés dynamiquement reçoivent des identifiants uniques. Les saisies numériques négatives ou invalides sont ramenées à zéro.

## Écoconception

La [page écoconception](https://myimpact.isit-europe.org/fr/ecoconception.html) donne les résultats de l'audit du site, mesurés avec [nr-analysis-cli](https://github.com/Institut-du-Numerique-Responsable/nr-analysis-cli) 2.2.0, l'outil d'audit libre de l'Institut du Numérique Responsable.

## Socle technique

- HTML5, CSS et JavaScript statiques ;
- JavaScript pur, sans framework ni bibliothèque : `calculator.js` contient la logique commune aux six langues ;
- mesure d'audience Matomo auto-hébergée ;
- l'API publique Impact CO₂, avec des facteurs de repli locaux ;
- police variable Montserrat auto-hébergée ;
- aucun backend applicatif et aucune étape de build.

## Lancer en local

```bash
python3 -m http.server 8080
```

Ouvrez ensuite [http://localhost:8080](http://localhost:8080).

## Vérification

Les contrôles statiques nécessitent Ruby et Node.js :

```bash
ruby tests/check-static.rb   # lance aussi les deux tests Node.js
```

Ces contrôles portent sur les liens locaux, l'accessibilité du viewport, la configuration du consentement, le chargement direct de Matomo, la validation des saisies, les identifiants dynamiques, la syntaxe JavaScript des six calculatrices et les totaux calculés. GitHub Actions les lance à chaque pull request.

## Structure du projet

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

## Moteurs de recherche et moteurs de réponse

Les liens `hreflang`, les données structurées, `sitemap.xml` et `llms-full.txt` sont
**générés** pour les 29 pages et les six langues :

```bash
python3 tools/build-seo.py
```

Lancez ce script après avoir ajouté ou renommé une page, et après avoir révisé les facteurs d'impact.
Le site fournit aussi `llms.txt` et `CITATION.cff`, afin que les moteurs de réponse puissent
le citer fidèlement. Voir [`docs/seo.md`](docs/seo.md).

## Documentation d'exploitation

Rédigée en français, pour l'équipe qui maintient le site :

| Document | Contenu |
|---|---|
| [`docs/architecture.md`](docs/architecture.md) | Organisation des fichiers, déroulé du calcul, mesure d'audience, en-têtes de sécurité et CSP |
| [`docs/deploiement.md`](docs/deploiement.md) | Mise en production, contrôles après déploiement, retour arrière, comparaison prod/dépôt |
| [`docs/seo.md`](docs/seo.md) | Générateur SEO, fichiers pour les moteurs de réponse, attribution, IndexNow |
| [`docs/sources.md`](docs/sources.md) | Registre des sources : valeur, fichier, source et statut de chaque facteur, écarts connus |
| [`docs/audit-rgaa-2026-12-29.md`](docs/audit-rgaa-2026-12-29.md) | Pré-audit d'accessibilité RGAA 4.1 : grille des 106 critères, corrections, points à confirmer |
| [`docs/maintenance.md`](docs/maintenance.md) | Mises à jour des bibliothèques tierces, facteurs d'impact, ajout d'une langue, mentions légales, calendrier |

## Contributeurs et historique

| Version | Date | Principaux changements |
|---|---|---|
| 1.0 | 2020 | Architecture initiale par Julien Gontier (Decathlon) |
| 1.1 | Juillet 2022 | Indicateurs mis à jour et nouvelles sections par athom |
| 1.2 | 2026 | Mise à jour des sources, traductions allemande/espagnole/italienne, travaux sur la confidentialité et le SEO par Guillaume Gallon / INR France |
| 1.3 | 2026 | Consentement, accessibilité, validation, tests et nouvelles familles d'équipements |
| 1.4 | 2026 | Section IA générative (EcoLogits), facteurs alignés sur Impact CO₂, règles de licence pour les projets intégrés, mix électriques 2025 (Electricity Maps) |
| 2.0 | 2027 | Nouvelle interface : champ de points, panneau de bilan, mise en page adaptative pleine largeur |

MyImpact est maintenu par :

- [Institut du Numérique Responsable — INR France](https://institutnr.org)
- [ISIT Belgique](https://isit-be.org)
- [ISIT Suisse](https://isit-ch.org/)

## Remerciements

Nous remercions chaleureusement toutes les personnes qui ont aidé à créer, maintenir et améliorer MyImpact :

- **Julien Gontier (Decathlon)** pour l'architecture d'origine de la calculatrice, mise à disposition de l'INR en 2020 ;
- **athom** pour la mise à jour des indicateurs de 2022 et les sections supplémentaires ;
- **Guillaume Gallon et INR France** pour la maintenance, les traductions, la confidentialité, l'accessibilité, la validation et la mise à jour des équipements en 2026 ;
- les communautés **INR France, ISIT Belgique et ISIT Suisse** pour la maintenance et la relecture du projet ;
- **EcoInfo/CNRS et les contributeurs d'EcoDiag** pour leur méthodologie ouverte et leurs travaux sur les inventaires d'équipements informatiques ;
- les **contributeurs d'EcoLogits et GenAI Impact** pour leur bibliothèque et leur méthodologie ouvertes sur l'IA générative ;
- les **contributeurs de Boavizta** pour leurs données ouvertes, leurs archétypes documentés et leur méthodologie d'impact environnemental ;
- l'**équipe Impact CO₂ et l'ADEME** pour la mise à disposition d'une API gratuite, d'un comparateur ouvert et de données d'équivalence carbone régulièrement mises à jour ;
- **Umweltbundesamt**, **Greenspector**, **ENERGY STAR** et les constructeurs qui publient des rapports environnementaux produit revus, pour avoir rendu accessibles les études sous-jacentes.

L'historique complet des commits reste la référence pour les contributions individuelles au code. Merci à chaque personne qui signale un problème, améliore une traduction, vérifie un facteur ou soumet une contribution signée.

Les contributions doivent respecter [`CONTRIBUTING.md`](CONTRIBUTING.md), y compris la signature du Developer Certificate of Origin.

## Licence et éléments tiers

Le code source de MyImpact est publié sous [EUPL-1.2](LICENSES/EUPL-1.2.txt) et ses contenus (textes, traductions, documentation, captures d'écran) sous [CC BY 4.0](LICENSES/CC-BY-4.0.txt) : les organisations peuvent utiliser, adapter et redistribuer la calculatrice, y compris dans un cadre commercial, à condition de citer « MyImpact, Institut du Numérique Responsable (INR) ». Les noms, logos et marques INR et ISIT ne sont pas couverts (voir [LICENSE](LICENSE)). Les versions publiées avant le 2 septembre 2026 restent réutilisables sous CC0 1.0 Universal. `ai-models.js`, calculé avec EcoLogits, est sous [MPL-2.0](LICENSES/MPL-2.0.txt). [`CONTRIBUTING.md`](CONTRIBUTING.md#integrating-third-party-open-projects) explique comment intégrer d'autres projets libres. Les bibliothèques, polices, icônes, logos, marques et données sources de tiers sont exclus de cette licence et restent soumis à leurs conditions respectives. Voir les [mentions relatives aux tiers](THIRD_PARTY_NOTICES.md).

# Sources des facteurs de calcul

Ce registre liste chaque valeur que MyImpact utilise, le fichier qui la contient, la source citée et le résultat de la dernière vérification. Nous avons relu les sources le 28 décembre 2026 et corrigé le même jour trois écarts : l'empreinte moyenne en France, la navigation web et le calcul de la visioconférence. Les limites qui restent figurent dans le tableau et dans la section « Écarts connus ».

Trois statuts :

- **Confirmé** : nous avons ouvert la source et retrouvé la valeur.
- **Écart** : la source dit autre chose que ce que MyImpact affiche ou calcule.
- **Corrigé** : nous avons aligné MyImpact sur la source le 28 décembre 2026.
- **Non vérifié** : nous n'avons pas pu ouvrir la source ou y lire la valeur.

## Facteurs utilisés dans le calcul

| Facteur | Valeur | Fichier | Source | Statut au 28/12/2026 |
|---|---:|---|---|---|
| E-mail sans pièce jointe | 4 g CO₂e | `calculator.js` | ADEME | Écart de citation, voir 1 |
| E-mail avec pièce jointe | 35 g CO₂e | `calculator.js` | ADEME | Écart de citation, voir 1 |
| Visioconférence, par minute | 0,16 à 0,42 g CO₂e selon l'outil | `calculator.js` | [Greenspector, 2021](https://greenspector.com/fr/quelle-application-mobile-de-visioconference-pour-reduire-votre-impact-edition-2021/) | Trois valeurs sur douze confirmées, voir 2 |
| Visioconférence, situation | × 0,65 en audio seul, × 1,70 avec caméra | `calculator.js` | Greenspector, 2021 | Corrigé, voir 2 |
| Navigation web | 19,2 g CO₂e par heure | `calculator.js` | [Nos Gestes Climat](https://nosgestesclimat.fr/documentation/num%C3%A9rique/internet) | Corrigé, voir 3 |
| Stockage cloud | 209,5 g CO₂e par Go et par an | `calculator.js` | [Umweltbundesamt, Green Cloud Computing, 2021](https://www.umweltbundesamt.de/publikationen/green-cloud-computing) | Confirmé, mais une source scientifique donnerait bien moins, voir 4 |
| IA générative | 0,05 à 768 g CO₂e par usage | `ai-models.js` | [EcoLogits 0.12.0](https://github.com/mlco2/ecologits) | Confirmé : 0.12.0 reste la dernière version publiée sur PyPI |
| Voiture thermique | 0,2557 kg CO₂e par km | `impactco2-equivalents.js` | [API Impact CO₂](https://impactco2.fr/doc/api), ADEME | Confirmé : valeur de repli identique à l'API |
| Train (TGV) | 0,00293 kg CO₂e par km | `impactco2-equivalents.js` | API Impact CO₂ | Confirmé |
| Avion moyen-courrier | 0,184661 kg CO₂e par km | `impactco2-equivalents.js` | API Impact CO₂ | Confirmé |
| Avion long-courrier | 0,177894 kg CO₂e par km | `impactco2-equivalents.js` | API Impact CO₂ | Confirmé |
| Repas avec bœuf | 4,97 kg CO₂e | `impactco2-equivalents.js` | API Impact CO₂ | Confirmé |
| Ordinateur portable, fabrication | 151,201 kg CO₂e | `impactco2-equivalents.js` | API Impact CO₂ | Confirmé |
| Smartphone, fabrication | 55,401 kg CO₂e | `impactco2-equivalents.js` | API Impact CO₂ | Confirmé |
| Mix électrique de 15 pays | 0,031 à 0,565 kg CO₂e par kWh | `electricity-mixes.js` | [Electricity Maps 2025, via CO2.js 0.19.0](https://developers.thegreenwebfoundation.org/co2js/data/electricity-maps/) | Confirmé lors de la mise à jour du 28/12/2026, non relu depuis |
| Empreinte moyenne d'un habitant en France | 8,3 t CO₂e par an | `calculator.js` et pages d'accueil | [SDES et Insee, 2026](https://www.statistiques.developpement-durable.gouv.fr/lempreinte-carbone-de-la-france-de-1990-2025) | Corrigé, voir 5 |
| Cible 2050 par habitant | 2 t CO₂e par an | `calculator.js` et pages d'accueil | Accord de Paris, selon la page | Non vérifié, voir 6 |
| Semaines travaillées | 46 par an, 5 jours par semaine | `calculator.js` | Hypothèse de MyImpact | Sans source : convention retenue en 2020 |
| Webcam externe, fabrication | 3,17 kg CO₂e | `equipment-additions.js` | [Logitech C920e](https://www.logitech.com/content/dam/logitech/en/sustainability/carbon-labeling-messaging/carbon-clarity/pdf/carbon-footprint-webcam-c920e.pdf) | Confirmé : 56 % de 5,66 kg CO₂e |
| MacBook Air 13 pouces M4, fabrication | 85,2 kg CO₂e | `equipment-additions.js` | [Apple, 2025](https://www.apple.com/in/environment/pdf/products/notebooks/M4_MacBook_Air_PER_March2025.pdf) | Confirmé : 71 % de 120 kg CO₂e |
| iPhone 16 128 Go, fabrication | 44,8 kg CO₂e | `equipment-additions.js` | [Apple, 2024](https://www.apple.com/environment/pdf/products/iphone/iPhone_16_and_iPhone_16_Plus_PER_Sept2024.pdf) | Confirmé : 80 % de 56 kg CO₂e |
| Galaxy S25, fabrication | 40,216 kg CO₂e | `equipment-additions.js` | [Samsung, 2025](https://www.samsung.com/global/sustainability/landing_hub-file/AZUXQCVKIiwALYMV/Galaxy_S25_Environmental_Report_EN_2503.pdf) | Confirmé : 88 % de 45,7 kg CO₂e |
| Autres équipements | Voir le README | `devices.js`, `equipment-additions.js` | Constructeurs, Boavizta, ADEME | Non vérifié ce jour |

## Écarts connus

### 1. E-mails : la source citée ne contient pas les valeurs

Les pages citent le guide ADEME « La face cachée du numérique ». Nous avons relu l'édition de janvier 2021 : elle explique le trajet d'un e-mail et ne donne ni 4 g ni 35 g. Une recherche attribue ces deux valeurs au guide ADEME « En route vers la sobriété numérique » de septembre 2022. Le serveur de l'ADEME a refusé le téléchargement de ce fichier le 28 décembre 2026 : nous n'avons donc pas lu les valeurs dans le document.

Ces valeurs datent : la presse rapporte que l'ADEME estime désormais à 2,5 g l'envoi d'un e-mail avec une pièce jointe de 1 Mo. Nous n'avons pas vérifié ce chiffre à la source.

Dans l'exemple de test du 28 décembre 2026, 20 e-mails avec pièce jointe par jour représentent 161 kg CO₂e par an, soit la moitié du total numérique. Ce poste pèse donc lourd sur un facteur que nous ne savons pas sourcer.

### 2. Visioconférence : calcul corrigé, mesure limitée

Greenspector a mesuré 19 applications sur un smartphone, pendant une minute, dans trois situations : audio seul, audio et caméra, audio et partage d'écran. MyImpact reprend pour chaque outil la moyenne des trois situations. Nous avons retrouvé dans le texte de l'étude les valeurs de Google Meet (0,164 g), de Microsoft Teams (0,167 g) et le rapport de 2,5 entre Google Meet et Discord. Les neuf autres valeurs figurent dans des images que nous n'avons pas pu relire.

Jusqu'au 28 décembre 2026, MyImpact multipliait cette moyenne par 2,6 quand la caméra était allumée. Or la moyenne contient déjà la caméra : le calcul surestimait ce poste d'environ 50 %. L'étude donne trois moyennes par minute : 0,237 g sur les trois situations, 0,403 g avec caméra et 2,6 fois moins en audio seul, soit 0,155 g. MyImpact multiplie désormais la valeur de chaque outil par 0,403 / 0,237 (1,70) avec caméra et par 0,155 / 0,237 (0,65) en audio seul. Ce calcul suppose que chaque outil suit les rapports moyens de l'étude.

Deux limites restent :

- Greenspector attribue 72 % de l'impact à l'appareil de l'utilisateur. La rubrique « Équipements » compte déjà cet appareil : une partie de l'impact apparaît deux fois.
- La mesure porte sur un smartphone de 2016, alors que la plupart des réunions professionnelles passent par un ordinateur.

La documentation citait aussi une étude de l'université de Nouvelle-Galles du Sud (Ong, Moors et Sivaraman). Aucun facteur de MyImpact n'en provient.

### 3. Navigation web : valeur alignée sur la source

Nos Gestes Climat utilisait 10 g CO₂e par heure en 2022. Son modèle retient aujourd'hui la moyenne de deux scénarios de l'étude ADEME et Arcom d'octobre 2024 : 8,69 g par heure pour l'écoute de musique et 29,66 g par heure pour la vidéo en haute définition, sur smartphone et réseau mobile. Cette moyenne vaut 19,2 g par heure. Nos Gestes Climat la qualifie lui-même d'hypothèse forte. MyImpact utilise 19,2 g depuis le 28 décembre 2026. Nous n'avons trouvé aucune publication scientifique sur arXiv ou HAL qui chiffre une heure de navigation.

### 4. Stockage cloud : une moyenne de quatre centres de données allemands

L'étude mesure quatre centres de données : 166, 181, 211 et 280 kg CO₂e par téraoctet et par an. MyImpact utilise leur moyenne, 209,5. Les auteurs précisent que ces résultats ne se généralisent pas à tous les services de stockage. Un rapport du CNRS donnerait des valeurs six à quatorze fois plus basses : voir « Publications scientifiques consultées ».

### 5. Empreinte moyenne en France : 8,3 t

Le SDES et l'Insee ont publié le 13 octobre 2026 une empreinte carbone de 8,3 t CO₂e par personne pour 2025. MyImpact affichait 9,9 t, une valeur d'une ancienne série attribuée au SDES et à Carbone 4. Le calcul et les six pages d'accueil utilisent 8,3 t depuis le 28 décembre 2026.

Source : [L'empreinte carbone de la France de 1990 à 2025](https://www.statistiques.developpement-durable.gouv.fr/lempreinte-carbone-de-la-france-de-1990-2025).

### 6. Cible de 2 t en 2050

Les pages attribuent cette cible à l'Accord de Paris. L'accord fixe une limite de réchauffement et ne donne pas de quota par habitant. Les 2 t sont un ordre de grandeur courant en France pour une empreinte compatible avec cette limite. Nous n'avons pas relu de source primaire ce jour.

### 7. Phrases d'introduction des rubriques

- « La vidéo représente plus de 60 % de la bande passante mondiale » : le Shift Project a publié ce chiffre en 2019, pour l'année 2018, et il porte sur la vidéo en ligne dans les flux de données. Le lien de la page mène au rapport « Lean ICT » de 2018 et non à ce rapport.
- « La fabrication représente plus de 70 % du bilan d'un équipement » : la page ne cite pas de source. Nous n'en avons pas vérifié.

### 8. Déplacements

MyImpact applique les facteurs français de l'ADEME quel que soit le pays choisi. Le train utilise le facteur du TGV : un TER ou un train d'un autre pays émet davantage. La voiture est une voiture thermique avec un seul occupant. L'avion utilise le facteur du moyen-courrier pour toutes les distances.

## Publications scientifiques consultées

Le 28 décembre 2026, nous avons interrogé arXiv et HAL sur six sujets : e-mail, visioconférence, navigation web, stockage, vidéo en ligne et transmission de données. HAL refuse le téléchargement automatique des fichiers : pour ses dépôts, nous avons lu la notice et le résumé, pas le texte complet.

| Sujet | Publication | Apport | Lecture |
|---|---|---|---|
| E-mail | Corlay, Bekri, Pelcat, Péralta et coauteurs, « All LCA models are wrong. Are some of them useful? », 2026, [arXiv:2604.06290](https://arxiv.org/abs/2604.06290) | Les chiffres courants de 4 à 50 g par e-mail mêlent la consommation fixe des infrastructures et le coût d'un message de plus. L'empreinte marginale d'un e-mail sans pièce jointe serait inférieure de plusieurs ordres de grandeur. L'article ne propose pas de valeur de remplacement. | Passage lu |
| Visioconférence | Berthoud et Ficher, « Évaluation de l'empreinte carbone d'une visioconférence entre deux utilisateurs du service Rendez-vous », 2022, [hal-03605638](https://hal.science/hal-03605638) | Rapport EcoInfo et RENATER. D'après un résumé tiers, l'empreinte varie de quelques grammes à plusieurs kilogrammes par heure selon les équipements. | Texte non lu |
| Stockage | Charret, Arnaud, Berthoud et coauteurs, « Estimation de l'empreinte carbone du stockage de données », 2020, [hal-03573790](https://hal.science/hal-03573790) | Rapport CNRS et GRICAD. Une source tierce lui attribue 15 à 35 g CO₂e par Go et par an, contre 209,5 g dans MyImpact. | Texte non lu |
| Stockage | Posani, Paccoia et Moschettini, « The carbon footprint of distributed cloud storage », 2018, [arXiv:1803.06973](https://arxiv.org/abs/1803.06973) | Compare stockage centralisé et distribué en énergie par téraoctet. Aucun facteur par Go directement utilisable. | Parcouru |
| Vidéo en ligne | Moulierac, Urvoy-Keller, Dinuzzi et Ma, « What is the carbon footprint of one hour of video streaming? », 2023, [hal-04069500](https://hal.science/hal-04069500) | Rapproche cinq modèles : 60 à 400 g CO₂e par heure avec le mix électrique mondial moyen. MyImpact ne compte pas la vidéo en ligne. | Résumé lu |
| Transmission de données | Ficher, Berthoud, Ligozat et coauteurs, « Évaluation de l'empreinte carbone de la transmission d'un gigaoctet de données sur le réseau RENATER », 2021, [hal-04197870](https://hal.science/hal-04197870) | Méthode d'allocation sur un réseau de recherche. MyImpact n'utilise pas de facteur par gigaoctet transmis. | Parcouru |
| Navigation web | Aucune publication trouvée | | |

Aucun facteur de MyImpact ne provient encore de ces publications. Deux décisions restent à prendre après lecture complète des rapports : remplacer le facteur de stockage par celui du CNRS, et revoir ou retirer les valeurs par e-mail.

## Ce que nous n'avons pas pu vérifier

- Le texte complet des rapports déposés sur HAL : téléchargement automatique refusé.

- Le guide ADEME de septembre 2022 pour les e-mails : téléchargement refusé.
- Neuf des douze valeurs de visioconférence : publiées en images.
- Les équipements autres que les quatre du tableau.
- La cible de 2 t et la part de 70 % pour la fabrication.
- Quatre sites refusent les robots : ademe.fr, agirpourlatransition.ademe.fr, delltechnologies.com et distance.to. Leurs liens répondent 403 à un script, sans que cela prouve une panne.

Les 96 liens externes du dépôt répondent. Aucun ne renvoie d'erreur 404, hors adresses d'API incomplètes.

## Refaire la vérification

1. Comparer les valeurs de repli de `impactco2-equivalents.js` avec `https://impactco2.fr/api/v1/thematiques/ecv/transport`, `alimentation` et `numerique?detail=1`.
2. Relire la règle `divers . numérique . internet . empreinte horaire` du dépôt `incubateur-ademe/nosgestesclimat`.
3. Relire la page du SDES sur l'empreinte carbone, publiée chaque automne.
4. Vérifier la dernière version d'EcoLogits sur PyPI, puis suivre `docs/maintenance.md`.
5. Mettre à jour la date et les statuts de ce fichier.

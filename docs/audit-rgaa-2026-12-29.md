# Pré-audit RGAA 4.1 de MyImpact, 29 décembre 2026

Pré-audit interne, fait deux fois le même jour : sur le site en ligne, puis sur la version corrigée.

| | Avant corrections | Après corrections |
|---|---:|---:|
| Conformes | 50 | 57 |
| Non conformes | 7 | 0 |
| À confirmer | 4 | 4 |
| Non applicables | 45 | 45 |

**Ce document ne vaut pas déclaration de conformité.** Personne n'a testé le site avec un lecteur d'écran (NVDA, JAWS ou VoiceOver), et le RGAA l'exige pour plusieurs critères. Une personne qualifiée doit valider la grille et trancher les points à confirmer. D'ici là, la déclaration d'accessibilité garde le statut « non conforme ».

## Périmètre et méthode

- 30 pages, soit tout le site : axe-core 4.14.1 en mode clair et sombre, validateur du W3C (vnu) sur le code source et sur le DOM, contrôle de structure (titres, zones, tableaux, champs, liens, textes générés par le CSS).
- 30 pages : largeur de 320 px, hauteur de 256 px, espacement du texte, texte à 200 %.
- Parcours clavier de cinq pages : calculatrices FR et EN, Sources & détails, présentation, cookies.
- Calculatrice FR : saisie complète, annonces, affichage sans CSS, lecture du code.

## Non-conformités corrigées

| Critère | Constat initial |
|---|---|
| 5.6 | Tableaux à plus de deux colonnes sans en-tête de ligne (`<td>` au lieu de `<th scope="row">`) : Sources & détails, cookies, écoconception. |
| 7.5 | « Autre exemple » change l'équivalence sans l'annoncer. L'avertissement « Choisissez un modèle » porte `role="status"` ; le test 7.5.2 demande `role="alert"`. |
| 8.2 | `index.html` (EN) déclare deux fois l'encodage : `<meta charset>` et `<meta http-equiv>`. Les autres pages sont valides. |
| 8.7 | « Green Cloud Computing » et les liens de langue de 18 pages n'avaient pas d'attribut `lang`. |
| 9.2 | `presentation-myimpact.html` : le `<footer>` se trouve dans `<main>`. |
| 9.3 | Liens de langue et liens de pied de page séparés par « | » : listes visuelles sans `<ul>`. |
| 10.2 | Sans CSS, la calculatrice perd les libellés « Visio », « Web », « Avion », « Avec pièce jointe » et l'unité « kg CO₂e » des totaux : le CSS les génère (`content`). |

## Points à confirmer

| Critère | Question |
|---|---|
| 7.1 | Restitution à vérifier avec un lecteur d'écran. |
| 7.4 | Même question que 13.1. |
| 11.10 | Une valeur négative reste affichée et compte pour 0, sans message. |
| 13.1 | `/` redirige aussitôt selon la langue du navigateur, sans avertir le visiteur. |

## Hors critères

Le bandeau de consentement masque des éléments qui reçoivent le focus tant que le visiteur n'a pas répondu (WCAG 2.2, 2.4.11 ; hors RGAA 4.1).

## Grille après corrections

C : conforme. NA : non applicable.

### 1. Images

| Critère | Statut | Remarque |
|---|---|---|
| 1.1 Chaque image porteuse d’information a-t-elle une alternative textuelle ? | C |  |
| 1.2 Chaque image de décoration est-elle correctement ignorée par les technologies d’assistance ? | C |  |
| 1.3 Pour chaque image porteuse d’information ayant une alternative textuelle, cette alternative est-elle pertinente (hors cas particuliers) ? | C |  |
| 1.4 Pour chaque image utilisée comme CAPTCHA ou comme image-test, ayant une alternative textuelle, cette alternative permet-elle d’identifier la nature et la fonction de l’image ? | NA |  |
| 1.5 Pour chaque image utilisée comme CAPTCHA, une solution d’accès alternatif au contenu ou à la fonction du CAPTCHA est-elle présente ? | NA |  |
| 1.6 Chaque image porteuse d’information a-t-elle, si nécessaire, une description détaillée ? | NA |  |
| 1.7 Pour chaque image porteuse d’information ayant une description détaillée, cette description est-elle pertinente ? | NA |  |
| 1.8 Chaque image texte porteuse d’information, en l’absence d’un mécanisme de remplacement, doit si possible être remplacée par du texte stylé. Cette règle est-elle respectée (hors cas particuliers) ? | NA |  |
| 1.9 Chaque légende d’image est-elle, si nécessaire, correctement reliée à l’image correspondante ? | NA |  |

### 2. Cadres

| Critère | Statut | Remarque |
|---|---|---|
| 2.1 Chaque cadre a-t-il un titre de cadre ? | NA |  |
| 2.2 Pour chaque cadre ayant un titre de cadre, ce titre de cadre est-il pertinent ? | NA |  |

### 3. Couleurs

| Critère | Statut | Remarque |
|---|---|---|
| 3.1 Dans chaque page web, l’information ne doit pas être donnée uniquement par la couleur. Cette règle est-elle respectée ? | C |  |
| 3.2 Dans chaque page web, le contraste entre la couleur du texte et la couleur de son arrière-plan est-il suffisamment élevé (hors cas particuliers) ? | C | axe-core sur les 30 pages, clair et sombre, champs remplis : aucun défaut. |
| 3.3 Dans chaque page web, les couleurs utilisées dans les composants d’interface ou les éléments graphiques porteurs d’informations sont-elles suffisamment contrastées (hors cas particuliers) ? | C | Calculé : 3,26:1 au minimum en clair. En sombre, deux teintes du camembert descendent à 2,8:1 ; le nom et le pourcentage doublent l'information. |

### 4. Multimédia

| Critère | Statut | Remarque |
|---|---|---|
| 4.1 Chaque média temporel pré-enregistré a-t-il, si nécessaire, une transcription textuelle ou une audiodescription (hors cas particuliers) ? | NA |  |
| 4.2 Pour chaque média temporel pré-enregistré ayant une transcription textuelle ou une audiodescription synchronisée, celles-ci sont-elles pertinentes (hors cas particuliers) ? | NA |  |
| 4.3 Chaque média temporel synchronisé pré-enregistré a-t-il, si nécessaire, des sous-titres synchronisés (hors cas particuliers) ? | NA |  |
| 4.4 Pour chaque média temporel synchronisé pré-enregistré ayant des sous-titres synchronisés, ces sous-titres sont-ils pertinents ? | NA |  |
| 4.5 Chaque média temporel pré-enregistré a-t-il, si nécessaire, une audiodescription synchronisée (hors cas particuliers) ? | NA |  |
| 4.6 Pour chaque média temporel pré-enregistré ayant une audiodescription synchronisée, celle-ci est-elle pertinente ? | NA |  |
| 4.7 Chaque média temporel est-il clairement identifiable (hors cas particuliers) ? | NA |  |
| 4.8 Chaque média non temporel a-t-il, si nécessaire, une alternative (hors cas particuliers) ? | NA |  |
| 4.9 Pour chaque média non temporel ayant une alternative, cette alternative est-elle pertinente ? | NA |  |
| 4.10 Chaque son déclenché automatiquement est-il contrôlable par l’utilisateur ? | NA |  |
| 4.11 La consultation de chaque média temporel est-elle, si nécessaire, contrôlable par le clavier et tout dispositif de pointage ? | NA |  |
| 4.12 La consultation de chaque média non temporel est-elle contrôlable par le clavier et tout dispositif de pointage ? | NA |  |
| 4.13 Chaque média temporel et non temporel est-il compatible avec les technologies d’assistance (hors cas particuliers) ? | NA |  |

### 5. Tableaux

| Critère | Statut | Remarque |
|---|---|---|
| 5.1 Chaque tableau de données complexe a-t-il un résumé ? | NA |  |
| 5.2 Pour chaque tableau de données complexe ayant un résumé, celui-ci est-il pertinent ? | NA |  |
| 5.3 Pour chaque tableau de mise en forme, le contenu linéarisé reste-t-il compréhensible ? | NA |  |
| 5.4 Pour chaque tableau de données ayant un titre, le titre est-il correctement associé au tableau de données ? | C |  |
| 5.5 Pour chaque tableau de données ayant un titre, celui-ci est-il pertinent ? | C |  |
| 5.6 Pour chaque tableau de données, chaque en-tête de colonne et chaque en-tête de ligne sont-ils correctement déclarés ? | C | Corrigé : `<th scope="row">` sur chaque ligne. |
| 5.7 Pour chaque tableau de données, la technique appropriée permettant d’associer chaque cellule avec ses en-têtes est-elle utilisée (hors cas particuliers) ? | C |  |
| 5.8 Chaque tableau de mise en forme ne doit pas utiliser d’éléments propres aux  tableaux de données. Cette règle est-elle respectée ? | NA |  |

### 6. Liens

| Critère | Statut | Remarque |
|---|---|---|
| 6.1 Chaque lien est-il explicite (hors cas particuliers) ? | C |  |
| 6.2 Dans chaque page web, chaque lien a-t-il un intitulé ? | C |  |

### 7. Scripts

| Critère | Statut | Remarque |
|---|---|---|
| 7.1 Chaque script est-il, si nécessaire, compatible avec les technologies d’assistance ? | À confirmer | Restitution à vérifier avec un lecteur d'écran. |
| 7.2 Pour chaque script ayant une alternative, cette alternative est-elle pertinente ? | NA |  |
| 7.3 Chaque script est-il contrôlable par le clavier et par tout dispositif de pointage (hors cas particuliers) ? | C |  |
| 7.4 Pour chaque script qui initie un changement de contexte, l’utilisateur est-il averti ou en a-t-il le contrôle ? | À confirmer | Même question que 13.1. |
| 7.5 Dans chaque page web, les messages de statut sont-ils correctement restitués par les technologies d’assistance ? | C | Corrigé : équivalence annoncée, avertissement en `role="alert"`. |

### 8. Éléments obligatoires

| Critère | Statut | Remarque |
|---|---|---|
| 8.1 Chaque page web est-elle définie par un type de document ? | C |  |
| 8.2 Pour chaque page web, le code source généré est-il valide selon le type de document spécifié ? | C | Corrigé : le validateur du W3C ne signale plus d'erreur. |
| 8.3 Dans chaque page web, la langue par défaut est-elle présente ? | C |  |
| 8.4 Pour chaque page web ayant une langue par défaut, le code de langue est-il pertinent ? | C |  |
| 8.5 Chaque page web a-t-elle un titre de page ? | C |  |
| 8.6 Pour chaque page web ayant un titre de page, ce titre est-il pertinent ? | C |  |
| 8.7 Dans chaque page web, chaque changement de langue est-il indiqué dans le code source (hors cas particuliers) ? | C | Corrigé : `lang` sur les termes anglais et les liens de langue. |
| 8.8 Dans chaque page web, le code de langue de chaque changement de langue est-il valide et pertinent ? | C |  |
| 8.9 Dans chaque page web, les balises ne doivent pas être utilisées uniquement à des fins de présentation. Cette règle est-elle respectée ? | C |  |
| 8.10 Dans chaque page web, les changements du sens de lecture sont-ils signalés ? | NA |  |

### 9. Structuration de l’information

| Critère | Statut | Remarque |
|---|---|---|
| 9.1 Dans chaque page web, l’information est-elle structurée par l’utilisation appropriée de titres ? | C |  |
| 9.2 Dans chaque page web, la structure du document est-elle cohérente (hors cas particuliers) ? | C | Corrigé : `<footer>` sorti de `<main>`. |
| 9.3 Dans chaque page web, chaque liste est-elle correctement structurée ? | C | Corrigé : listes `<ul>`. |
| 9.4 Dans chaque page web, chaque citation est-elle correctement indiquée ? | NA |  |

### 10. Présentation de l’information

| Critère | Statut | Remarque |
|---|---|---|
| 10.1 Dans le site web, des feuilles de styles sont-elles utilisées pour contrôler la présentation de l’information ? | C |  |
| 10.2 Dans chaque page web, le contenu visible porteur d’information reste-t-il présent lorsque les feuilles de styles sont désactivées ? | C | Corrigé : libellés et unités écrits dans le HTML. |
| 10.3 Dans chaque page web, l’information reste-t-elle compréhensible lorsque les feuilles de styles sont désactivées ? | C |  |
| 10.4 Dans chaque page web, le texte reste-t-il lisible lorsque la taille des caractères est augmentée jusqu’à 200 %, au moins (hors cas particuliers) ? | C | À 200 %, le titre de la calculatrice coupe des mots sans trait d'union. Il reste lisible. |
| 10.5 Dans chaque page web, les déclarations CSS de couleurs de fond d’élément et de police sont-elles correctement utilisées ? | C |  |
| 10.6 Dans chaque page web, chaque lien dont la nature n’est pas évidente est-il visible par rapport au texte environnant ? | C |  |
| 10.7 Dans chaque page web, pour chaque élément recevant le focus, la prise de focus est-elle visible ? | C | Contour de 3 px sur tous les arrêts clavier relevés. |
| 10.8 Pour chaque page web, les contenus cachés ont-ils vocation à être ignorés par les technologies d’assistance ? | C |  |
| 10.9 Dans chaque page web, l’information ne doit pas être donnée uniquement par la forme, taille ou position. Cette règle est-elle respectée ? | C |  |
| 10.10 Dans chaque page web, l’information ne doit pas être donnée par la forme, taille ou position uniquement. Cette règle est-elle implémentée de façon pertinente ? | NA |  |
| 10.11 Pour chaque page web, les contenus peuvent-ils être présentés sans perte d’information ou de fonctionnalité et sans avoir recours soit à un défilement vertical pour une fenêtre ayant une hauteur de 256 px, soit à un défilement horizontal pour une fenêtre ayant une largeur de 320 px (hors cas particuliers) ? | C | 30 pages testées à 320 px de large et à 256 px de haut. |
| 10.12 Dans chaque page web, les propriétés d’espacement du texte peuvent-elles être redéfinies par l’utilisateur sans perte de contenu ou de fonctionnalité (hors cas particuliers) ? | C | 30 pages testées. À 320 px et avec ces espacements en même temps, trois pages débordent de 7 à 37 px ; le critère ne demande pas ce cumul. |
| 10.13 Dans chaque page web, les contenus additionnels apparaissant à la prise de focus ou au survol d’un composant d’interface sont-ils contrôlables par l’utilisateur (hors cas particuliers) ? | NA |  |
| 10.14 Dans chaque page web, les contenus additionnels apparaissant via les styles CSS uniquement peuvent-ils être rendus visibles au clavier et par tout dispositif de pointage ? | C |  |

### 11. Formulaires

| Critère | Statut | Remarque |
|---|---|---|
| 11.1 Chaque champ de formulaire a-t-il une étiquette ? | C |  |
| 11.2 Chaque étiquette associée à un champ de formulaire est-elle pertinente (hors cas particuliers) ? | C |  |
| 11.3 Dans chaque formulaire, chaque étiquette associée à un champ de formulaire ayant la même fonction et répétée plusieurs fois dans une même page ou dans un ensemble de pages est-elle cohérente ? | C |  |
| 11.4 Dans chaque formulaire, chaque étiquette de champ et son champ associé sont-ils accolés (hors cas particuliers) ? | C |  |
| 11.5 Dans chaque formulaire, les champs de même nature sont-ils regroupés, si nécessaire ? | C |  |
| 11.6 Dans chaque formulaire, chaque regroupement de champs de même nature a-t-il une légende ? | C |  |
| 11.7 Dans chaque formulaire, chaque légende associée à un regroupement de champs de même nature est-elle pertinente ? | C |  |
| 11.8 Dans chaque formulaire, les items de même nature d’une liste de choix sont-ils regroupés de manière pertinente ? | C |  |
| 11.9 Dans chaque formulaire, l’intitulé de chaque bouton est-il pertinent (hors cas particuliers) ? | C | « Retirer » ne nomme pas l'équipement ; la légende du groupe donne le contexte. |
| 11.10 Dans chaque formulaire, le contrôle de saisie est-il utilisé de manière pertinente (hors cas particuliers) ? | À confirmer | Une valeur négative reste affichée et compte pour 0, sans message. |
| 11.11 Dans chaque formulaire, le contrôle de saisie est-il accompagné, si nécessaire, de suggestions facilitant la correction des erreurs de saisie ? | C |  |
| 11.12 Pour chaque formulaire qui modifie ou supprime des données, ou qui transmet des réponses à un test ou à un examen, ou dont la validation a des conséquences financières ou juridiques, les données saisies peuvent-elles être modifiées, mises à jour ou récupérées par l’utilisateur ? | NA |  |
| 11.13 La finalité d’un champ de saisie peut-elle être déduite pour faciliter le remplissage automatique des champs avec les données de l’utilisateur ? | NA |  |

### 12. Navigation

| Critère | Statut | Remarque |
|---|---|---|
| 12.1 Chaque ensemble de pages dispose-t-il de deux systèmes de navigation différents, au moins (hors cas particuliers) ? | NA | Peu de pages, toutes liées depuis l'accueil de leur langue. |
| 12.2 Dans chaque ensemble de pages, le menu et les barres de navigation sont-ils toujours à la même place (hors cas particuliers) ? | C |  |
| 12.3 La page « plan du site » est-elle pertinente ? | NA |  |
| 12.4 Dans chaque ensemble de pages, la page « plan du site » est-elle accessible à partir d’une fonctionnalité identique ? | NA |  |
| 12.5 Dans chaque ensemble de pages, le moteur de recherche est-il atteignable de manière identique ? | NA |  |
| 12.6 Les zones de regroupement de contenus présentes dans plusieurs pages web (zones d’en-tête, de navigation principale, de contenu principal, de pied de page et de moteur de recherche) peuvent-elles être atteintes ou évitées ? | C |  |
| 12.7 Dans chaque page web, un lien d’évitement ou d’accès rapide à la zone de contenu principal est-il présent (hors cas particuliers) ? | C |  |
| 12.8 Dans chaque page web, l’ordre de tabulation est-il cohérent ? | C |  |
| 12.9 Dans chaque page web, la navigation ne doit pas contenir de piège au clavier. Cette règle est-elle respectée ? | C | Cinq pages parcourues, sans piège (86 arrêts sur la calculatrice FR). |
| 12.10 Dans chaque page web, les raccourcis clavier n’utilisant qu’une seule touche (lettre minuscule ou majuscule, ponctuation, chiffre ou symbole) sont-ils contrôlables par l’utilisateur ? | NA |  |
| 12.11 Dans chaque page web, les contenus additionnels apparaissant au survol, à la prise de focus ou à l’activation d’un composant d’interface sont-ils si nécessaire atteignables au clavier ? | C |  |

### 13. Consultation

| Critère | Statut | Remarque |
|---|---|---|
| 13.1 Pour chaque page web, l’utilisateur a-t-il le contrôle de chaque limite de temps modifiant le contenu (hors cas particuliers) ? | À confirmer | `/` redirige aussitôt selon la langue du navigateur, sans avertir le visiteur. |
| 13.2 Dans chaque page web, l’ouverture d’une nouvelle fenêtre ne doit pas être déclenchée sans action de l’utilisateur. Cette règle est-elle respectée ? | C |  |
| 13.3 Dans chaque page web, chaque document bureautique en téléchargement possède-t-il, si nécessaire, une version accessible (hors cas particuliers) ? | NA |  |
| 13.4 Pour chaque document bureautique ayant une version accessible, cette version offre-t-elle la même information ? | NA |  |
| 13.5 Dans chaque page web, chaque contenu cryptique (art ASCII, émoticône, syntaxe cryptique) a-t-il une alternative ? | NA |  |
| 13.6 Dans chaque page web, pour chaque contenu cryptique (art ASCII, émoticône, syntaxe cryptique) ayant une alternative, cette alternative est-elle pertinente ? | NA |  |
| 13.7 Dans chaque page web, les changements brusques de luminosité ou les effets de flash sont-ils correctement utilisés ? | NA |  |
| 13.8 Dans chaque page web, chaque contenu en mouvement ou clignotant est-il contrôlable par l’utilisateur ? | NA |  |
| 13.9 Dans chaque page web, le contenu proposé est-il consultable quelle que soit l’orientation de l’écran (portrait ou paysage) (hors cas particuliers) ? | C |  |
| 13.10 Dans chaque page web, les fonctionnalités utilisables ou disponibles au moyen d’un geste complexe peuvent-elles être également disponibles au moyen d’un geste simple (hors cas particuliers) ? | NA |  |
| 13.11 Dans chaque page web, les actions déclenchées au moyen d’un dispositif de pointage sur un point unique de l’écran peuvent-elles faire l’objet d’une annulation (hors cas particuliers) ? | C |  |
| 13.12 Dans chaque page web, les fonctionnalités qui impliquent un mouvement de l’appareil ou vers l’appareil peuvent-elles être satisfaites de manière alternative (hors cas particuliers) ? | NA |  |

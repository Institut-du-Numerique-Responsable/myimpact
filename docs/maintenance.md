# Maintenance

## Bibliothèques tierces

Le site n'embarque que trois dépendances, sans bibliothèque JavaScript générale, toutes auto-hébergées — aucun CDN.

| Composant | Version | Rôle | Licence |
|---|---|---|---|
| tarteaucitron.js | 1.40.0 | Bandeau et panneau de consentement | MIT |
| Font Awesome Free | 7.3.1 | Icônes SVG intégrées aux pages | CC BY 4.0 |
| Montserrat | — | Police variable auto-hébergée | SIL OFL 1.1 |

`THIRD_PARTY_NOTICES.md` doit refléter ces versions : le mettre à jour en même
temps que la bibliothèque.

### tarteaucitron

```bash
curl -sL https://registry.npmjs.org/tarteaucitronjs/-/tarteaucitronjs-<version>.tgz -o /tmp/tac.tgz
tar xzf /tmp/tac.tgz -C /tmp
cp /tmp/package/{tarteaucitron.js,package.json,LICENSE,README.md} tarteaucitron/
cp /tmp/package/css/tarteaucitron.css tarteaucitron/css/
cp /tmp/package/lang/tarteaucitron.{en,fr,nl,de,es,it}.min.js tarteaucitron/lang/
```

Après mise à jour, vérifier **dans le navigateur** — un CMP qui ne s'affiche
plus est une non-conformité RGPD, pas un simple défaut visuel :

1. effacer les cookies `tarteaucitron*`, recharger : le bandeau doit apparaître ;
2. ouvrir le panneau : le service **Matomo** doit y figurer, avec « Autoriser »
   et « Interdire » ;
3. accepter, puis vérifier que Matomo enregistre la visite ;
4. la console ne doit montrer aucune violation CSP.

Le service Matomo est défini dans `cookie-consent.js` (`matomoinr`) : le service
`matomocloud` de la bibliothèque charge Matomo dans son `fallback`, donc avant
tout consentement. Avec `useExternalJs: true`, tarteaucitron ne charge ni
`tarteaucitron.services.js` ni sa traduction : chaque page appelle elle-même
`tarteaucitron/lang/tarteaucitron.<langue>.min.js`. Après une mise à jour,
changer le paramètre `?v=` de ces fichiers dans les 27 pages (cache d'un an).

La CSP n'autorise ni script inline ni `eval` : un service tarteaucitron qui
injecte du script inline (chargé par `makeAsync.execJS`, qui appelle `eval`)
ne fonctionnera pas. Le tester sous la CSP avant de l'ajouter.

## Facteurs d'impact

Les équipements d'origine sont dans le `devices.js` de chaque langue
(`devices-en.js` à la racine) : modifier un facteur **dans les six fichiers**,
c'est le point le plus facile à rater. Les équipements récents sont dans
`equipment-additions.js`, les mix électriques dans
`electricity-mixes.js`, communs aux six langues.

Les équivalences carbone, elles, viennent de l'API Impact CO₂ de l'ADEME et se
mettent à jour d'elles-mêmes ; les valeurs de repli intégrées au projet ne
servent qu'en cas d'indisponibilité.

### Mix électriques

Electricity Maps publie ses moyennes annuelles en début d'année et CO2.js les
republie. Reprendre les 15 pays du dernier `yearly_<année>` du paquet
`@tgwf/co2` (en g/kWh, à diviser par 1000), puis reporter valeurs et année dans
`electricity-mixes.js`, les six pages « Sources & détails », les deux README et
`THIRD_PARTY_NOTICES.md`. Changer le `?v=` dans les six pages d'accueil. Le test
compare les tableaux des pages au fichier.

Reporter aussi la France, l'Irlande et les États-Unis dans `storageMixes`, à la
fin du même fichier : le calcul du stockage cloud les utilise. Mettre à jour les
valeurs par Go dans les six pages d'accueil, les six pages « Sources & détails »,
les deux README et `docs/sources.md`.

`ADEME_FRENCH_MIX`, dans `impactco2-equivalents.js`, est le mix de l'ADEME : ne
pas l'aligner sur Electricity Maps.

### IA générative

`tools/build-ai-models.py` calcule `ai-models.js` avec la bibliothèque Python
EcoLogits, qui n'est pas déployée :

```bash
uv run --with ecologits==0.12.0 tools/build-ai-models.py
```

À chaque version d'EcoLogits : changer le numéro dans le script, ce document,
`README.md` et `THIRD_PARTY_NOTICES.md`, relire la liste `MODELS`, relancer le
script, puis reporter les valeurs, la version et la date dans le tableau des six
pages « Sources & détails ». Changer enfin le `?v=` de `ai-models.js` dans les
six pages d'accueil. Le test compare ces tableaux au fichier.

À chaque révision des facteurs :

1. mettre à jour les fichiers ci-dessus et les valeurs de repli de
   `impactco2-equivalents.js` ;
2. mettre à jour les pages « Sources & détails » (la date de dernier relevé y
   est écrite) ;
3. incrémenter le numéro de version affiché sur les pages d'accueil ;
4. relancer `python3 tools/build-seo.py` — `llms-full.txt` reprend le texte des
   pages « Sources & détails » ;
5. déployer, vérifier, soumettre à IndexNow.

## Interface

`stylesheet-inr.css` n'emploie que deux formes : le point, pour une quantité de
CO₂e ou une rubrique, et l'aplat droit pour le reste. Ni coins arrondis, ni
liseré de couleur, ni dégradé décoratif.

Ajouter une rubrique demande cinq gestes :

1. une `<section>` dans les six pages d'accueil ;
2. sa ligne `class="part"` dans le sommaire, avec `part_<id>` et `share_<id>` ;
3. sa valeur dans `parts`, fonction `updateTotals` de `calculator.js` ;
4. sa couleur et son pictogramme dans la feuille de style (variable, titre,
   point, ligne du sommaire, survol) ;
5. la liste des rubriques de `tests/check-static.rb`.

La couleur doit garder un contraste d'au moins 3:1 sur le blanc et sur le fond
du panneau (`--wash`).

Après un changement visible, refaire les deux captures en français :
`img/myimpact-interface-fr.png` (1344 × 1153, aussi utilisée comme image de
partage) et `img/myimpact-interface-mobile-fr.png` (390 × 844).

## security.txt

`.well-known/security.txt` (RFC 9116) indique où signaler une vulnérabilité.
Son champ `Expires` doit rester dans le futur : le repousser d'un an avant
l'échéance. `tests/check-static.rb` échoue une fois la date passée.

## Ajouter une langue

1. Dupliquer un répertoire de langue existant, traduire HTML et `devices.js`
   (texte de l'option « placeholder » du choix d'équipement compris).
2. Ajouter la langue à chaque groupe de `GROUPS` dans `tools/build-seo.py`.
3. Ajouter le sélecteur de langue dans les pages des autres langues.
4. Compléter `llms.txt` (liste des langues) et la liste des locales de
   `tarteaucitron` si nécessaire.
5. Relancer le générateur, déployer, vérifier les `hreflang` réciproques.

## Mentions légales

Six fichiers, un par langue. Toute modification doit être portée dans les six,
avec le numéro de version et la date en tête de page.

Elles contiennent : éditeur (avec **RNA** et **SIREN**), directeur de la
publication, hébergeur, limitation de responsabilité, droits RGPD et contact du
DPO, autorité de contrôle, cookies et mesure d'audience, données Impact CO₂ /
ADEME, propriété intellectuelle et renvoi aux licences tierces.

## Contrôles

Le répertoire `tests/` contient des contrôles statiques (`check-static.rb`,
`check-impactco2.js`) et un test du calcul (`check-calculator.js`).
`ruby tests/check-static.rb` lance les trois ; GitHub Actions le fait à chaque
pull request.

## Calendrier suggéré

| Fréquence | À faire |
|---|---|
| À chaque publication | Vérifier les pages en production, la console, les équivalents carbone |
| Trimestriel | Versions des bibliothèques, parcours de consentement |
| Semestriel | Facteurs d'impact, modèles d'IA (EcoLogits), dates des pages « Sources & détails » |
| Annuel | Mix électriques, mentions légales (identifiants, DPO, hébergeur), licences tierces |

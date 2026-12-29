# Déploiement et exploitation

## Où tourne le site

| | |
|---|---|
| URL | https://myimpact.isit-europe.org |
| Hébergement | OVH, hébergement mutualisé |
| Chemin serveur | `~/myimpact` |
| Accès | SSH, alias `myimpact-prod` à déclarer dans `~/.ssh/config` ; l'INR fournit l'hôte et le compte |
| Dépôt | `Institut-du-Numerique-Responsable/myimpact` (public) |

Il n'y a **pas de déploiement automatique**. Le serveur porte un dépôt git, mais
il ne sert qu'à comparer : la publication se fait par copie de fichiers.

## Publier une modification

```bash
# 1. Travailler en local sur un clone à jour
git clone https://github.com/Institut-du-Numerique-Responsable/myimpact.git
cd myimpact

# 2. Régénérer les artefacts SEO si des pages ont été ajoutées ou renommées
python3 tools/build-seo.py

# 3. Déployer les fichiers modifiés
scp index.html sitemap.xml \
    myimpact-prod:myimpact/

#    ou, pour une langue entière
rsync -av fr/ \
    myimpact-prod:myimpact/fr/

# 4. Vérifier en production (voir plus bas)
# 5. Committer et ouvrir une pull request
```

La branche `main` est protégée : une pull request approuvée est nécessaire.

## Vérifier après déploiement

Le pare-feu OVH renvoie **403 à toute requête qui garde le User-Agent par défaut
de curl** : fournir un User-Agent de navigateur, sinon les résultats sont faux.

```bash
UA="Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/141.0 Safari/537.36"

# Les pages répondent
for u in / /fr/ /de/ /es/ /it/ /nl/ /llms.txt /sitemap.xml /robots.txt; do
  printf "%-16s " "$u"
  curl -s -o /dev/null -A "$UA" -w "%{http_code}\n" "https://myimpact.isit-europe.org$u"
done

# Les en-têtes de sécurité sont présents
curl -sI -A "$UA" https://myimpact.isit-europe.org/ | grep -i \
  -e content-security-policy -e strict-transport -e x-frame-options
```

Dans le navigateur, sur une page de calculatrice :

- la console ne montre **aucune violation CSP** ;
- le bandeau de consentement s'affiche pour un visiteur sans choix enregistré ;
- le total en kg CO₂e s'affiche et les **équivalents carbone** se remplissent
  (c'est le test de l'appel à `impactco2.fr`).

## Comparer la production et le dépôt

À faire dès qu'un doute existe sur ce qui est réellement en ligne :

```bash
rsync -a --exclude '.git' \
  myimpact-prod:myimpact/ /tmp/myimpact-prod/

cd /chemin/vers/le/clone
git ls-files | while read -r f; do
  if   [ ! -e "/tmp/myimpact-prod/$f" ]; then echo "MANQUANT EN PROD : $f"
  elif ! cmp -s "$f" "/tmp/myimpact-prod/$f"; then echo "DIFFERENT : $f"
  fi
done
```

Résultat attendu : aucune ligne.

## Revenir en arrière

GitHub garde toutes les versions publiées. Pour restaurer un fichier, choisir le
commit voulu dans l'historique de `main`, puis lancer sur le serveur :

```bash
cd ~/myimpact
git fetch origin
git log --oneline origin/main -- <fichier>   # trouver le commit
git show <commit>:<fichier> > <fichier>.tmp && mv <fichier>.tmp <fichier>
```

Le fichier en ligne ne change que si Git a trouvé la version demandée. Le serveur a
Git 2.20.1, sans la commande `git restore`.

Ne pas utiliser `git checkout -- <fichier>` : cette commande reprend la version du
dernier alignement du dépôt du serveur, qui peut dater de plusieurs livraisons.

Avant une intervention notable, déposer une archive de `~/myimpact` dans
`~/backups/myimpact-<date>/` et vérifier qu'elle s'ouvre. La supprimer une fois la
livraison contrôlée, si GitHub contient tous ses fichiers. Le 29 décembre 2026,
nous avons supprimé les archives de MyImpact après cette vérification.

## Le dépôt git du serveur

Il sert de **point de comparaison**, pas de mécanisme de publication. Le
`HEAD` doit rester aligné sur `origin/main` :

```bash
cd ~/myimpact && git fetch origin && git reset --mixed origin/main
```

`reset --mixed` repositionne le pointeur **sans toucher aux fichiers en ligne** :
c'est ce qu'il faut ici, un `--hard` écraserait la production.

> Historique : jusqu'en septembre 2026, ce dépôt local pointait sur un
> historique d'avril 2026 **sans racine commune** avec GitHub, ce qui faisait
> annoncer à `git status` « 3 commits d'avance, 41 de retard » alors que les
> fichiers en ligne étaient à jour. Ces 3 commits (`0891bd9`, `980dd51`,
> `6c05e28`) ont sur GitHub des équivalents au contenu identique : `b9358ef`,
> `33f46f1` et `cf36059`.

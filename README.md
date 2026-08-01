# Carte mentale HRP

## Statut

Site publié avec GitHub Pages :
<https://trstnmnr.github.io/hrp-preparation-pyrenees/>

La version OpenAI Sites reste temporairement accessible, indépendamment de
GitHub Pages :
<https://hrp-preparation-pyrenees.tristan-meunier.chatgpt.site>

Le retrait prévu le 31 août 2026 à 12 h, heure de Paris, concerne uniquement la
version OpenAI Sites. Le dépôt GitHub est public afin de permettre GitHub Pages.

## Source de vérité

- `index.html` contient le site complet et interactif.
- `build.mjs` produit le worker statique attendu par OpenAI Sites.
- `publication-manifest.json` décrit la version effectivement publiée.
- [Figma](https://www.figma.com/design/YxW3bKmgcPDN5gY7p55kqu) sert de référence
  visuelle privée ; le code reste la source de production.

## Contrôles

Le projet ne nécessite aucune installation de dépendances :

```bash
npm run check
npm run build
```

Le contrôle vérifie notamment la syntaxe JavaScript, les scripts externes
autorisés, les liens HTTPS, la politique de sécurité, l'absence de collecte et
l'empreinte du fichier publié.

## Confidentialité

Le site rend volontairement visibles :

- le départ de Banyuls-sur-Mer ;
- la destination Hendaye ;
- le samedi 25 juillet 2026 à 14 h 30 ;
- un départ en binôme ;
- la trace générale et les ressources documentaires.

Il ne doit pas contenir de nom, adresse personnelle, téléphone, courriel,
position en temps réel, mesure d'audience, formulaire ou stockage local.

Les protections techniques comprennent :

- politique de référent `no-referrer` ;
- politique de sécurité du contenu restrictive ;
- aucune mesure d'audience, aucun formulaire et aucun stockage de données ;
- consignes `noindex`, `nofollow`, `noarchive` et `nosnippet` ;
- refus d'exploration ajouté dans `robots.txt`.

Ces consignes ne constituent pas un contrôle d'accès. Toute personne disposant
de l'adresse publique peut consulter et transmettre le site.

## Dépendances chargées à l'ouverture

La page charge D3 depuis `cdn.jsdelivr.net`, puis Floating UI et Lucide depuis
`unpkg.com`. Ces fournisseurs peuvent techniquement recevoir l'adresse IP et les
informations habituelles du navigateur. Aucun contenu du projet n'est envoyé
volontairement vers eux.

## Publication

Le workflow GitHub Actions unique vérifie chaque pull request. Après une mise à
jour de `main`, il contrôle et construit le site, puis publie uniquement
`index.html` et `robots.txt` avec GitHub Pages. Le chemin public est
`/hrp-preparation-pyrenees/` ; le site autonome n'exige pas de copie adaptée du
code source.

La publication OpenAI Sites reste séparée et manuelle. Voir `MAINTENANCE.md`
pour les contrôles, le fonctionnement durable et le retour arrière.

# Carte mentale HRP

## Statut

Site temporairement public sur OpenAI Sites :
<https://hrp-preparation-pyrenees.tristan-meunier.chatgpt.site>

La version publique est retirée de l'accès public le 31 août 2026 à 12 h,
heure de Paris. Le dépôt GitHub destiné à recevoir ce projet doit rester privé.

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

La publication reste manuelle : contrôle local, commit Git, version Sites,
déploiement, puis contrôle réel à 320 px et 1 440 px. Voir `MAINTENANCE.md` pour
le fonctionnement durable et frugal du projet.

# Maintenance du projet HRP

## Principes

1. Le dépôt GitHub reste privé.
2. `index.html` est la source de production ; Figma est une référence visuelle.
3. Une modification répond à un besoin observé, pas à une possibilité technique.
4. Aucune dépendance n'est ajoutée sans gain net de sécurité ou de maintenance.
5. La publication sur OpenAI Sites reste une action manuelle et vérifiée.

## Cycle de modification

1. Décrire le besoin dans une issue GitHub concise.
2. Utiliser Figma seulement si la modification concerne la structure visuelle.
3. Créer une branche dédiée et modifier le moins de fichiers possible.
4. Exécuter `npm run check` puis `npm run build`.
5. Contrôler le rendu à 320 px et 1 440 px.
6. Relire la pull request avant fusion.
7. Publier manuellement sur OpenAI Sites et mettre à jour le manifeste.

## Contrôle de confidentialité

Avant toute publication, vérifier :

- aucun nom, courriel, téléphone ou adresse personnelle ;
- aucune position en temps réel ni donnée de suivi ;
- aucune clé, aucun jeton et aucune variable secrète dans Git ;
- maintien de `noindex`, `no-referrer` et de la politique CSP ;
- nécessité réelle de toute nouvelle ressource externe.

Ne jamais placer une information sensible dans une issue, une capture Figma ou
un commentaire de pull request. En cas d'exposition, retirer l'accès public,
révoquer le secret concerné et nettoyer l'historique avant de republier.

## Frugalité

- conserver un site statique sans framework ni base de données ;
- garder un seul workflow GitHub, limité aux fichiers fonctionnels ;
- ne pas dupliquer le contenu dans Figma ;
- regrouper les petites corrections cohérentes dans une même version ;
- réévaluer les liens uniquement avant un partage ou une mise à jour ;
- archiver le dépôt et passer Figma en lecture seule lorsque le site est retiré.

## Référence Figma

Fichier privé : [HRP - référence visuelle mobile et ordinateur](https://www.figma.com/design/YxW3bKmgcPDN5gY7p55kqu)

Le fichier contient :

- une vue ordinateur complète de la bannière, des huit thèmes et du tableau ;
- une vue mobile de la navigation persistante et de la bannière sans espace vide ;
- les deux composants visuels réutilisés et les règles de gouvernance du projet.

Le forfait Figma Starter a atteint sa limite d'appels pendant la création. Ne pas
souscrire un forfait payant pour ce seul projet : poursuivre les finitions dans
le navigateur ou attendre le renouvellement de la limite. Les textes, les URL,
les métadonnées et les comportements interactifs restent exclusivement dans
`index.html`.

## Retrait prévu

Le 31 août 2026 à 12 h, heure de Paris :

1. repasser l'accès OpenAI Sites en mode propriétaire uniquement ;
2. vérifier que l'adresse publique demande une autorisation ;
3. archiver le dépôt GitHub si aucune évolution n'est prévue ;
4. conserver une archive locale et la référence Figma en lecture seule.

## Reprise rapide

Lire `README.md`, puis exécuter :

```bash
npm run check
npm run build
```

La prochaine action doit toujours être décrite dans une issue GitHub unique.

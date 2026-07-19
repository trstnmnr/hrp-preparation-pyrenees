# Carte mentale HRP - préparation de publication

## Statut

**VALIDÉ POUR SITES - NON PUBLIÉ**

Ce dossier est une copie de travail destinée à OpenAI Sites. Les informations
rendues publiques et l'échéance de retrait ont été validées. À ce stade, aucun
fichier n'a encore été envoyé vers un service externe et aucune URL publique
n'a été créée.

## Contenu

- `index.html` : version web directe, sans l'iframe de l'ancien fichier de partage.
- `robots.txt` : demande aux robots de ne pas explorer le site.
- `publication-manifest.json` : paramètres proposés pour la mise en ligne et le retrait.
- `VALIDATION-PUBLICATION.md` : décisions à confirmer avant toute publication.

## Protections déjà intégrées

- politique de référent `no-referrer` ;
- politique de sécurité du contenu déjà présente dans la page ;
- carte topographique embarquée dans le fichier ;
- aucune mesure d'audience, aucun formulaire et aucun stockage de données ;
- consignes `noindex`, `nofollow`, `noarchive` et `nosnippet` ;
- refus d'exploration ajouté dans `robots.txt`.

Ces consignes réduisent l'exposition aux moteurs de recherche, mais elles ne
constituent pas un contrôle d'accès. Pendant la phase publique, toute personne
disposant de l'adresse pourra consulter et transmettre la carte.

## Données visibles si le site est publié

- départ de Banyuls-sur-Mer ;
- destination Hendaye ;
- samedi 25 juillet 2026 à 14 h 30 ;
- départ en binôme ;
- trace générale de la HRP et principaux sommets ;
- ressources documentaires et leurs adresses.

Aucun nom, adresse personnelle, numéro de téléphone, adresse électronique ou
position en temps réel n'a été identifié dans la page.

## Dépendances chargées à l'ouverture

La page charge D3 depuis `cdn.jsdelivr.net`, puis Floating UI et Lucide depuis
`unpkg.com`. Ces fournisseurs peuvent techniquement recevoir l'adresse IP et les
informations habituelles du navigateur des visiteurs. Aucun contenu du projet
n'est envoyé volontairement vers eux.

## Prochaine action unique

Créer le projet Sites, transmettre le commit validé, enregistrer une version,
vérifier son aperçu puis publier. Le retrait est fixé au 31 août 2026 à 12 h,
heure de Paris.

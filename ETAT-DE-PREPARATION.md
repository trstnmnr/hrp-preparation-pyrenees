# État de préparation

Date du contrôle : 19 juillet 2026  
État : **préparation locale terminée, aucune transmission externe**

## Réalisé

- conversion de la carte en page `index.html` directement hébergeable ;
- suppression de l'enveloppe iframe de partage ;
- conservation de la navigation, de la recherche, du tableau et de la carte agrandie ;
- ajout des métadonnées utiles à la prévisualisation dans les messageries ;
- ajout de consignes contre l'indexation et l'archivage par les moteurs de recherche ;
- resserrement de la politique de sécurité aux domaines réellement utilisés ;
- préparation des paramètres Sites et de la procédure de retrait ;
- enregistrement des empreintes SHA-256 de la source et de la page préparée.

## Contrôles réussis

- syntaxe des trois scripts intégrés ;
- liste fermée de quatre scripts externes ;
- vingt-et-un liens de ressources en HTTPS ;
- absence de formulaire, cookie, stockage local, géolocalisation ou mesure d'audience ;
- absence de nom de personne, courriel ou téléphone identifié ;
- unicité des identifiants HTML principaux ;
- taille de la page inférieure à 2 Mo.

Commande de contrôle :

```bash
/Users/tristanmeunier/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node scripts/check-site.mjs
```

## Restant volontairement en attente

- validation explicite des informations rendues publiques ;
- choix de la date et de l'heure de retrait ;
- création du projet OpenAI Sites ;
- transmission du dépôt source ;
- aperçu hébergé et test visuel réel ;
- passage en accès public ;
- vérification du retrait à l'échéance.

Le test visuel local automatisé n'a pas été réalisé : le navigateur intégré
interdit les adresses de fichiers locales et l'ouverture d'un serveur local
nécessite une autorisation. Aucun contournement n'a été tenté.

## Reprise

Ouvrir `VALIDATION-PUBLICATION.md`, confirmer les quatre cases et renseigner
l'échéance de retrait. La publication ne doit pas commencer avant cette étape.


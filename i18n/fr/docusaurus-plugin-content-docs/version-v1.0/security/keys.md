---
title: Protection
sidebar_position: 3
plans: [free, enterprise]
---

# Protection

Les éléments sont chiffrés sur votre appareil. Le serveur vérifie la connexion, synchronise les changements et stocke le texte chiffré. Le texte en clair des éléments et la clé entière du coffre n'atteignent pas le serveur.

## Clé partagée

La clé d'accès est assemblée à partir de trois parts :

| Part | Où elle vit |
| --- | --- |
| Part serveur | Sur le serveur. Cette part seule ne peut pas ouvrir le coffre. |
| Part appareil | La clé qui l'ouvre reste sur l'appareil. Depuis 1.0.0-beta.3 le serveur stocke cette part uniquement sous forme scellée. |
| Part mot de passe | Dérivée du mot de passe principal. Le mot de passe lui-même n'est pas stocké sur le serveur. |

Pour ouvrir le coffre, le client récupère la part serveur, lit la part appareil, dérive la part mot de passe, et seulement ensuite déchiffre les clés des coffres.

Depuis 1.0.0-beta.3, une fuite de la base serveur ou d'une sauvegarde serveur ne permet à personne de forcer le mot de passe principal hors ligne. Voir [Fuite de la base serveur](./server-db-leak.md).

## Clés de coffre et éléments

Chaque coffre a sa propre clé. Les éléments à l'intérieur du coffre sont chiffrés avec cette clé. Les fichiers sont chiffrés séparément et stockés déjà chiffrés.

Quand l'accès change, la clé du coffre est renouvelée.

## Ce qui limite encore l'accès

- Un nouvel appareil n'ouvrira pas le coffre tant que vous ne l'aurez pas confirmé sur un appareil auquel vous faites déjà confiance.
- Sur self-hosted, le premier compte (propriétaire) est créé dans l'assistant de première exécution, sur `/setup`, avec le code de configuration à usage unique de l'installateur. Voir [Première configuration](../getting-started/first-setup.md). La connexion par e-mail utilise un code à usage unique.
- Second facteur : "Application d'authentification" et "Codes de secours".
- Le coffre s'ouvre avec le mot de passe principal. Sur cet appareil vous pouvez activer un PIN à 6 chiffres et la biométrie. Ils ne sont pas copiés vers d'autres appareils.
- Pour certaines zones vous pouvez demander une confirmation à nouveau : les sections "Capsules", "Surveillance" (sur Enterprise), "Outils" et "Paramètres du coffre" ; les fenêtres "Mes paramètres", "Éléments", "Capsules", "Coffres" et "Dossiers" ; et l'action "Suppression".
- Un profil décide quels éléments un membre voit. Un rôle décide quels paramètres de l'espace de travail il peut ouvrir.

Les contrôles de mots de passe dans la surveillance s'exécutent sur l'appareil. Seul un préfixe SHA-1 est envoyé au service de fuites. L'appareil n'envoie pas le mot de passe lui-même. La surveillance est sur Enterprise. Voir [Surveillance](../monitoring.md).

## Étapes suivantes

- [Fuite de la base serveur](./server-db-leak.md)
- [Zero-knowledge](./zero-knowledge.md)
- [Prêt pour le Q-Day](./qday.md)
- [Profil](../account/profile.md)
- [Surveillance](../monitoring.md)

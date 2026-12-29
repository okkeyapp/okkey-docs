---
title: Enterprise
sidebar_position: 6
plans: [free, enterprise]
---

# Enterprise

Enterprise est Okkey self-hosted avec un ensemble de fonctionnalités plus large. Vous l'installez vous-même avec les [étapes d'installation](./free.md). Un collaborateur Okkey active le forfait ensuite.

Ceci est une beta. Il n'y a pas encore eu d'audit de sécurité indépendant.

## Ce que le forfait ajoute

Les chiffres et la liste complète sont sur [Forfaits](../plans.md). En bref, Enterprise diffère de Free ainsi :

| Fonctionnalité | Enterprise |
| --- | --- |
| Membres supplémentaires | selon la licence |
| Coffres partagés | sans limite |
| Rôles et profils personnalisés | oui |
| Appareils de confiance et contacts de confiance | oui |
| Paramètres avancés des capsules : expiration, mot de passe et limite de tentatives, accès membres uniquement, approbation du propriétaire | oui |

Les capsules, les fichiers dans les éléments, les rôles et profils intégrés, la clé de récupération, le générateur, l'importation et l'exportation sont aussi sur Free. Le self-hosted n'a déjà pas de plafond de stockage sur Free.

La carte dans Changer de forfait liste "Stockage illimité" parmi ses lignes. Comparez les fonctionnalités avec le tableau sur [Forfaits](../plans.md).

## Comment le demander

1. Ouvrez "Paramètres", "Changer de forfait". "Envoyer une demande" ouvre "Demande de licence". La fenêtre dit : "L'équipe Okkey vous contactera au sujet d'une licence auto-hébergée."
2. Remplissez "E-mail de réponse" et "Nombre de membres de l'espace de travail". Choisissez "Envoyer".

Le message va à `OKKEY_SALES_EMAIL` depuis `.env`. Vous définissez cette adresse lors de l'[installation](./free.md). Okkey accepte au plus 3 demandes d'un espace de travail sur 24 heures glissantes. Les textes d'erreur sont sur [Changer de forfait](../workspace/plan.md).

## Fichier de licence

Un collaborateur Okkey active Enterprise. Il délivre un fichier de licence pour votre serveur : le propriétaire de l'espace de travail copie l'empreinte d'instance dans "Paramètres", "Changer de forfait" et l'envoie à l'équipe Okkey.

Seul le propriétaire de l'espace de travail téléverse le fichier, dans la même section "Changer de forfait". La vérification s'exécute sur votre serveur ; le travail quotidien n'a pas besoin d'une connexion permanente au portail de licence.

"URL publique de l'application" (définie à l'étape "Serveur" de l'assistant de première exécution ou dans "Paramètres", "Messagerie", la même valeur que `PUBLIC_APP_URL`) doit correspondre à l'adresse pour laquelle la licence a été délivrée. Une licence n'est pas délivrée ni acceptée pour `localhost`.

Le renouvellement est une nouvelle licence, installée à nouveau par le propriétaire. 30, 7 et 1 jour avant la fin de l'abonnement, le propriétaire de l'espace de travail voit dans l'application web la bannière "Mises à jour Enterprise" avec la date de fin des mises à jour. Les e-mails de rappel à 30, 7 et 1 jour vont au propriétaire via le même mail vérifié configuré dans l'assistant et dans Paramètres, Messagerie - le même chemin que les codes à usage unique et les invitations. Tant que le mail est inactif, seul le rappel dans l'application reste.

Les fonctions Enterprise s'activent après que le propriétaire a installé une licence valide, non expirée. Sans fichier, ou si le fichier n'est pas accepté, les limites Free s'appliquent et ces fonctions restent désactivées. Après qu'un collaborateur Okkey a déjà connecté le forfait, le propriétaire voit le titre "Licence Enterprise" dans Changer de forfait, l'empreinte d'instance, et peut téléverser un fichier même sans licence encore. Plus de détail sous [Quand la licence se termine](#when-the-license-ends).

Les détails d'écran sont sur [Changer de forfait](../workspace/plan.md).

## Mises à jour

Les images Okkey sont mises à jour de la même façon que sur Free. Les étapes sont sur [Mise à jour](../admin/upgrade.md). Mettez à jour Enterprise avec le [flux en ligne](../admin/upgrade.md#update-feeds) séparé, [Compose](../admin/upgrade.md#steps) ou un package hors ligne. Pour un réseau fermé, voir [mode isolé](../admin/upgrade.md#isolated-mode).

Toute personne connectée voit la version en bas de la barre latérale. "Mise à jour système" s'ouvre depuis là. La ligne "Enterprise" est présente quand le module est installé : la fenêtre montre la version et un SHA court quand l'installation en signale un. Les détails de la fenêtre et des flux core et Enterprise sont sur [Mise à jour](../admin/upgrade.md#the-window-in-the-app).

## Quand la licence se termine {#when-the-license-ends}

Pour activer Enterprise, vous avez besoin d'une licence valide, non expirée. La licence pour votre propre serveur se paie une seule fois. La date de fin des mises à jour Enterprise est indiquée dans l'application web : "Paramètres", "Changer de forfait". Pour les licences déjà émises, cette date est la date de fin de la licence, et vous n'avez pas besoin d'une nouvelle licence.

Une fois activé, Enterprise reste disponible définitivement. Les mises à jour Enterprise arrivent jusqu'à la date de fin de la licence, puis cessent d'arriver. Toutes les fonctions Enterprise sont conservées. La seule limite est le nombre de membres indiqué dans la licence.

Les mises à jour du cœur d'Okkey sont toujours disponibles, quel que soit l'abonnement aux mises à jour Enterprise.

Vous pouvez téléverser à nouveau une licence dans "Changer de forfait", de la même manière que la première fois.

Le même texte est sur [Forfaits](../plans.md#when-the-enterprise-license-ends).

## Comment vérifier

1. Sur une installation Free uniquement, Changer de forfait montre la carte "Enterprise" et "Envoyer une demande".
2. Après qu'un collaborateur Okkey a connecté Enterprise, mais avant un fichier de licence valide (ou si le fichier n'est pas accepté), le propriétaire voit le titre "Licence Enterprise" dans Changer de forfait et le statut "Aucune licence signée pour le moment. Les modules Enterprise restent désactivés jusqu’à l’installation d’un jeton de licence vérifié." ou "La licence signée est invalide - les modules Enterprise restent désactivés jusqu’à l’installation d’un jeton valide." Puis l'empreinte d'instance, l'indication "Copiez l’empreinte et collez-la sur le portail des licences pour émettre un jeton. Ensuite, téléversez le fichier de licence ci-dessous.", et les boutons "Copier l’empreinte" et "Téléverser le fichier de licence". Les fonctions Enterprise sont encore désactivées, les limites Free s'appliquent.
3. Si l'abonnement est terminé : les fonctions Enterprise et le nombre de membres payé sont conservés sans limite de durée ; les données et les membres restent inchangés. Les mises à jour Enterprise n'arrivent plus, les mises à jour du cœur d'Okkey arrivent toujours.
4. Après l'installation d'une licence : Changer de forfait montre "La licence signée est active. Les fonctions Enterprise de cette version fonctionnent indéfiniment." et le titre "Forfait actuel : Enterprise".

## Étapes suivantes

- [Forfaits](../plans.md)
- [Changer de forfait](../workspace/plan.md)
- [Étapes d'installation](./free.md)
- [Mise à jour](../admin/upgrade.md)
- [Surveillance](../monitoring.md)

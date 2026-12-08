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
| Membres supplémentaires | sans limite |
| Coffres partagés | sans limite |
| Surveillance | oui |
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

Le renouvellement est un nouveau fichier, téléversé à nouveau par le propriétaire. Pendant les 30 derniers jours avant l'expiration, un rappel apparaît dans la section forfait. Les e-mails de rappel à 30, 7 et 1 jour vont au propriétaire via le même mail vérifié configuré dans l'assistant et dans Paramètres, Messagerie - le même chemin que les codes à usage unique et les invitations. Tant que le mail est inactif, seul le rappel dans l'application reste.

Les fonctions Enterprise ne s'activent qu'après que le propriétaire a téléversé un fichier de licence valide. Sans fichier, ou si le fichier n'est pas accepté, les limites Free s'appliquent et ces fonctions restent désactivées. Après qu'un collaborateur Okkey a déjà connecté le forfait, le propriétaire voit le titre "Licence Enterprise" dans Changer de forfait, l'empreinte d'instance, et peut téléverser un fichier même sans licence encore ; "Surveillance" est déjà dans la barre latérale. Si la licence a expiré, vous ne pouvez pas créer ni modifier les fonctions Enterprise ; vous pouvez toujours voir et supprimer ce qui est déjà là ; "Surveillance" reste dans la barre latérale. Plus de détail sous [Quand la licence se termine](#when-the-license-ends).

Les détails d'écran sont sur [Changer de forfait](../workspace/plan.md).

## Mises à jour

Les images Okkey sont mises à jour de la même façon que sur Free. Les étapes sont sur [Mise à jour](../admin/upgrade.md). Mettez à jour Enterprise avec le [flux en ligne](../admin/upgrade.md#update-feeds) séparé, [Compose](../admin/upgrade.md#steps) ou un package hors ligne. Pour un réseau fermé, voir [mode isolé](../admin/upgrade.md#isolated-mode).

Toute personne connectée voit la version en bas de la barre latérale. "Mise à jour système" s'ouvre depuis là. La ligne "Enterprise" est présente quand le module est installé : la fenêtre montre la version et un SHA court quand l'installation en signale un. Les détails de la fenêtre et des flux core et Enterprise sont sur [Mise à jour](../admin/upgrade.md#the-window-in-the-app).

## Quand la licence se termine {#when-the-license-ends}

L'espace de travail passe au forfait Free. Vos données restent disponibles. Les coffres partagés et les membres fonctionnent dans les limites Free : un coffre partagé et jusqu'à 10 membres supplémentaires. Les fonctions Enterprise (paramètres avancés des capsules, rôles et profils personnalisés, appareils et contacts de confiance, surveillance) ne reçoivent plus de mises à jour. Vous ne pouvez pas créer ni modifier les fonctions Enterprise ; vous pouvez toujours voir et supprimer ce qui est déjà là.

Le même texte est sur [Forfaits](../plans.md#when-the-enterprise-license-ends).

## Comment vérifier

1. Sur une installation Free uniquement, la barre latérale n'a pas "Surveillance", et Changer de forfait montre la carte "Enterprise" et "Envoyer une demande".
2. Après qu'un collaborateur Okkey a connecté Enterprise, mais avant un fichier de licence valide (ou si le fichier n'est pas accepté), le propriétaire voit le titre "Licence Enterprise" dans Changer de forfait et le statut "Aucune licence signée pour le moment. Les modules Enterprise restent désactivés jusqu’à l’installation d’un jeton de licence vérifié." ou "La licence signée est invalide — les modules Enterprise restent désactivés jusqu’à l’installation d’un jeton valide." Puis l'empreinte d'instance, l'indication "Copiez l’empreinte et collez-la sur le portail des licences pour émettre un jeton. Ensuite, téléversez le fichier de licence ci-dessous.", et les boutons "Copier l’empreinte" et "Téléverser le fichier de licence". Les fonctions Enterprise sont encore désactivées, les limites Free s'appliquent ; la barre latérale a "Surveillance".
3. Si la licence a expiré : le même bloc avec le titre "Licence Enterprise" et le statut "La licence signée a expiré — la création et la modification des fonctions Enterprise sont verrouillées en douceur. Les données existantes restent lisibles et suppressibles." Vous ne pouvez pas créer ni modifier les fonctions Enterprise ; vous pouvez toujours voir et supprimer ; "Surveillance" reste dans la barre latérale.
4. Après téléversement d'un fichier valide : Changer de forfait montre "La licence signée est active." et le titre "Forfait actuel : Enterprise" ; la barre latérale a "Surveillance".

## Étapes suivantes

- [Forfaits](../plans.md)
- [Changer de forfait](../workspace/plan.md)
- [Étapes d'installation](./free.md)
- [Mise à jour](../admin/upgrade.md)
- [Surveillance](../monitoring.md)

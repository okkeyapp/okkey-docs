---
title: Changer de forfait
sidebar_position: 6
plans: [free, enterprise]
---

# Changer de forfait

La section "Changer de forfait" dans Paramètres dépend du fait qu'un collaborateur Okkey ait connecté Enterprise et qu'un fichier de licence valide soit en place.

Sur une installation Free uniquement, le titre du bloc est "Forfait actuel : Gratuit". En dessous : "Vous avez accès à toutes les fonctionnalités de base d'Okkey." À côté se trouve la carte "Enterprise". Le texte est "Toutes les fonctionnalités disponibles pour les équipes et les entreprises". Les lignes de la carte sont "Membres illimités", "Coffres partagés illimités", "Stockage illimité", "Rôles personnalisés", "Profils personnalisés" et "Et plus encore…". Ce qui diffère réellement de Free est sur [Forfaits](../plans.md).

Après qu'un collaborateur Okkey a connecté Enterprise, mais avant un fichier de licence valide (ou si le fichier n'est pas accepté), le propriétaire voit un seul titre "Enterprise license" et le statut "No signed license yet. Enterprise modules stay off until a verified license token is installed." ou "Signed license is invalid - Enterprise modules stay off until a valid token is installed." Puis l'empreinte d'instance, l'indication "Copy the fingerprint and paste it on the license portal to issue a token. Then upload the license file below.", et les boutons "Copy fingerprint" et "Upload license file". Les fonctions Enterprise restent désactivées, et les limites Free s'appliquent. Il n'y a pas de carte "Envoyer une demande" sur cet écran.

Si la licence a expiré, le même bloc montre le titre "Enterprise license" et le statut "Signed license has expired - Enterprise create and edit are soft-locked. Existing data stays readable and deletable." Vous ne pouvez pas créer ni modifier les fonctions Enterprise ; vous pouvez toujours voir et supprimer. "Surveillance" reste dans la barre latérale.

Après téléversement d'un fichier valide, le titre est "Forfait actuel : Enterprise". En dessous : "Vous avez accès à toutes les fonctionnalités Okkey pour les équipes et les entreprises". Le statut est "Signed license is active." Les fonctions Enterprise sont activées.

La section est visible quand le rôle autorise la ligne "Facturation". Les rôles intégrés "Propriétaire" et "Administrateur" l'ont. "Utilisateur" ne peut pas ouvrir les paramètres de l'espace de travail. Le bouton de demande fonctionne quand le rôle autorise les modifications sur cette ligne.

## Demande à l'équipe Okkey

1. Cliquez sur "Envoyer une demande". La fenêtre "Demande de licence" s'ouvre. Le texte est "L'équipe Okkey vous contactera au sujet d'une licence auto-hébergée."
2. Remplissez "E-mail de réponse" et "Nombre de membres de l'espace de travail". Le nombre est un entier, au moins 1. "Envoyer" reste désactivé jusqu'à ce que l'e-mail contienne "@" et que le nombre soit défini. "Annuler" ferme la fenêtre.
3. Cliquez sur "Envoyer". Tant que la demande reste à envoyer, le statut de la carte est "Soumettre une demande de contact". Après l'envoi : "Demande de contact soumise" et la date. Le bouton devient "Renvoyer".

Si le mail est inactif, "Envoyer" n'envoie pas de message depuis le serveur. Le programme de messagerie s'ouvre avec un message préparé vers `OKKEY_SALES_EMAIL`. La carte montre quand même la demande comme soumise. Comment activer le mail est sur [E-mail](../install/email.md).

Okkey accepte au plus 3 demandes pour un espace de travail sur 24 heures glissantes. Quand la limite est atteinte, la fenêtre se ferme aussitôt et la carte montre "Limite de 3 demandes de licence en 24 heures atteinte. Vous pourrez renvoyer à {'{when}'} (environ {'{hours}'} h)." Le bouton reste désactivé jusqu'alors.

Un mauvais e-mail dans la fenêtre montre "Saisissez un e-mail valide." Si l'envoi échoue : "Impossible d'envoyer la demande. Réessayez plus tard."

## Fichier de licence

Après qu'un collaborateur Okkey a connecté Enterprise, seul le propriétaire de l'espace de travail voit le panneau "Enterprise license" : l'empreinte d'instance, l'indication "Copy the fingerprint and paste it on the license portal to issue a token. Then upload the license file below.", le bouton "Copy fingerprint", et "Upload license file". Les administrateurs et membres ordinaires n'obtiennent pas ce bloc. Le panneau est disponible avant le téléversement d'un fichier et quand le fichier est invalide ou expiré. Sans fichier, ou si le fichier n'est pas accepté, les fonctions Enterprise restent désactivées et les limites Free s'appliquent. Si la licence a expiré, vous ne pouvez pas créer ni modifier les fonctions Enterprise ; vous pouvez toujours voir et supprimer. Les fonctions Enterprise ne s'activent qu'avec un fichier valide.

Textes de statut du panneau : aucun fichier - "No signed license yet. Enterprise modules stay off until a verified license token is installed." ; fichier invalide - "Signed license is invalid - Enterprise modules stay off until a valid token is installed." ; expiré - "Signed license has expired - Enterprise create and edit are soft-locked. Existing data stays readable and deletable." ; actif - "Signed license is active."

Le fichier est vérifié sur votre serveur ; le travail quotidien n'a pas besoin d'accès internet au portail de licence. Succès : "License accepted." Échec : "License rejected ({'{reason}'})." Quand la licence va expirer, le texte est : "License expires in {'{days}'} day(s). Renew with a new offline license file."

Le renouvellement est un nouveau fichier, téléversé à nouveau par le propriétaire. Comment obtenir le fichier et quelle adresse publique vous devez avoir sont sur [Enterprise](../install/enterprise.md).

## Comment vérifier

1. Connectez-vous en tant que propriétaire sur une installation Free uniquement. Paramètres, Changer de forfait montre "Forfait actuel : Gratuit" et la carte "Enterprise" avec "Envoyer une demande".
2. Connectez-vous en tant que membre avec le rôle "Utilisateur". Il n'y a pas d'élément "Paramètres".
3. Envoyez une demande avec un e-mail fonctionnel et un nombre de membres. La carte montre l'heure d'envoi et "Renvoyer".
4. Après qu'un collaborateur Okkey a connecté Enterprise, mais avant un fichier valide, connectez-vous en tant que propriétaire : Changer de forfait montre "Enterprise license", le statut sans fichier ou fichier invalide, l'empreinte, l'indication du portail de licence, "Copy fingerprint" et "Upload license file". Les fonctions Enterprise sont encore désactivées, et les limites Free s'appliquent. Un administrateur qui n'est pas propriétaire ne voit pas le bloc empreinte et téléversement.
5. Quand la licence a expiré : le statut expiré ; vous ne pouvez pas créer ni modifier les fonctions Enterprise ; vous pouvez toujours voir et supprimer.
6. Après téléversement d'un fichier valide : "Signed license is active." et "Forfait actuel : Enterprise" ; les fonctions Enterprise sont activées.

## Étapes suivantes

- [Forfaits](../plans.md)
- [Membres](./members.md)
- [Rôles](./roles.md)

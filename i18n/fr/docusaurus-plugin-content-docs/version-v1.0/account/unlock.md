---
title: Déverrouillage
sidebar_position: 6
plans: [free, enterprise]
---

# Déverrouillage

Le coffre se verrouille sur cet appareil. Il s'ouvre avec le mot de passe principal. Sur ce même appareil vous pouvez activer un code PIN et la biométrie. Les autres appareils ont toujours besoin du mot de passe principal. Les réglages ci-dessous sont disponibles sur Free et sur Enterprise.

## L'écran "Le coffre est verrouillé"

Le titre est "Le coffre est verrouillé", et le texte est "Saisissez votre mot de passe principal pour déverrouiller". Le champ est "Mot de passe principal", le bouton est "Déverrouiller", le lien est "Mot de passe principal oublié ?", et il y a "Se déconnecter".

Si la biométrie est activée, l'écran commence avec elle : "En attente de la biométrie…". En cas d'échec : "Échec de la biométrie. Utilisez une autre méthode de déverrouillage". S'il n'y a pas de biométrie et qu'un PIN est activé, l'écran s'ouvre sur "Code PIN". Depuis le mot de passe principal, "Utiliser le code PIN" passe au PIN, et "Utiliser le mot de passe principal" revient en arrière.

Un mauvais mot de passe : "Mot de passe principal incorrect". Un mauvais PIN : "PIN incorrect". Trop de tentatives PIN : "Trop de tentatives. Réessayez plus tard ou utilisez votre mot de passe principal." Trop de tentatives de mot de passe : "Trop de tentatives. Réessayez plus tard."

Le mot de passe principal n'ouvre pas le coffre sans connexion au serveur : "Le déverrouillage par mot de passe principal nécessite une connexion à votre serveur Okkey." Le PIN et la biométrie fonctionnent toujours hors ligne si vous les avez activés.

Dans l'application web, la clé du coffre ne vit que dans la mémoire de la page. Après un rechargement (F5) ou une réouverture, le coffre web est verrouillé et affiche "Le coffre est verrouillé". Déverrouillez-le avec un PIN (si activé), la biométrie (si activée) ou le mot de passe principal (nécessite une connexion au serveur). Dans l'extension de navigateur, le coffre reste déverrouillé tant que le navigateur est ouvert : fermer et rouvrir le popup ne le verrouille pas. Le coffre se verrouille quand vous fermez le navigateur.

Tant que le mot de passe a moins de 12 caractères, une indication après la connexion peut dire que vous pouvez continuer à l'utiliser. "Changer le mot de passe principal" mène au changement, et "Ignorer" masque l'indication.

## Sécurité {#security}

L'élément "Sécurité" dans "Paramètres de l'appareil". L'adresse est `?popup=settings|deviceSecurity`. La légende indique que les préférences s'appliquent uniquement au navigateur actuel.

| Paramètre | Ce qu'il fait | Valeurs |
| --- | --- | --- |
| "Délai d'inactivité de l'appareil" | Après une pause, le coffre se verrouille. Tant que vous n'avez pas choisi une durée vous-même, la pause est de 15 minutes. | 1, 5, 15 et 30 minutes, 1 heure et 4 heures. |
| "Verrouiller le coffre lorsque l'appareil se verrouille" | Le coffre se verrouille quand l'appareil s'endort. | Activé par défaut. |
| "Vider le presse-papiers" | Un mot de passe copié est effacé du presse-papiers. | "Jamais" (par défaut), 10 et 30 secondes, 1, 2 et 5 minutes. "Jamais" laisse le mot de passe dans le presse-papiers. |

L'écran "Confirmer l'accès" pour les zones du [mot de passe principal](./profile.md#master-password) essaie la biométrie, puis le PIN, puis le mot de passe principal, quand ils sont activés.

## Déverrouiller sur cet appareil {#unlock}

L'élément "Déverrouiller". L'adresse est `?popup=settings|deviceUnlock`.

| Paramètre | Ce qu'il fait |
| --- | --- |
| "Déverrouillage biométrique" | Ouvre le coffre avec la biométrie de l'appareil. Nécessite une passkey ou un authenticator qui prend en charge l'extension PRF. Si le système ne fournit pas de biométrie, le commutateur est indisponible. Si l'appareil ou le navigateur ne prend pas en charge PRF, la biométrie ne peut pas être activée : "Cet appareil ou ce navigateur ne prend pas en charge le déverrouillage biométrique avec l'extension d'authentificateur requise. Utilisez un code PIN ou le mot de passe principal à la place". "Configurer la biométrie" l'active, et "Reconfigurer la biométrie" la remet en place. |
| "Code PIN" | La fenêtre "Définir le code PIN" : 6 chiffres et "Confirmer le PIN". Le code n'est stocké que sur cet appareil. Les boutons sont "Suivant", "Retour" et "Enregistrer". |

La biométrie nécessite un contexte sécurisé, HTTPS ou localhost. Si l'appareil n'en a pas : "Aucune biométrie sur cet appareil (Touch ID, Face ID ou Windows Hello)".

La clé qui ouvre le coffre avec la biométrie est dérivée de l'authenticator à chaque fois et n'est pas enregistrée sur l'appareil.

Après cette mise à jour, la biométrie configurée plus tôt est désactivée. Configurez-la à nouveau.

Le déverrouillage biométrique fonctionne aussi dans le popup de l'extension de navigateur. Si vous annulez la confirmation, le coffre reste verrouillé ; le PIN et le mot de passe principal restent disponibles.

## Clé de récupération requise {#recovery-key-required}

Si la clé de récupération n'a pas été créée, ou n'a jamais été enregistrée, le coffre ne s'ouvre pas pour le travail tant que la clé n'est pas enregistrée. L'écran est "Enregistrez votre clé de récupération". Le texte est "Créez une clé de récupération avant de pouvoir utiliser le coffre." Le bouton est "Créer une clé de récupération".

La clé est alors montrée une fois : "Copier" ou "Télécharger le PDF", puis "Continuer". "Continuer" fonctionne après que vous avez copié ou téléchargé la clé. L'avertissement est "Nous ne pouvons pas récupérer cette clé pour vous. Après avoir continué, elle ne sera plus affichée." Si l'état de la clé n'a pas pu être lu : "Impossible de vérifier l'état de la clé de récupération. Réessayez." et "Réessayer".

## Comment vérifier

1. Verrouillez le coffre par inactivité ou ouvrez l'écran de verrouillage. "Le coffre est verrouillé" vous laisse entrer avec le mot de passe principal.
2. Dans "Sécurité", réglez "Délai d'inactivité de l'appareil" sur "1 minutes" et attendez. Le coffre se verrouille tout seul.
3. Dans "Déverrouiller", définissez un PIN à 6 chiffres. Le prochain écran "Le coffre est verrouillé" s'ouvre sur le PIN. "Utiliser le mot de passe principal" ramène le champ mot de passe.
4. Déverrouillez le coffre dans l'application web. Rechargez la page (F5). "Le coffre est verrouillé" apparaît. Déverrouillez-le avec le PIN si un PIN est activé.
5. Sans enregistrer de clé de récupération, ouvrez le coffre. "Créer une clé de récupération" apparaît. "Continuer" reste indisponible tant que la clé n'est pas copiée ou téléchargée.

## Étapes suivantes

- [Profil](./profile.md)
- [Récupération](./recovery.md)
- [Appareils](./devices.md)

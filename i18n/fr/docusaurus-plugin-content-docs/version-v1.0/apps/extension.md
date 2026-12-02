---
title: Extension de navigateur
sidebar_position: 2
plans: [free, enterprise]
---

# Extension de navigateur

L'extension remplit l'identifiant et le mot de passe sur un site tant que le coffre est déverrouillé. Elle s'appelle "Okkey" et fonctionne dans Chromium (Chrome, Edge, Opera, Yandex) et dans Firefox.

Elle n'est pas encore dans le Chrome Web Store ni dans Firefox Add-ons.

"Changer de serveur" est dans l'extension. La langue se change ici et dans l'application web.

## Connexion

1. Dans la fenêtre de l'extension, saisissez l'adresse de votre Okkey.
2. La connexion ouvre l'application web et renvoie la session à l'extension.
3. Un nouvel appareil attend la confirmation sur un appareil auquel vous faites déjà confiance.
4. "Déverrouiller" demande le mot de passe principal. Si un code PIN est activé pour cet appareil, le PIN à 6 chiffres est demandé d'abord.

"Se déconnecter" et "Changer de serveur" effacent la session de l'extension et ne conservent que la dernière adresse de serveur.

Les écrans de connexion ont un commutateur "Langue". Dans le menu du compte, l'élément est "Langue : …".

## Fenêtre de l'extension

Après le déverrouillage, la recherche, "Verrouiller" et "Créer un élément" sont disponibles. La modification d'un élément ouvre l'application web : "Modifier sur le web".

Le menu a le changement d'espace de travail, les coffres, les dossiers et la déconnexion. Le bouton "Paramètres du dossier" ouvre la fenêtre "Dossiers" : créer, modifier, ordre et imbrication. Voir [Dossiers](../items/folders.md).

"Archiver" et "Supprimer" s'exécutent dans l'extension. Après l'archivage, l'extension affiche "Déplacé vers l'archive". Après la suppression, elle affiche "Supprimé".

## Paramètres de l'appareil

"Paramètres de l'appareil" dans le menu de l'extension. Les paramètres s'appliquent dans ce navigateur. Les sections correspondent à l'application web : "Personnalisation", "Sécurité", "Déverrouiller". Les valeurs correspondent à la [page des appareils](../account/devices.md).

### Personnalisation

| Paramètre | Valeurs |
| --- | --- |
| "Thème" | "Clair", "Sombre", "Système". |
| "Couleur d'accentuation" | Palette d'accentuation. |
| "Teinte d'accentuation" | "Teinter les surfaces neutres avec l'accentuation sélectionnée." |

### Sécurité

| Paramètre | Ce qu'il fait | Valeurs |
| --- | --- | --- |
| "Délai d'inactivité de l'appareil" | Après une pause, le coffre se verrouille. | 60, 300, 900, 1800, 3600 ou 14400 secondes. |
| "Verrouiller le coffre lorsque l'appareil se verrouille" | Le coffre se verrouille lorsque l'appareil entre en veille. | Un interrupteur. |
| "Vider le presse-papiers" | Un mot de passe copié est effacé du presse-papiers. | "Jamais", 10, 30, 60, 120 ou 300 secondes. |

### Déverrouiller

| Paramètre | Ce qu'il fait |
| --- | --- |
| "Déverrouillage biométrique" | Ouvre le coffre avec la biométrie de l'appareil. Nécessite une passkey ou un authentificateur qui prend en charge l'extension PRF. Si l'appareil ou le navigateur ne prend pas en charge PRF, la biométrie ne peut pas être activée : "Cet appareil ou ce navigateur ne prend pas en charge le déverrouillage biométrique avec l'extension d'authentificateur requise. Utilisez un code PIN ou le mot de passe principal à la place". Le code PIN et le mot de passe principal fonctionnent toujours. Bouton "Configurer la biométrie", puis "Reconfigurer la biométrie". |
| "Code PIN" | 6 chiffres. Fenêtre "Définir le code PIN" : saisie, "Confirmer le PIN", "Enregistrer". Le code n'est stocké que sur cet appareil. |

Après cette mise à jour, la biométrie configurée plus tôt est désactivée. Configurez-la à nouveau.

Lorsque le popup verrouillé s'ouvre (et après "Verrouiller"), l'extension demande une fois la biométrie : "En attente de la biométrie…". Si vous annulez la confirmation ou si la biométrie échoue, le coffre reste verrouillé ; "Code PIN" et "Mot de passe principal" sont disponibles. Réessayez avec "Utiliser la biométrie".

## Enregistrer un identifiant

Sur un site, l'extension propose d'enregistrer l'identifiant saisi.

| Fenêtre | Bouton |
| --- | --- |
| "Enregistrer cet identifiant ?" | "Enregistrer". La fenêtre propose de stocker le nom d'utilisateur et le mot de passe pour ce site. |
| "Mettre à jour le compte" | "Mettre à jour", lorsqu'un élément pour le site existe déjà. |

Si le coffre est verrouillé, l'extension demande "Déverrouillez le coffre pour enregistrer cet identifiant". Bouton "Déverrouiller".

## Générateur

Les trois générateurs correspondent à [Outils](../tools/generator.md) : "Mot de passe", "Phrase de passe", "Nom d'utilisateur". Ils fonctionnent dans la fenêtre de l'extension et sur la page du site, sur un champ d'identifiant ou de mot de passe. Sur la page du site, le générateur de nom d'utilisateur est libellé "Générateur de nom d'utilisateur".

## Remplissage automatique

Sur une page, l'extension remplit l'identifiant, le mot de passe et le code à usage unique pour la catégorie "Identifiant / Mot de passe". Le champ "URL du site" a trois modes :

- "Remplir sur tout le site"
- "Remplir uniquement sur cette URL"
- "Pas de remplissage automatique"

Si le coffre est verrouillé, la page a "Déverrouiller". Copier un identifiant ou un mot de passe sur un site qui n'est pas parmi les adresses de l'élément demande une confirmation : "URL inconnue".

## Étapes suivantes

- [Outils](../tools/index.md)
- [Dossiers](../items/folders.md)
- [Appareils](../account/devices.md)
- [Actions sur les éléments](../items/actions.md)

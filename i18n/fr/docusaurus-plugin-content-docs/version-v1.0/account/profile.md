---
title: Profil
sidebar_position: 2
plans: [free, enterprise]
---

import HashRedirect from '@site/src/components/HashRedirect';

# Profil

"Mes paramètres" sur Free et sur Enterprise. Ce sont votre nom, e-mail, langue, région et mot de passe principal. L'adresse de la fenêtre est `?popup=settings`. L'élément "Mot de passe principal" est `?popup=settings|vault`.

<HashRedirect map={{"sign-in-methods": "account/#sign-in-methods", "two-factor-authentication": "account/two-factor", "recovery": "account/recovery", "trusted-devices": "account/recovery#trusted-devices", "trusted-contacts": "account/recovery#trusted-contacts"}} />

## Général {#general}

Le titre de page est "Paramètres généraux". Le bloc "Sécurité du compte" est en haut.

| Paramètre | Comment le changer |
| --- | --- |
| "Prénom", "Nom" | Les champs s'enregistrent tout seuls. Toast : "Enregistré". |
| E-mail | "Changer l'e-mail" ouvre "Changer l'e-mail". |
| "Langue" | Deutsch, English, Español, Français, Nederlands, Português (Brasil), Русский. Le même commutateur "Langue" est dans l'en-tête web. |
| "Région de résidence" | Une liste avec la recherche "Rechercher une région…". |

### Changer l'e-mail

1. Cliquez sur "Changer l'e-mail". La fenêtre montre "E-mail actuel" et le champ "Nouvel e-mail".
2. Cliquez sur "Suivant". Un code à 6 chiffres part vers la nouvelle adresse. Le texte est "Saisissez le code à 6 chiffres envoyé à".
3. Cliquez sur "Confirmer". "Retour à l'e-mail" revient au champ e-mail.

Un mauvais code : "Code non valide. Réessayez." Un code expiré : "Le code a expiré. Revenez en arrière et demandez un nouveau code." Une adresse déjà utilisée : "Cet e-mail est déjà utilisé." La même adresse : "Ceci est l'e-mail actuel de votre compte."

Thème et accent pour ce navigateur se règlent dans la [personnalisation de l'appareil](./devices.md#personalization).

## Mot de passe principal {#master-password}

Le mot de passe principal ouvre le coffre. Le serveur ne le stocke pas. La page montre "Dernier changement du mot de passe principal" et le bouton "Changer le mot de passe principal".

"Changer le mot de passe principal" demande "Mot de passe principal actuel", "Nouveau mot de passe principal" et "Confirmer le nouveau mot de passe principal". Le bouton est "Changer". Le nouveau mot de passe a au moins 12 caractères. Sinon : "Le mot de passe principal doit comporter au moins 12 caractères". Un mauvais mot de passe actuel : "Le mot de passe principal actuel est incorrect". Une non-correspondance : "Les nouveaux mots de passe ne correspondent pas".

"Exiger le mot de passe principal" marque les zones où l'accès doit être confirmé à nouveau. Tant que la zone n'est pas confirmée, l'écran est "Confirmer l'accès".

- Sections : "Capsules", "Surveillance" (quand cet élément est dans le menu), "Outils", "Paramètres du coffre".
- Popups : "Mes paramètres", "Éléments", "Capsules", "Coffres", "Dossiers".
- Actions : "Suppression".

Le délai d'inactivité, le verrouillage au sommeil, le presse-papiers, la biométrie et le PIN se règlent dans [Déverrouillage](./unlock.md). Ils restent sur cet appareil.

## Comment vérifier

1. Ouvrez "Mes paramètres", "Général". Vous voyez "Prénom", "Nom", "Changer l'e-mail", "Langue" et "Région de résidence".
2. Changez le prénom. "Enregistré" apparaît, et le nom est encore là après un rechargement.
3. "Changer le mot de passe principal" avec un nouveau mot de passe de moins de 12 caractères montre le texte de longueur minimale. Un mot de passe de 12 caractères ou plus passe.
4. Dans "Exiger le mot de passe principal", activez "Suppression". Supprimer un élément ouvre "Confirmer l'accès".

## Étapes suivantes

- [Authentification à deux facteurs](./two-factor.md)
- [Récupération](./recovery.md)
- [Déverrouillage](./unlock.md)
- [Première configuration](../getting-started/first-setup.md)

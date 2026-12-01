---
title: Appareils
sidebar_position: 5
plans: [free, enterprise]
---

import HashRedirect from '@site/src/components/HashRedirect';

# Appareils

"Mes appareils" est la liste des appareils de confiance du compte. Elle est synchronisée. "Paramètres de l'appareil" s'appliquent uniquement dans ce navigateur. L'adresse de la liste est `?popup=settings|devices`.

<HashRedirect map={{"security": "account/unlock#security", "unlock": "account/unlock#unlock"}} />

## Mes appareils {#my-devices}

Le texte de section dit que ce sont des appareils qui peuvent ouvrir le coffre. Sur Enterprise ils peuvent aussi rétablir l'accès si le mot de passe principal est perdu. Voir [Récupération](./recovery.md#trusted-devices).

Un "Nouvel appareil" doit être confirmé. Tant qu'il ne l'est pas, il n'ouvre pas le coffre. Se reconnecter depuis le même appareil pendant que l'approbation est encore en attente remplace la demande précédente et n'ajoute pas de ligne en double.

Sur un appareil de confiance avec le coffre déverrouillé, une fenêtre "Nouvel appareil" s'ouvre toute seule. Le texte est : "Quelqu'un s'est connecté à votre compte depuis un appareil non reconnu. Si ce n'était pas vous, appuyez sur « Pas maintenant »." La carte montre le nom de l'appareil, le système, la date, "IP", "Pays" et "Ville". Un pays ou une ville vide dit "Emplacement inconnu". Le bouton est "Faire confiance à l'appareil". Le toast est "Appareil de confiance". "Pas maintenant" rejette la demande. Le toast sur l'appareil de confiance est "Cet appareil a été refusé". Sur le nouvel appareil le titre est "Cet appareil a été refusé", et "Demander à nouveau l'approbation" est disponible.

À côté de "Pas maintenant" se trouve le menu "Options de blocage" : "Bloquer pendant 1 heure", "Bloquer pendant 1 jour", "Bloquer définitivement". Le toast est "Appareil bloqué". La liste "Appareils bloqués" montre l'échéance ou "Bloqué définitivement". Depuis là : "Débloquer" et "Faire confiance". La même demande est dans "Mes appareils" si la fenêtre a été fermée, ou si le coffre sur l'appareil de confiance est encore verrouillé.

Un appareil peut être renommé depuis "Actions de l'appareil" : "Renommer", la fenêtre "Renommer l'appareil", "Enregistrer". "Révoquer" retire la confiance. L'appareil actuel, marqué "Appareil actuel", ne peut pas être révoqué : "Vous ne pouvez pas révoquer l'appareil que vous utilisez actuellement."

### En attente d'approbation

Sur le nouvel appareil le titre est "Confirmer cet appareil". Le texte est : "Pour déverrouiller votre coffre, approuvez cette connexion depuis l'un de vos appareils de confiance listés ci-dessous." Le profil du compte est montré au-dessus. Puis "En attente d'approbation…" et le titre "Approuver depuis". En dessous se trouve la liste des appareils auxquels vous faites déjà confiance : nom et système. Si la liste est vide : "Aucun appareil de confiance n'est encore disponible. Ouvrez Okkey sur un appareil auquel vous faites déjà confiance."

Le bouton est "Approuver avec une passkey". Pendant que la clé est demandée : "En attente de la passkey…". Si cette passkey ne peut pas confirmer l'appareil dans ce navigateur, l'écran vous demande de confirmer depuis un appareil de confiance ou de rétablir l'accès avec la clé de récupération. Si aucune passkey n'est configurée pour un nouvel appareil : "Aucune passkey n'est configurée pour approuver un nouvel appareil. Sur un appareil auquel vous faites déjà confiance, déverrouillez Okkey et autorisez une passkey à approuver des appareils." Annulé : "La confirmation de la passkey a été annulée." Trop de tentatives : "Trop de tentatives. Attendez quelques minutes et réessayez." Une confirmation déjà utilisée : "Cette confirmation de passkey a déjà été utilisée. Réessayez." Tout autre échec : "L'approbation par passkey a échoué. Réessayez, ou utilisez un appareil de confiance ou votre clé de récupération."

À côté se trouve le lien "Rétablir avec la clé de récupération".

Si cette connexion doit être approuvée à nouveau, le texte devient : "Cette connexion doit être approuvée à nouveau. Demandez à quelqu'un sur un appareil de confiance de l'approuver." Si le navigateur n'a plus la clé qu'il utilise pour signer l'appareil, le texte est : "Ce navigateur n'a plus sa clé de signature d'appareil. Rétablissez l'accès avec votre clé de récupération - un autre appareil de confiance est requis pour approuver un changement de clé."

Si la connexion a été rejetée, le titre est "Cet appareil a été refusé". Le texte est : "Un appareil de confiance a rejeté cette connexion. Vous pouvez demander à nouveau l'approbation." Le bouton est "Demander à nouveau l'approbation". Si l'appareil a été bloqué, le titre est "Cet appareil est bloqué". Le texte est : "Un appareil de confiance a bloqué cette connexion. Vous ne pouvez pas redemander l'approbation tant que le blocage n'est pas levé." L'échéance est "Bloqué jusqu'au : {'{date}'}". Un blocage permanent dit "Cet appareil est bloqué définitivement."

Après "Faire confiance à l'appareil", le nouvel appareil passe à "Le coffre est verrouillé".

## Personnalisation {#personalization}

Thème et couleur de ce navigateur. L'adresse est `?popup=settings|devicePersonalization`. La légende du groupe indique que les préférences s'appliquent uniquement au navigateur actuel.

| Paramètre | Valeurs |
| --- | --- |
| "Thème" | "Clair", "Sombre", "Système". |
| "Couleur d'accentuation" | La palette d'accent. |
| "Teinte d'accentuation" | "Teinter les surfaces neutres avec l'accentuation sélectionnée." |

La couleur de tuile de l'espace de travail se règle séparément, dans les [paramètres généraux de l'espace de travail](../workspace/index.md#general).

## Comment vérifier

1. Connectez-vous dans un nouveau navigateur. "Confirmer cet appareil" s'ouvre, avec la liste "Approuver depuis". Sur un appareil de confiance avec le coffre déverrouillé, "Nouvel appareil" s'ouvre tout seul.
2. "Faire confiance à l'appareil" envoie le nouveau navigateur vers "Le coffre est verrouillé". "Pas maintenant" rejette la demande : l'appareil de confiance montre le toast "Cet appareil a été refusé", et le nouvel appareil montre le même titre et "Demander à nouveau l'approbation".
3. "Renommer" change le nom. "Révoquer" retire un appareil de la liste, sauf l'actuel.
4. "Personnalisation" : "Sombre" change le thème uniquement dans ce navigateur.

## Étapes suivantes

- [Déverrouillage](./unlock.md)
- [Récupération](./recovery.md)
- [Profil](./profile.md)

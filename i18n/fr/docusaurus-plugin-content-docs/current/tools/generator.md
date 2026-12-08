---
title: Générateur
sidebar_position: 2
plans: [free, enterprise]
---

# Générateur

Trois onglets : "Mot de passe", "Phrase de passe", "Nom d'utilisateur". Ils fonctionnent de la même façon dans l'application web et dans l'extension. La fenêtre de l'extension est décrite dans l'[extension de navigateur](../apps/extension.md).

Le mot de passe est construit dans le navigateur. Les réglages du générateur sont mémorisés dans ce navigateur et ne sont pas écrits dans le coffre. Le générateur est sur Free et sur Enterprise.

Le bouton d'actualisation est libellé "Régénérer" pour les lecteurs d'écran. Copier utilise l'infobulle "Copier", et "Copier la valeur générée" pour les lecteurs d'écran.

## Mot de passe {#password}

Longueur 4-128, par défaut 16. Le libellé du curseur est "Caractères : N". Jeux par défaut : "A-Z" activé, "a-z" activé, "0-9" activé, "!@#$%^&*" désactivé. Si vous désactivez les quatre jeux, "a-z" reste activé.

À côté de la valeur : "Robustesse :" et "Temps de cassage :". Robustesse : "Faible", "Correct", "Bon", "Fort", "Excellent". Temps de cassage : "Instantanément", "Heures", "Jours", "Mois", "Années", "Décennies", "Siècles", "Jamais". C'est une estimation d'entropie, pas une promesse de durée de guess.

Le même générateur s'ouvre depuis un élément : "Générateur" sur un champ mot de passe, puis "Insérer" ou "Annuler". Sur la carte de l'élément le bouton d'actualisation est libellé "Régénérer".

## Phrase de passe {#passphrase}

Les mots viennent de la grande liste EFF. Le défaut est 3 mots, séparateur `-`, sans majuscules et sans chiffre. Plage de mots : 3-20. Le libellé du curseur est "Mots : N".

"Mettre en majuscules" met en majuscule la première lettre de chaque mot. "Inclure un chiffre" ajoute un chiffre 0-9 à un mot aléatoire. "Séparateur de mots" est un caractère. Si vous en tapez plus, le premier caractère est conservé. Une valeur vide est remplacée par `-`.

## Nom d'utilisateur {#username}

Un mot de la même liste. "Mettre en majuscules". "Inclure un chiffre" ajoute 4 chiffres de 0000 à 9999. Les deux commutateurs sont désactivés par défaut.

## Comment vérifier

1. Ouvrez "Outils", "Générateur". L'onglet "Mot de passe" est actif, la longueur est 16, et les symboles sont désactivés.
2. Désactivez "a-z", "A-Z" et "0-9". "a-z" se réactive, et le mot de passe ne reste pas vide.
3. Sur "Phrase de passe", réglez 3 mots et un séparateur de plus d'un caractère. La valeur garde le premier caractère.
4. Fermez l'onglet et rouvrez le générateur. La longueur et les jeux sont les mêmes, et aucun nouvel élément n'a été écrit dans le coffre.

## Étapes suivantes

- [Éléments](../items/index.md)
- [Importation](./import.md)
- [Paramètres des éléments](../workspace/index.md#items)

---
title: Coffres
sidebar_position: 5
plans: [free, enterprise]
---

# Coffres

Un coffre stocke des éléments sous sa propre clé. Quiconque ouvre le coffre voit les éléments. Un membre ne voit que les coffres que son profil autorise.

Section de barre latérale "Coffres". Le bouton "Créer un coffre" est affiché quand le rôle peut créer des coffres. Il est affiché sur Free et sur Enterprise : les coffres partagés font partie des deux forfaits. Sur Free vous pouvez créer un coffre partagé. Le coffre personnel ne compte pas dans cette limite. Sur Enterprise il n'y a pas de plafond.

Un second coffre partagé sur Free ne s'enregistre pas : la fenêtre montre une erreur, et le coffre n'apparaît pas dans la liste.

## Coffre personnel {#personal-vault-settings}

Chaque espace de travail a un coffre personnel. Il est créé avec l'espace de travail. Tant que vous ne le renommez pas, il s'appelle "Coffre personnel", la description est "Votre coffre personnel dans cet espace de travail", et le texte final est "Disponible uniquement pour vous".

Dans la fenêtre "Modifier le coffre" le sous-titre est "Coffre personnel". Vous changez "Icône", "Nom" et "Description". Le texte en bas est : "Seul vous pouvez voir ce coffre personnel. Les autres membres de l'espace de travail ne peuvent pas l'ouvrir, voir son contenu ni obtenir une clé d'accès." Vous ne pouvez pas lui accorder d'accès ni le supprimer. Un second coffre personnel ne peut pas être créé.

Les dossiers dans un coffre restent personnels : seul le propriétaire du dossier voit le dossier. Voir [Dossiers](../items/folders.md).

## Coffres partagés {#shared-vault-settings}

Dans les paramètres c'est la section "Coffres partagés", sous-titre "Coffres avec accès partagé pour les membres de l'espace de travail", bouton "Créer". La même fenêtre s'ouvre depuis "Créer un coffre" dans la barre latérale. Le titre de la fenêtre est "Créer un coffre", sous-titre "Coffre partagé".

La fenêtre définit "Icône", "Nom", "Description" et le bloc "Accès au coffre". Filtres : "Tous (N)", "Avec accès", "Sans accès", et un nom de profil. Recherche : "Rechercher…".

À la création, le propriétaire, l'administrateur et le créateur obtiennent "Étendu". Tous les autres obtiennent "Sans accès". Vous ne pouvez pas passer votre propre ligne à "Sans accès". Les listes de profils du propriétaire et de l'administrateur sont verrouillées. Un membre qui n'a pas accepté est marqué "Non confirmé".

Un membre peut ouvrir le coffre après que la clé du coffre a été chiffrée pour lui. Ce qu'il voit à l'intérieur est décidé par le profil : catégories, champs, et les actions "Déplacer vers l'archive", "Ajouter aux favoris", "Créer des capsules", "Copier l'enregistrement". Le rôle n'affecte pas le contenu du coffre.

Tant que le coffre est verrouillé, le coffre ne peut pas être enregistré : "Déverrouillez votre coffre pour enregistrer les modifications".

Supprimer un coffre partagé demande "Supprimer le coffre ?". Le texte est : "Le coffre et tous les éléments qu'il contient seront supprimés. Cette action est irréversible." Bouton "Supprimer".

## Paramètres des coffres {#vault-settings}

Le coffre personnel et les coffres partagés sont configurés dans la même section "Coffres". Les champs du coffre personnel sont décrits ci-dessus, sous [Coffre personnel](#personal-vault-settings). Les champs des coffres partagés sont décrits sous [Coffres partagés](#shared-vault-settings).

## Barre latérale

"Tous les éléments" efface le coffre, dossier, catégorie, recherche et filtre sélectionnés. Un coffre dans la barre latérale ne garde que ses propres éléments dans la liste. Dans la liste des éléments, le filtre "Coffres" choisit un coffre. La portée "Partagé" ne garde que les éléments des coffres partagés, et "Personnel" ne garde que les éléments du coffre personnel.

## Comment vérifier

1. Dans "Paramètres", "Coffres" sur Free vous voyez le coffre personnel et la section "Coffres partagés" avec "Créer".
2. Créez un coffre partagé. Il apparaît dans la barre latérale. Une seconde création ne s'enregistre pas.
3. Dans l'accès, le propriétaire a "Étendu", et un nouveau membre a "Sans accès". Passez le membre à "Simple" et ouvrez le coffre en tant que lui : les éléments peuvent être lus, et créer un élément est indisponible.
4. Le coffre personnel n'a ni octroi d'accès ni suppression.

## Étapes suivantes

- [Dossiers](../items/folders.md)
- [Listes d'éléments](../items/lists.md)
- [Membres](./members.md)
- [Forfaits](../plans.md)

---
title: Paramètres de l'espace de travail
sidebar_position: 1
plans: [free, enterprise]
---

import HashRedirect from '@site/src/components/HashRedirect';

# Paramètres de l'espace de travail

L'élément de barre latérale "Paramètres" définit les règles de l'espace de travail : le nom, la conservation de la corbeille, les fichiers, les capsules, qui peut voir les paramètres, et qui peut voir les éléments.

En self-hosted, un propriétaire a un espace de travail. C'est vrai sur Free et sur Enterprise. Le propriétaire crée cet espace de travail lors de la première configuration du serveur. Une nouvelle personne apparaît seulement par invitation et rejoint tout de suite l'espace de travail du propriétaire. Un second espace de travail ne peut pas être créé, et il n'y a pas de sélecteur d'espace de travail. Un membre retiré perd l'accès au serveur. Un coffre personnel dans l'espace de travail n'est pas un espace de travail séparé.

La page s'ouvre sur "Général". Le menu des paramètres a des éléments séparés : "Messagerie", "Éléments", "Capsules", "Rôles", "Profils", "Membres", "Coffres" et "Changer de forfait". "Messagerie" est réservé au self-hosted et se place juste après "Général". "Facturation et factures" n'est pas dans le menu.

Un rôle ouvre les sections de paramètres. Un profil ouvre les éléments, champs et actions dans un coffre.

:::tip
Un rôle et un profil ont des rôles différents. Un rôle couvre les paramètres de l'espace de travail. Un profil couvre les éléments dans un coffre.
:::

<HashRedirect map={{"roles": "workspace/roles", "profiles": "workspace/profiles", "members": "workspace/members", "how-to-invite": "workspace/members#how-to-invite", "member-card": "workspace/members#member-card", "vaults": "workspace/vaults#vault-settings", "personal-vault": "workspace/vaults#personal-vault-settings", "shared-vaults": "workspace/vaults#shared-vault-settings"}} />

## Sections des paramètres {#settings-sections}

| Section | Page |
| --- | --- |
| "Général" | [Général](#general) |
| "Messagerie" | [E-mail](../install/email.md) |
| "Éléments" | [Éléments](#items) |
| "Capsules" | [Capsules](#capsules) |
| "Rôles" | [Rôles](./roles.md) |
| "Profils" | [Profils](./profiles.md) |
| "Membres" | [Membres](./members.md) |
| "Coffres" | [Coffres](./vaults.md) |
| "Changer de forfait" | [Changer de forfait](./plan.md) |

Qui peut voir une section est décidé par le rôle. Rôles intégrés : "Propriétaire", "Administrateur", "Utilisateur". "Utilisateur" n'a pas accès aux paramètres de l'espace de travail.

## Général {#general}

Nom, logo et couleur de tuile de l'espace de travail.

| Paramètre | Comment le changer |
| --- | --- |
| "Nom de l'espace de travail" | Le nom que les membres voient. Il est enregistré quand vous quittez le champ. |
| "Téléverser un logo", "Supprimer le logo" | Le fichier logo est stocké dans le coffre personnel. Sans coffre personnel, le téléversement est indisponible : "Téléversement du logo indisponible : coffre personnel introuvable." Tant qu'il n'y a pas de logo, "ou" et "Changer la couleur" se trouvent à côté du bouton de téléversement. Quand un logo est téléversé, le contrôle de couleur est remplacé par "Supprimer le logo", et un nouveau téléversement reste libellé "Téléverser un logo". |
| "Changer la couleur", "Couleur personnalisée" | Une des dix couleurs prédéfinies, ou votre propre couleur en 3 ou 6 chiffres hexadécimaux. |

La suppression de l'espace de travail n'est pas affichée dans cette section sur Free.

## Éléments {#items}

Conservation de la corbeille et règles des fichiers dans les éléments. En savoir plus dans [Éléments](../items/index.md).

| Paramètre | Ce qu'il fait | Comment le régler |
| --- | --- | --- |
| "Conservation des éléments supprimés" | Après cette période, les éléments supprimés sont retirés du serveur. La valeur par défaut est 30 jours. | Une liste : "1 jour", "3 jours", "7 jours", "14 jours", "30 jours". |
| "Autoriser les fichiers dans les éléments" | Autorise le champ "Fichier" et la catégorie "Fichiers sécurisés". Activé par défaut. | Un commutateur. En self-hosted le réglage est sur Free et sur Enterprise. |
| "Formats de fichiers autorisés au téléversement" | Une liste d'extensions. La valeur par défaut est `jpg`, `png`, `pdf`, `zip`, `rar`. | Affiché tant que le commutateur des fichiers est activé. Une liste vide ne limite pas les extensions. |
| "Taille maximale de fichier" | La limite de taille d'un fichier dans un élément. La valeur par défaut est 2. | Un nombre de 1 à 1024. Le texte du champ est "Taille maximale d'un fichier dans un élément de 1 à 1024 Mo". |

Les mêmes limites s'appliquent aux fichiers d'un ZIP pendant l'[importation](../tools/import.md). Le self-hosted n'a pas de plafond sur la taille totale du coffre.

## Capsules {#capsules}

Qui dans l'espace de travail peut créer des capsules, et quelles limites sont requises. Comment une capsule apparaît au destinataire est dans [Capsules](../capsules.md).

Les capsules elles-mêmes, y compris un fichier, existent sur Free et sur Enterprise. Sur Free cette page a trois paramètres. Les autres commutateurs de politique existent sur Enterprise.

| Paramètre | Ce qu'il fait | Forfait |
| --- | --- | --- |
| "Autoriser les capsules" | Qui crée des capsules : "Personne", "Tout le monde", "Sélectionnés", "Tout le monde sauf". "Sélectionnés" et "Tout le monde sauf" montrent "Sélectionner des membres". La valeur par défaut est "Tout le monde". | Free et Enterprise |
| "Autoriser les types de capsules" | Quels types peuvent être créés : "Texte", "Fichier", "Élément". "Tous" signifie les trois. Une sélection vide bloque la création. | Free et Enterprise |
| "Limiter les affichages" | Un nombre d'affichages. 0 retire la limite. Un nombre au-dessus de zéro active le bloc "Affichages" sur la carte, et il ne peut pas y être désactivé. Sur Free l'action après la limite est fixe : "Désactiver". | Free et Enterprise |
| "Exiger une désactivation basée sur le temps" | Une heure de désactivation est requise. L'option "Jamais" disparaît. | Enterprise |
| "Exiger les paramètres d'accès" | Le bloc "Accès" est toujours activé. | Enterprise |
| "Accès utilisateur" | "N'importe qui" ou "Membres uniquement". | Enterprise |
| "Exiger un mot de passe" | Le mot de passe de la capsule est toujours activé. | Enterprise |
| "Limite de tentatives de mot de passe" | Le nombre de tentatives échouées. 0 retire la limite forcée. | Enterprise |
| "Exiger une approbation" | L'affichage de la capsule attend la décision du propriétaire, et cela ne peut pas être désactivé sur la carte. | Enterprise |

Sur Free, les paramètres avancés sur la capsule elle-même ne peuvent pas être activés. Si une limite d'affichages est déjà définie ici, la carte ne montre qu'un bloc "Affichages" verrouillé.

## Comment vérifier

1. Ouvrez "Paramètres". "Général" est en premier, puis en self-hosted "Messagerie", puis "Éléments" et "Capsules".
2. Dans "Éléments", le commutateur "Autoriser les fichiers dans les éléments" est disponible sur Free. Un champ de formats vide ne coupe pas les extensions, et le nombre de taille de fichier reste entre 1 et 1024.
3. Dans "Capsules" sur Free vous voyez "Autoriser les capsules", "Autoriser les types de capsules" et "Limiter les affichages". Les commutateurs mot de passe, expiration et approbation sont absents.
4. Réglez "Limiter les affichages" au-dessus de zéro et ouvrez "Créer une capsule". Le bloc "Affichages" est activé, et il ne peut pas être désactivé.

## Étapes suivantes

- [Membres](./members.md)
- [Coffres](./vaults.md)
- [Capsules](../capsules.md)
- [Forfaits](../plans.md)

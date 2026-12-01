---
title: Rôles
sidebar_position: 3
plans: [free, enterprise]
---

# Rôles

Un rôle accorde l'accès aux sections des paramètres de l'espace de travail. L'accès aux éléments est défini dans les [profils](./profiles.md).

Le texte de section est : "Les rôles contrôlent l'accès aux sections des paramètres de l'espace de travail et à leurs zones fonctionnelles."

Les rôles intégrés ne peuvent pas être modifiés ni supprimés. Le sous-titre de liste est "Les rôles intégrés ne peuvent pas être modifiés ni supprimés".

| Rôle | Texte de liste | Accès |
| --- | --- | --- |
| "Propriétaire" | "Dispose d'autorisations uniques" | Accès complet aux paramètres. Le propriétaire ne peut pas être invité, recevoir un autre rôle, ou être retiré des membres. |
| "Administrateur" | "Dispose de toutes les autorisations" | Les mêmes sections de paramètres que le propriétaire. |
| "Utilisateur" | "Aucun accès aux paramètres de l'espace de travail" | Les paramètres de l'espace de travail sont fermés. Les éléments restent décidés par le profil du coffre. |

Lignes du tableau des autorisations : "Général", "Messagerie", "Éléments", "Capsules", "Rôles", "Profils", "Membres", "Coffres", "Facturation". "Messagerie" se situe entre "Général" et "Éléments" et ouvre la section [E-mail](../install/email.md). "Propriétaire" et "Administrateur" l'ont activée. "Utilisateur" non. "Facturation et factures" n'est pas dans le menu des paramètres. La ligne "Facturation" appartient à la même matrice. Il n'y a pas d'élément de menu séparé pour cette ligne : la même autorisation "Facturation" contrôle l'accès à "Changer de forfait".

Niveau d'accès : "Tous" s'applique à chaque objet, "Propres" seulement aux objets créés par ce membre, "Aucun" signifie aucune autorisation. La création est activée séparément : ce n'est pas le niveau "Tous" ou "Propres". Si vous désactivez la consultation, les autres actions de cette section se désactivent aussi.

## Rôles personnalisés

"Rôles personnalisés" existent sur Enterprise. "Créer" ouvre "Créer un rôle".

Sur Free, au lieu de l'éditeur, le bloc "Rôles personnalisés" a le sous-titre "Rôles entièrement personnalisables" et cette note :

"Cette fonctionnalité n'est pas disponible avec votre forfait. Changez de forfait pour déverrouiller les Rôles personnalisés."

Le lien "Changer de forfait" ouvre la section "Changer de forfait".

L'éditeur définit "Nom" et "Description". Un nouveau rôle commence sans autorisations. Supprimer un rôle personnalisé déplace ses membres et leurs invitations vers le rôle "Utilisateur". Un rôle intégré ne peut pas être supprimé.

## Comment vérifier

1. Sur Free vous voyez les trois rôles intégrés et la note sur les rôles personnalisés. Il n'y a pas de bouton "Créer".
2. Connectez-vous en tant que membre avec le rôle "Utilisateur". "Paramètres" est fermé pour eux.
3. Sur Enterprise, créez un rôle sans autorisations et assignez-le avec une invitation. Le membre ne peut pas ouvrir les paramètres tant que la consultation n'est pas activée pour la section.
4. Supprimez ce rôle. Les membres qui l'avaient sont maintenant sur le rôle "Utilisateur".

## Étapes suivantes

- [Profils](./profiles.md)
- [Membres](./members.md)
- [Forfaits](../plans.md)

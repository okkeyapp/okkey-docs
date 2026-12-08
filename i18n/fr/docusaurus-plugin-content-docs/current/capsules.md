---
title: Capsules
sidebar_position: 7
plans: [free, enterprise]
---

# Capsules

Une capsule partage du texte, un fichier ou un élément par lien. Le contenu est chiffré sur votre appareil. La page destinataire indique : "Les données sont déchiffrées uniquement sur votre appareil, le serveur ne les voit jamais". Le serveur stocke le texte chiffré et les règles d'accès.

Élément de barre latérale "Capsules". Le texte de la liste dit que les capsules sont des enregistrements chiffrés pour un partage sécurisé par e-mail ou chat.

Une capsule existe sur Free et sur Enterprise. Sur self-hosted, un fichier dans une capsule est aussi sur Free. Les paramètres d'accès avancés (une expiration, une liste de destinataires, un mot de passe, l'approbation du propriétaire et votre propre limite d'affichages) existent sur Enterprise. Une limite d'affichages définie dans les paramètres de l'espace de travail s'applique aussi sur Free.

Les politiques de l'espace de travail se règlent dans [paramètres des capsules](./workspace/index.md#capsules). Si un membre n'est pas autorisé à créer des capsules, la création lui est fermée.

## Liste

Bouton "Créer une capsule". Recherche : "Rechercher par nom…". Liste vide : "Aucune capsule pour le moment".

Colonnes : "Nom", "Type", "Créée", "Mise à jour", "Active", "Affichages", "Protégée par mot de passe". Type : "Texte", "Fichier", "Élément". "Active" et "Protégée par mot de passe" utilisent "Oui" et "Non".

Une ligne peut être sélectionnée. Le menu a "Désactiver", "Activer", "Supprimer" et "Copier le lien". Après la création, le toast est "Capsule créée, lien copié".

La suppression demande "Supprimer la capsule ?". Le texte est : "La capsule sera définitivement supprimée. Son lien cessera de fonctionner." Bouton "Supprimer". La capsule n'entre pas dans la corbeille des éléments.

## Nouvelle capsule

Fenêtre "Nouvelle capsule" ou "Modifier la capsule". Champ "Nom".

Contenu :

- "Texte". Champ "Texte secret", espace réservé "Saisissez le texte que vous souhaitez partager".
- "Fichier". "Téléverser un fichier" et "Retirer le fichier". Sur self-hosted, ce type est disponible sur Free. La taille et les extensions sont les mêmes que dans [paramètres des éléments](./workspace/index.md#items). Si une politique désactive le type, la fiche indique : "Ce type de capsule est désactivé dans les paramètres de l'espace de travail. Vous ne pouvez que supprimer la capsule."
- "Élément". "Rechercher des éléments", espace réservé "Saisir le texte à rechercher". Une requête simple cherche par titre, description affichée dans la liste et URL. Les tags ne correspondent qu'à une requête de la forme `#tag`, et uniquement par correspondance exacte, sans tenir compte de la casse. Les champs ouverts de la partie principale de l'élément sont aussi recherchés. Les champs secrets ne le sont pas. Puis la portée des champs : "Tous", "Tous sauf" ou "Sélectionnés".

"Paramètres avancés" indique combien de blocs sont activés.

Sur Free, ce bloc est absent tant que "Limiter les affichages" dans les paramètres de l'espace de travail vaut 0. Si le nombre est supérieur à zéro, le bloc s'ouvre et ne contient que "Affichages" : le nombre issu de la politique, qui ne peut pas être modifié, "Ensuite :" réglé sur "Désactiver", et le bloc ne peut pas être désactivé. L'infobulle de l'interrupteur est "Non disponible avec votre forfait actuel".

Sur Enterprise, le bloc a cinq paramètres. Si une politique de l'espace de travail a déjà activé un bloc, il ne peut pas être désactivé sur la fiche.

| Bloc | Ce qu'il définit |
| --- | --- |
| "Affichages" | "Limite d'affichages :" et "Ensuite :" : "Désactiver" ou "Supprimer la capsule". |
| "Heure" | "Activer :", "Désactiver à :", "Supprimer à :". Préréglages : "Immédiatement", "Jamais", "Dans 15 minutes", "Dans 1 heure", "Dans 6 heures", "Dans 12 heures", "Dans 24 heures", "Après l'activation", ou votre propre date. Une désactivation antérieure à l'activation ne peut pas être enregistrée : "L'heure de désactivation ne peut pas être antérieure à l'heure d'activation". |
| "Accès" | "Sélectionner des utilisateurs". Un e-mail externe s'ajoute avec "Ajouter …". Une mauvaise adresse : "E-mail non valide". |
| "Mot de passe" | "Définir le mot de passe :" et "Limite de tentatives échouées :". Pendant la modification, un champ vide ("Laisser vide pour ne pas modifier") conserve le mot de passe précédent. |
| "Approbation" | "Exiger l'approbation du propriétaire avant l'affichage". |

"Utiliser ces paramètres par défaut" mémorise les blocs pour les prochaines capsules.

:::tip
Sur Free, une capsule sans politique d'affichages est créée sans "Paramètres avancés". Une expiration, un mot de passe, une liste de destinataires et l'approbation apparaissent sur Enterprise.
:::

## Lien destinataire

La page de la capsule s'ouvre sans connexion au coffre. Titre : "Capsule sécurisée Okkey". Le destinataire voit le mot de passe ("Cette capsule est protégée par un mot de passe", bouton "Déverrouiller"), l'attente d'approbation, la limite d'affichages ou l'expiration. C'est ce que la fiche a activé.

Copiez le lien avec "Copier le lien" et collez le lien entier. Il contient un fragment `#key=`. Si cette partie est coupée, la page indique que le lien n'a pas de clé de déchiffrement.

Si la politique est "Membres uniquement", le destinataire voit "Connectez-vous à Okkey pour voir cette capsule" et le bouton "Se connecter".

Mot de passe incorrect : "Mot de passe incorrect". Tentatives épuisées : "Limite de tentatives dépassée". Limite d'affichages : "La limite d'affichages de cette capsule a été atteinte". Une expiration ou une capsule désactivée : "Cette capsule est indisponible, inactive ou a expiré".

"Approbation" montre au propriétaire la fenêtre "Approuver l'accès à la capsule". La demande affiche "Appareil", "Plateforme", "Pays", "Ville" et "Heure". Le pays et la ville peuvent être "Inconnu". Boutons : "Approuver", "Refuser l'accès". "Ajouter à la liste noire" bloque cet e-mail ou cette IP pour cette capsule. Pendant l'attente, le destinataire voit "En attente de l'approbation du propriétaire…". Un refus : "Le propriétaire a refusé l'accès à cette capsule".

## Comment vérifier

1. Sur Free, créez une capsule "Texte" sans politique d'affichages. Il n'y a pas de bloc "Paramètres avancés". Le toast indique que le lien a été copié. Ouvrez le lien dans un autre navigateur : le texte est visible sans connexion.
2. Dans "Paramètres", "Capsules", réglez "Limiter les affichages" sur 1. Une nouvelle capsule montre "Affichages" activé, le nombre 1, "Ensuite :" sur "Désactiver", et l'interrupteur ne peut pas être désactivé. Une seconde vue du lien indique que la limite a été atteinte.
3. Désactivez le type "Fichier" dans "Autoriser les types de capsules". Dans une nouvelle capsule, ce type n'est pas disponible.
4. Sur Enterprise, activez "Mot de passe" et ouvrez le lien. La page demande "Mot de passe de la capsule" avant d'afficher le texte.

## Étapes suivantes

- [Paramètres des capsules](./workspace/index.md#capsules)
- [Forfaits](./plans.md)
- [Éléments](./items/index.md)

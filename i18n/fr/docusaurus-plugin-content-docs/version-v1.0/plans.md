---
title: Forfaits
sidebar_position: 4
plans: [free, enterprise]
---

# Forfaits

Okkey self-hosted a deux forfaits : Free et Enterprise. Vous installez Okkey vous-même, et cette installation tourne sur Free. Un collaborateur Okkey active Enterprise. Pour obtenir Enterprise, écrivez à l'équipe Okkey depuis [Changer de forfait](./workspace/plan.md).

En self-hosted, un propriétaire a un espace de travail. C'est vrai sur Free et sur Enterprise. Les personnes invitées rejoignent ce même espace de travail. Elles n'obtiennent pas d'espace de travail personnel séparé. Si quelqu'un est retiré, il ne peut plus se connecter à ce serveur.

## Ce qui est inclus

Les chiffres ci-dessous viennent de la matrice des forfaits self-hosted. Le coffre personnel ne compte pas dans la limite des coffres partagés. Le propriétaire ne compte pas dans la limite des membres.

| Capacité | Free | Enterprise |
| --- | --- | --- |
| Capsules, y compris un fichier | oui | oui |
| Fichiers dans les éléments | oui | oui |
| Limite d'affichage des capsules depuis les paramètres de l'espace de travail | oui | oui |
| Paramètres avancés des capsules : expiration, un mot de passe et un nombre de tentatives, membres uniquement, approbation du propriétaire | non | oui |
| Rôles intégrés ("Propriétaire", "Administrateur", "Utilisateur") et profils ("Simple", "Étendu") | oui | oui |
| Rôles et profils personnalisés | non | oui |
| Clé de récupération | oui | oui |
| Appareils de confiance et contacts de confiance | non | oui |
| Coffres partagés | 1 | sans limite |
| Membres supplémentaires | 10 | selon la licence |
| Générateur, importation et exportation | oui | oui |
| Surveillance | oui | oui |
| Plafond de stockage | non | non |

La carte Enterprise dans Changer de forfait liste aussi "Stockage illimité". Le self-hosted n'a déjà pas de plafond de stockage sur Free. Utilisez le tableau ci-dessus pour ce que chaque forfait inclut.

## Quand la licence Enterprise se termine {#when-the-enterprise-license-ends}

Pour activer Enterprise, vous avez besoin d'une licence valide, non expirée. La licence pour votre propre serveur se paie une seule fois. La date de fin des mises à jour Enterprise est indiquée dans l'application web : "Paramètres", "Changer de forfait". Pour les licences déjà émises, cette date est la date de fin de la licence, et vous n'avez pas besoin d'une nouvelle licence.

Une fois activé, Enterprise reste disponible définitivement. Les mises à jour Enterprise arrivent jusqu'à la date de fin de la licence, puis cessent d'arriver. Toutes les fonctions Enterprise sont conservées. La seule limite est le nombre de membres indiqué dans la licence.

Les mises à jour du cœur d'Okkey sont toujours disponibles, quel que soit l'abonnement aux mises à jour Enterprise.

Vous pouvez téléverser à nouveau une licence dans "Changer de forfait", de la même manière que la première fois.

30, 7 et 1 jour avant la fin de l'abonnement, le propriétaire de l'espace de travail voit dans l'application web la bannière "Mises à jour Enterprise" avec la date de fin des mises à jour. Les e-mails de rappel à 30, 7 et 1 jour vont au propriétaire via le même mail vérifié configuré dans l'assistant de configuration et dans Paramètres, Messagerie - le même chemin que les codes à usage unique et les invitations. Le propriétaire renouvelle avec une nouvelle licence - voir [Changer de forfait](./workspace/plan.md) et [Enterprise](./install/enterprise.md).

## Comment vérifier

1. Dans Paramètres, Coffres vous pouvez créer un coffre partagé. Un second n'est pas enregistré.
2. Dans Membres une invitation passe tant que les membres supplémentaires et les invitations en cours restent dans la limite de 10.
3. Rôles et Profils montrent les lignes intégrées. Le bloc des rôles et profils personnalisés indique que la fonction n'est pas disponible sur le forfait actuel.
4. Dans Mes paramètres, Récupération il y a "Clé de récupération". "Appareils de confiance" et "Contacts de confiance" ne peuvent pas être activés sur Free.

## Étapes suivantes

- [Changer de forfait](./workspace/plan.md)
- [Membres](./workspace/members.md)
- [Coffres](./workspace/vaults.md)
- [Capsules](./capsules.md)
- [Surveillance](./monitoring.md)
- [Récupération](./account/recovery.md)
- [Enterprise](./install/enterprise.md)
- [Mise à jour](./admin/upgrade.md)

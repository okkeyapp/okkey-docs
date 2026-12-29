---
title: À propos
sidebar_position: 1
slug: /
plans: [free, enterprise]
---

# À propos

Okkey est un gestionnaire de mots de passe que vous installez vous-même. Les éléments sont chiffrés sur votre appareil. Le serveur stocke le texte chiffré et ne peut pas lire les coffres.

Ces pages concernent Okkey self-hosted. Vous l'installez vous-même et obtenez le forfait Free. Un collaborateur Okkey active Enterprise. Voir [Forfaits](./plans.md).

:::note
Ceci est la ligne de documentation v1.0. Elle couvre actuellement la version [1.0.0-beta.5](https://github.com/okkeyapp/okkey/releases/tag/v1.0.0-beta.5). Les betas et correctifs 1.0.x ultérieurs mettent à jour ces mêmes pages.
:::

Clients : web, application mobile, bureau et une extension de navigateur. Le code open source est dans [okkeyapp/okkey](https://github.com/okkeyapp/okkey).

## Comment le produit est assemblé

- **Utilisateur** - un compte.
- **Appareil** - un appareil de connexion de confiance. Un nouvel appareil doit être confirmé explicitement.
- **Espace de travail** - un groupe de coffres et de membres. En self-hosted, un propriétaire a un espace de travail : les personnes invitées le rejoignent, et il n'y a pas d'espaces de travail personnels séparés.
- **Coffre** - un conteneur d'éléments avec sa propre clé.
- **Élément** - un identifiant, une carte, une note et d'autres catégories.
- **Dossier** - votre propre regroupement d'éléments. Seul le propriétaire du dossier le voit.
- **Capsule** - un partage chiffré de texte, d'un fichier ou d'un élément par lien.

La barre latérale a "Tous les éléments", "Capsules", "Surveillance", "Outils", "Paramètres", ainsi que les sections "Coffres" et "Dossiers".

Free inclut les capsules, y compris un fichier, les fichiers dans les éléments, les rôles et profils intégrés, la clé de récupération, un coffre partagé, 10 membres supplémentaires, ainsi que le générateur, l'importation et l'exportation, et la surveillance. Sur Enterprise, les coffres partagés n'ont pas de limite et le nombre de membres supplémentaires est défini selon la licence. Les appareils et contacts de confiance, les rôles et profils personnalisés, et les paramètres avancés des capsules s'ajoutent. La comparaison est sur [Forfaits](./plans.md).

## Propriétés principales

| Propriété | Ce que cela signifie |
| --- | --- |
| [Prêt pour le Q-Day](./security/qday.md) | Les nouveaux éléments utilisent un chiffrement hybride : un schéma classique et un schéma post-quantique. |
| [Protection](./security/keys.md) | La clé du coffre est assemblée à partir de trois parts. Le serveur ne stocke pas la clé entière et ne voit pas le texte en clair des éléments. |
| [Zero-knowledge](./security/zero-knowledge.md) | Le chiffrement et le déchiffrement s'exécutent sur votre appareil. |
| [Open source, y compris le chiffrement](./security/open-source.md) | Le chiffrement est publié dans le dépôt public Okkey. |

## Badges de forfait

Chaque page indique quels forfaits incluent ce qu'elle décrit. La comparaison est sur [Forfaits](./plans.md).

## Étapes suivantes

- [Forfaits](./plans.md)
- [Installation self-hosted](./install/index.md)
- [Administration](./admin/index.md)
- [Fonctionnalités](./security/index.md)
- [Première configuration](./getting-started/first-setup.md)
- [Compte](./account/index.md)

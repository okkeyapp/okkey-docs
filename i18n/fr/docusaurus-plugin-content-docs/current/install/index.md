---
title: Installation self-hosted
sidebar_position: 1
plans: [free, enterprise]
---

# Installation self-hosted

Le self-hosted place Okkey sur votre machine. Le chiffrement reste sur votre appareil, donc le contenu des coffres ne peut pas être lu depuis le serveur.

Ceci est une beta. Il n'y a pas encore eu d'audit de sécurité indépendant.

Une installation que vous faites vous-même tourne sur Free. Un collaborateur Okkey active Enterprise. Ce que chaque forfait inclut est sur [Forfaits](../plans.md).

Seul Docker Compose est pris en charge. Kubernetes et Helm sont prévus et ne font pas partie de v1.0.0.

## Que choisir

| Option | Quand cela convient |
| --- | --- |
| Free | Vous installez Okkey vous-même. Les capsules, les fichiers dans les éléments, un coffre partagé et 10 membres supplémentaires sont inclus. |
| Enterprise | Vous avez besoin de Surveillance, de rôles et profils personnalisés, de coffres partagés et de membres sans limite, de capsules avancées et de récupération avancée. Contactez l'équipe Okkey. Voir [Enterprise](./enterprise.md). |

Les deux options tournent sur votre machine. La comparaison est sur [Forfaits](../plans.md).

## Par où commencer

1. Vérifiez les [exigences](./requirements.md).
2. Installez Okkey avec les [étapes d'installation](./free.md).
3. Si le site doit s'ouvrir depuis d'autres machines par nom, configurez un [domaine et TLS](./domain-tls.md).
4. Pour le mail et les invitations, configurez l'[e-mail](./email.md).
5. Créez le premier compte dans la [première configuration](../getting-started/first-setup.md).

Les copies de données, les mises à jour et le retour à une copie précédente sont dans [Administration](../admin/index.md).

## Comment vérifier

Après l'installation, l'application web s'ouvre à l'adresse affichée par l'installateur. Sur la même machine, `http://127.0.0.1:4000/health` répond avec `"status": "ok"`. Les commandes sont sur [Étapes d'installation](./free.md).

## Étapes suivantes

- [Exigences](./requirements.md)
- [Étapes d'installation](./free.md)
- [Domaine et TLS](./domain-tls.md)
- [E-mail](./email.md)
- [Enterprise](./enterprise.md)
- [Si l'installation s'arrête](./troubleshooting.md)
- [Administration](../admin/index.md)
- [Forfaits](../plans.md)

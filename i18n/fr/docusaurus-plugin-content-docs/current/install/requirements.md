---
title: Exigences
sidebar_position: 2
plans: [free, enterprise]
---

# Exigences serveur

Seul Docker Compose est pris en charge. Kubernetes et Helm sont prévus et ne font pas partie de v1.0.0. Vous n'avez pas besoin de cloner le dépôt pour une installation normale.

Free et Enterprise partagent ces exigences. Un collaborateur Okkey active Enterprise après l'installation. Voir [Enterprise](./enterprise.md).

## Programmes

| Programme | Pourquoi |
| --- | --- |
| Docker Engine 28.0 ou plus récent | Publie le port API uniquement sur `127.0.0.1`. Sur un Engine plus ancien, d'autres machines du même réseau pouvaient encore atteindre cette adresse. |
| Plugin Docker Compose | `docker compose version` doit réussir. |
| `curl` et `bash` | Télécharger et exécuter le script d'installation. |
| [cosign](https://docs.sigstore.dev/cosign/system_config/installation/) | Vérifie les signatures des images `api`, `web` et `worker`. Sans cosign l'installation s'arrête. |

## Ressources

L'installateur ne fixe ni un nombre de CPU ni une taille de disque. Les exigences pour la première version stable, pour une machine et une petite équipe, indiquent :

- 2 vCPU ;
- 4 Go de RAM ;
- 20 Go SSD pour la base et les fichiers, hors copies.

C'est une base. Plus de personnes et plus de fichiers demandent plus d'espace.

Versions de dépendances testées dans cette livraison : Postgres 16, Redis 7 et stockage de fichiers compatible S3 (Compose utilise MinIO).

## Ce qui démarre

| Partie | Rôle |
| --- | --- |
| Web | L'interface navigateur. Port par défaut `8080` (`WEB_PORT`). |
| API | Accepte les requêtes et met à jour la base au démarrage. Port par défaut `4000` (`API_PORT`), uniquement sur `127.0.0.1`. |
| Tâches d'arrière-plan | Envoie le mail et supprime les éléments et capsules expirés. |
| Postgres | Utilisateurs, appareils et métadonnées. |
| Redis | Sessions et file d'attente du mail. |
| Stockage de fichiers | Pièces jointes chiffrées. |

Une autre machine ne peut pas ouvrir le port API directement. L'accès réseau nécessite un [domaine et TLS](./domain-tls.md).

## Comment vérifier

Sur la machine qui exécutera Okkey :

```bash
docker --version
docker compose version
command -v curl
command -v bash
command -v cosign
```

La ligne Docker doit afficher la version 28 ou supérieure. Chacune des autres commandes doit aussi afficher quelque chose.

## Étapes suivantes

- [Étapes d'installation](./free.md)
- [Domaine et TLS](./domain-tls.md)
- [Si l'installation s'arrête](./troubleshooting.md)

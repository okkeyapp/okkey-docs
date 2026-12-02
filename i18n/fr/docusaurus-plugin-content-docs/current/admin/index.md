---
title: Administration
sidebar_position: 1
plans: [free, enterprise]
---

# Administration

Cette section s'adresse à la personne qui gère le serveur Okkey. Elle est la même sur Free et sur Enterprise. L'administrateur du serveur ne peut pas lire le contenu des coffres : le chiffrement reste sur l'appareil de l'utilisateur.

Les commandes partent du répertoire `~/okkey` et du projet Compose `okkey`. Si vous avez défini `OKKEY_INSTALL_DIR`, faites `cd` vers ce répertoire. Le nom du projet est le nom du répertoire en minuscules. Les noms des volumes sont `<project>_okkey-postgres`, `<project>_okkey-redis` et `<project>_okkey-minio`.

## Quoi se trouve où

| Quoi | Où |
| --- | --- |
| Fichier Compose et `.env` | Le répertoire d'installation, `~/okkey` par défaut. |
| Métadonnées, utilisateurs, appareils | Volume Postgres `okkey_okkey-postgres`. |
| Fichiers chiffrés | Volume MinIO `okkey_okkey-minio`, chemin `/data` dans le conteneur. |
| Sessions et file d'attente mail | Volume Redis `okkey_okkey-redis`. Les éléments du coffre vivent dans Postgres et dans MinIO. |
| Web | Port `8080`, sauf si vous avez changé `WEB_PORT`. |
| API | `127.0.0.1:4000`, sauf si vous avez changé `API_PORT`. |

`.env` contient `POSTGRES_PASSWORD`, `SESSION_SECRET`, `JWT_SECRET`, `EMAIL_DEAD_LETTER_SEAL_KEY` et `MINIO_ROOT_PASSWORD`. Une copie sans ce fichier ne peut pas ramener les anciennes données.

## Suite

1. Faites une [sauvegarde](./backup-restore.md) et restaurez-la une fois en test.
2. Mettez à niveau via [Mise à niveau](./upgrade.md) : flux, fenêtre dans l'app, mode isolé et Docker Compose. Refaites une sauvegarde avant.
3. Le retour aux données précédentes est décrit dans [Retour en arrière](./rollback.md). Changer le tag d'image n'annule pas les migrations de base déjà appliquées.

## Comment vérifier

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps
curl -fsS http://127.0.0.1:4000/health
```

`"status": "ok"` signifie que l'API répond sur cette machine.

## Étapes suivantes

- [Sauvegarde et restauration](./backup-restore.md)
- [Mise à niveau](./upgrade.md)
- [Retour en arrière](./rollback.md)
- [Étapes d'installation](../install/free.md)

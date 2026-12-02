---
title: Retour en arrière
sidebar_position: 4
plans: [free, enterprise]
---

# Retour en arrière

Un retour en arrière remet le serveur aux données et images d'avant une mise à niveau. C'est le même sur Free et sur Enterprise.

Remettre `OKKEY_IMAGE_TAG` sur un tag plus ancien n'annule pas les migrations que la nouvelle API a déjà enregistrées dans `schema_migrations`. Ce chemin de démarrage n'a pas de scripts qui annuleraient ces fichiers SQL. Le chemin du retour est la sauvegarde prise avant la mise à niveau : le dump Postgres, l'archive MinIO, `.env` et `docker-compose.prod.yml` de cette version.

Le contenu des coffres s'ouvre toujours avec le mot de passe principal sur l'appareil. Une copie serveur sans le `.env` précédent ne peut pas ouvrir les secrets scellés.

## Étapes

1. Confirmez que vous avez le dump, l'archive MinIO et `.env` d'avant la mise à niveau. Voir [Sauvegarde et restauration](./backup-restore.md).
2. Arrêtez la pile.

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env down
```

3. Remettez `.env` et `docker-compose.prod.yml` de cette sauvegarde. `.env` doit avoir le précédent `OKKEY_IMAGE_TAG`, le même `POSTGRES_PASSWORD` et le même `SESSION_SECRET`.
4. Tirez les images pour ce tag et vérifiez les signatures de `api`, `web` et `worker`, comme dans [Versions et releases](./upgrade.md#versions-and-releases).
5. Démarrez Postgres et restaurez le dump. Restaurez le volume MinIO depuis l'archive. Restaurez Redis seulement si la sauvegarde l'inclut et que vous avez besoin des anciennes sessions et de la file mail. Les commandes de restauration sont dans [Sauvegarde et restauration](./backup-restore.md).
6. Démarrez la pile sans `OKKEY_RESET_VOLUMES` :

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

`OKKEY_RESET_VOLUMES=1` supprime les volumes. Cela n'a pas sa place dans un retour en arrière.

Si le répertoire n'est pas `~/okkey`, le nom du projet dans `-p` est le nom du répertoire en minuscules. Les noms de volumes commencent par ce même nom.

## Comment vérifier

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps
curl -fsS http://127.0.0.1:4000/health
```

Le corps contient `"status": "ok"`. Ouvrez l'application web à `PUBLIC_APP_URL` et déverrouillez le coffre. Un élément d'avant la mise à niveau est là. Si le mail n'est pas configuré sur ce serveur, le code de confirmation est dans les logs du worker. Exécutez `docker compose logs worker`. Ou connectez-vous avec votre mot de passe principal. Voir [E-mail](../install/email.md).

Si vous avez changé `SESSION_SECRET` avant la mise à niveau, le mot de passe SMTP dans Paramètres, Messagerie peut être illisible. Saisissez-le à nouveau et envoyez l'e-mail de test. Voir [E-mail](../install/email.md).

## Erreurs courantes

| Ce que vous voyez | Que faire |
| --- | --- |
| L'API ne devient pas healthy, et le log dit `password authentication failed` | `.env` n'est pas celui de ce volume Postgres. Utilisez le mot de passe de la sauvegarde qui correspond au volume ou au dump. |
| Le second facteur ou le mot de passe SMTP ne s'ouvre pas | `SESSION_SECRET` est nouveau. Remettez le secret de la même sauvegarde que la base. |
| `DROP DATABASE` ne s'exécute pas | Une connexion tient encore la base. Relancez `pg_terminate_backend` depuis la page de sauvegarde, puis droppez à nouveau. |
| `up` avertit que le volume existe déjà et n'a pas de labels Compose | Le volume a été créé avec `docker volume create`. Supprimez-le et créez-le avec `docker compose … create`, comme sur la page de sauvegarde. |
| L'ancienne image n'a pas correspondu à la signature | Ne la démarrez pas. Vérifiez le tag et le digest avec la commande cosign. |
| Après l'ancien tag, l'API refuse encore de mettre à jour le schéma | La base ne correspond à aucun point de contrôle de migration connu. Restaurez tout le dump. Ne mélangez pas un nouveau volume avec l'ancienne image. |

## Étapes suivantes

- [Sauvegarde et restauration](./backup-restore.md)
- [Mise à niveau](./upgrade.md)
- [Si l'installation s'arrête](../install/troubleshooting.md)

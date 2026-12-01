---
title: Sauvegarde et restauration
sidebar_position: 2
plans: [free, enterprise]
---

# Sauvegarde et restauration

Vous avez besoin d'une copie sur Free et sur Enterprise. Les métadonnées vivent dans Postgres. Les fichiers chiffrés vivent dans MinIO. Redis conserve les sessions et la file d'attente mail. Les éléments du coffre vivent dans Postgres et dans MinIO.

Copiez `.env` à chaque fois. Il contient `POSTGRES_PASSWORD`, `SESSION_SECRET`, `JWT_SECRET`, `EMAIL_DEAD_LETTER_SEAL_KEY` et `MINIO_ROOT_PASSWORD`. Conservez aussi `docker-compose.prod.yml` de la version qui tourne maintenant : une mise à niveau retélécharge ce fichier.

Les commandes ci-dessous partent du répertoire `~/okkey` et du projet `okkey`. Pour un autre répertoire, faites `cd` vers celui-ci et utilisez son nom en minuscules à la place de `okkey` dans le nom du projet et dans les noms de volumes.

`pg_dump` vient de l'image `postgres:16-alpine`, la même image nommée dans `docker-compose.prod.yml`.

## À quelle fréquence

Les exigences de livraison suggèrent une copie Postgres quotidienne, conservée pour une durée de rétention que vous choisissez, plus une copie des fichiers ou une réplication du stockage quand vous en avez. Selon un planning que vous choisissez, restaurez une copie sur une machine de secours et vérifiez que vous pouvez vous connecter. Une copie que vous n'avez jamais restaurée peut être vide.

## Sauvegarder la base

La pile doit être démarrée. Depuis le répertoire d'installation :

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env exec -T postgres \
  sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" --format=custom --no-owner --no-acl' \
  > "$HOME/okkey-postgres.dump"
```

`POSTGRES_USER` et `POSTGRES_DB` valent `okkey` par défaut.

Vous pouvez archiver le volume `okkey_okkey-postgres` avec la même commande `tar` que pour les fichiers ci-dessous. Quand vous restaurez dans un nouveau volume Postgres, utilisez le `pg_dump` logique.

## Sauvegarder les fichiers stockés

MinIO conserve les données d'objets dans le volume `okkey_okkey-minio`, monté sur `/data` dans le conteneur. Arrêtez la pile pour que la copie soit calme, puis archivez le volume avec `postgres:16-alpine` (cette image inclut `tar`) :

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env stop
docker run --rm \
  -v okkey_okkey-minio:/volume:ro \
  -v "$HOME":/backup \
  postgres:16-alpine \
  tar -C /volume -czf /backup/okkey-minio.tgz .
```

Les données Redis sont le volume `okkey_okkey-redis`. Archivez-le de la même façon si vous voulez garder les sessions et le mail en file :

```bash
docker run --rm \
  -v okkey_okkey-redis:/volume:ro \
  -v "$HOME":/backup \
  postgres:16-alpine \
  tar -C /volume -czf /backup/okkey-redis.tgz .
```

Copiez `.env` et le fichier Compose, puis redémarrez la pile :

```bash
cp ~/okkey/.env "$HOME/okkey.env"
cp ~/okkey/docker-compose.prod.yml "$HOME/okkey-docker-compose.prod.yml"
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

## Restaurer un dump de base

Arrêtez l'API et le worker pour que rien n'écrive. Remplacez ensuite la base `okkey` et chargez le dump. Le mot de passe du rôle reste celui déjà dans `.env`.

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env stop api worker
docker compose -p okkey -f docker-compose.prod.yml --env-file .env exec -T postgres \
  psql -U okkey -d postgres -v ON_ERROR_STOP=1 \
  -c "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = 'okkey' AND pid <> pg_backend_pid();" \
  -c "DROP DATABASE IF EXISTS okkey;" \
  -c "CREATE DATABASE okkey OWNER okkey;"
```

Si `DROP DATABASE` échoue parce qu'une connexion est encore ouverte, relancez l'instruction `pg_terminate_backend` puis réessayez le drop et le create. Chargez ensuite le dump :

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env exec -T postgres \
  pg_restore -U okkey -d okkey --no-owner --exit-on-error < "$HOME/okkey-postgres.dump"
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

Utilisez le `.env` de la même sauvegarde. Les secrets d'authenticator sont scellés avec `SESSION_SECRET`. Un nouveau secret ne peut pas ouvrir des secrets scellés avec l'ancien.

Au démarrage, l'API exécute les fichiers de migration qui ne sont pas encore listés dans `schema_migrations`.

## Restaurer des archives de volumes

Arrêtez la pile, supprimez l'ancien volume et laissez Compose en créer un nouveau. Un volume créé avec `docker volume create` n'a pas de labels Compose, et le prochain `up` avertit que le volume existe déjà. `docker compose create` écrit ces labels.

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env down
docker volume rm okkey_okkey-minio
docker compose -p okkey -f docker-compose.prod.yml --env-file .env create minio
docker run --rm \
  -v okkey_okkey-minio:/volume \
  -v "$HOME":/backup \
  postgres:16-alpine \
  tar -C /volume -xzf /backup/okkey-minio.tgz
```

Répétez pour `okkey_okkey-postgres` (`docker compose … create postgres`) et `okkey_okkey-redis` (`docker compose … create redis`) si vous les avez archivés. Restaurer le volume Postgres restaure le mot de passe avec lequel ce volume a été initialisé. Le `POSTGRES_PASSWORD` dans `.env` doit être celui de cette même installation. Ensuite :

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

## Déplacer vers un nouveau serveur

1. Sur l'ancien serveur, prenez le dump, l'archive MinIO et l'archive Redis si besoin. Prenez `.env` et `docker-compose.prod.yml`.
2. Sur le nouveau serveur, installez Docker Engine 28 ou plus récent, le plugin Compose et cosign. Voir [Exigences](../install/requirements.md).
3. Créez un répertoire, par exemple `~/okkey`. Placez-y le `.env` et le `docker-compose.prod.yml` sauvegardés. Sur une machine vide, l'installateur générerait de nouveaux secrets. Vous n'en avez pas besoin pour un déplacement : les secrets sont déjà dans le `.env` sauvegardé.
4. Tirez les images pour le même `OKKEY_IMAGE_TAG` et vérifiez les signatures, comme dans [Mise à niveau](./upgrade.md).
5. Démarrez Postgres et restaurez le dump avec les commandes ci-dessus. Restaurez le volume MinIO depuis l'archive. Restaurez Redis si vous l'avez copié.
6. Démarrez la pile : `docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d`.

Le nom du projet doit correspondre aux noms de volumes dans les commandes. Pour le répertoire `~/okkey`, ce nom est `okkey`.

## Comment vérifier

Sur la même machine, ouvrez `http://127.0.0.1:4000/health`. Le corps contient `"status": "ok"`. Ouvrez l'URL web depuis `.env` (`PUBLIC_APP_URL`, défaut `http://localhost:8080`) et déverrouillez le coffre avec le même mot de passe principal.

Une restauration de test répète ces étapes sur une machine de secours, ou dans un second répertoire avec une copie des fichiers. Se connecter et ouvrir un élément montre que le dump et l'archive de fichiers correspondent à `.env`.

## Étapes suivantes

- [Mise à niveau](./upgrade.md)
- [Retour en arrière](./rollback.md)
- [Étapes d'installation](../install/free.md)
- [E-mail](../install/email.md)

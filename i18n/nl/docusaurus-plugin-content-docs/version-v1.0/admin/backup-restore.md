---
title: Back-up en herstel
sidebar_position: 2
plans: [free, enterprise]
---

# Back-up en herstel

U hebt een kopie nodig op Free en op Enterprise. Metadata staat in Postgres. Versleutelde bestanden staan in MinIO. Redis houdt sessies en de mailwachtrij. Kluisitems staan in Postgres en in MinIO.

Kopieer `.env` elke keer. Daarin staan `POSTGRES_PASSWORD`, `SESSION_SECRET`, `JWT_SECRET`, `EMAIL_DEAD_LETTER_SEAL_KEY` en `MINIO_ROOT_PASSWORD`. Bewaar ook `docker-compose.prod.yml` van de versie die nu draait: een upgrade downloadt dat bestand opnieuw.

De opdrachten hieronder gaan uit van de map `~/okkey` en het project `okkey`. Voor een andere map doet u `cd` daarheen en gebruikt u de mapnaam in kleine letters in plaats van `okkey` in de projectnaam en de volumenamen.

`pg_dump` komt uit het image `postgres:16-alpine`, hetzelfde image dat in `docker-compose.prod.yml` staat.

## Hoe vaak

De leveringseisen suggereren een dagelijkse Postgres-kopie, bewaard voor een retentieperiode die u kiest, plus een kopie van de bestanden of opslagreplicatie als u die hebt. Op een schema dat u kiest herstelt u een kopie op een reservemachine en controleert u dat u kunt inloggen. Een kopie die u nooit hebt hersteld, kan leeg zijn.

## De database back-uppen

De stack moet draaien. Vanuit de installatiemap:

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env exec -T postgres \
  sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" --format=custom --no-owner --no-acl' \
  > "$HOME/okkey-postgres.dump"
```

`POSTGRES_USER` en `POSTGRES_DB` zijn standaard `okkey`.

U kunt het volume `okkey_okkey-postgres` archiveren met dezelfde `tar`-opdracht als de bestanden hieronder. Bij herstel in een nieuw Postgres-volume gebruikt u de logische `pg_dump`.

## Opgeslagen bestanden back-uppen

MinIO bewaart objectgegevens in het volume `okkey_okkey-minio`, gemount op `/data` in de container. Stop de stack zodat de kopie stil is, en archiveer het volume met `postgres:16-alpine` (dat image bevat `tar`):

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env stop
docker run --rm \
  -v okkey_okkey-minio:/volume:ro \
  -v "$HOME":/backup \
  postgres:16-alpine \
  tar -C /volume -czf /backup/okkey-minio.tgz .
```

Redis-gegevens zijn het volume `okkey_okkey-redis`. Archiveer het op dezelfde manier als u sessies en wachtende mail wilt behouden:

```bash
docker run --rm \
  -v okkey_okkey-redis:/volume:ro \
  -v "$HOME":/backup \
  postgres:16-alpine \
  tar -C /volume -czf /backup/okkey-redis.tgz .
```

Kopieer `.env` en het Compose-bestand, en start de stack opnieuw:

```bash
cp ~/okkey/.env "$HOME/okkey.env"
cp ~/okkey/docker-compose.prod.yml "$HOME/okkey-docker-compose.prod.yml"
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

## Een databasedump herstellen

Stop de API en de worker zodat er niets schrijft. Vervang daarna de database `okkey` en laad de dump. Het rolwachtwoord blijft dat al in `.env`.

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env stop api worker
docker compose -p okkey -f docker-compose.prod.yml --env-file .env exec -T postgres \
  psql -U okkey -d postgres -v ON_ERROR_STOP=1 \
  -c "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = 'okkey' AND pid <> pg_backend_pid();" \
  -c "DROP DATABASE IF EXISTS okkey;" \
  -c "CREATE DATABASE okkey OWNER okkey;"
```

Als `DROP DATABASE` mislukt omdat er nog een verbinding open is, voer de instructie `pg_terminate_backend` opnieuw uit en probeer drop en create opnieuw. Laad daarna de dump:

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env exec -T postgres \
  pg_restore -U okkey -d okkey --no-owner --exit-on-error < "$HOME/okkey-postgres.dump"
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

Gebruik de `.env` uit dezelfde back-up. Authenticator-geheimen zijn verzegeld met `SESSION_SECRET`. Een nieuw geheim kan geheimen die met het oude zijn verzegeld niet openen.

Bij het starten voert de API alle migratiebestanden uit die nog niet in `schema_migrations` staan.

## Volume-archieven herstellen

Stop de stack, verwijder het oude volume en laat Compose een nieuw aanmaken. Een volume gemaakt met `docker volume create` heeft geen Compose-labels, en de volgende `up` waarschuwt dat het volume al bestaat. `docker compose create` schrijft die labels.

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

Herhaal voor `okkey_okkey-postgres` (`docker compose … create postgres`) en `okkey_okkey-redis` (`docker compose … create redis`) als u die hebt gearchiveerd. Het herstellen van het Postgres-volume herstelt het wachtwoord waarmee dat volume is geïnitialiseerd. Het `POSTGRES_PASSWORD` in `.env` moet dat van dezelfde installatie zijn. Daarna:

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

## Verhuizen naar een nieuwe server

1. Maak op de oude server de dump, het MinIO-archief en indien nodig het Redis-archief. Neem `.env` en `docker-compose.prod.yml`.
2. Installeer op de nieuwe server Docker Engine 28 of nieuwer, de Compose-plugin en cosign. Zie [Vereisten](../install/requirements.md).
3. Maak een map, bijvoorbeeld `~/okkey`. Zet daar de opgeslagen `.env` en `docker-compose.prod.yml`. Op een lege machine zou de installer nieuwe geheimen genereren. Voor een verhuizing hebt u die niet nodig: de geheimen staan al in de opgeslagen `.env`.
4. Pull de images voor dezelfde `OKKEY_IMAGE_TAG` en controleer de handtekeningen, zoals op [Upgrade](./upgrade.md).
5. Start Postgres en herstel de dump met de opdrachten hierboven. Herstel het MinIO-volume uit het archief. Herstel Redis als u die hebt gekopieerd.
6. Start de stack: `docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d`.

De projectnaam moet overeenkomen met de volumenamen in de opdrachten. Voor de map `~/okkey` is die naam `okkey`.

## Hoe te controleren

Open op dezelfde machine `http://127.0.0.1:4000/health`. De body bevat `"status": "ok"`. Open de web-URL uit `.env` (`PUBLIC_APP_URL`, standaard `http://localhost:8080`) en ontgrendel de kluis met hetzelfde hoofdwachtwoord.

Een testherstel herhaalt deze stappen op een reservemachine, of in een tweede map met een kopie van de bestanden. Inloggen en een item openen toont dat de dump en het bestandsarchief bij `.env` passen.

## Volgende stappen

- [Upgrade](./upgrade.md)
- [Rollback](./rollback.md)
- [Installatiestappen](../install/free.md)
- [E-mail](../install/email.md)

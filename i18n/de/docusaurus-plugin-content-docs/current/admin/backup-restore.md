---
title: Backup und Wiederherstellung
sidebar_position: 2
plans: [free, enterprise]
---

# Backup und Wiederherstellung

Sie brauchen eine Kopie auf Free und auf Enterprise. Metadaten liegen in Postgres. Verschlüsselte Dateien liegen in MinIO. Redis hält Sitzungen und die Mail-Warteschlange. Tresoreinträge liegen in Postgres und in MinIO.

Kopieren Sie `.env` jedes Mal. Darin stehen `POSTGRES_PASSWORD`, `SESSION_SECRET`, `JWT_SECRET`, `EMAIL_DEAD_LETTER_SEAL_KEY` und `MINIO_ROOT_PASSWORD`. Bewahren Sie auch `docker-compose.prod.yml` der gerade laufenden Version auf: ein Upgrade lädt diese Datei erneut herunter.

Die Befehle unten gehen vom Verzeichnis `~/okkey` und vom Projekt `okkey` aus. Für ein anderes Verzeichnis wechseln Sie mit `cd` dorthin und verwenden dessen Namen in Kleinbuchstaben statt `okkey` im Projektnamen und in den Volume-Namen.

`pg_dump` kommt aus dem Image `postgres:16-alpine`, demselben Image, das in `docker-compose.prod.yml` genannt ist.

## Wie oft

Die Lieferanforderungen empfehlen eine tägliche Postgres-Kopie, aufbewahrt für einen von Ihnen gewählten Aufbewahrungszeitraum, plus eine Kopie der Dateien oder Speicherreplikation, wenn Sie sie haben. Nach einem von Ihnen gewählten Zeitplan stellen Sie eine Kopie auf einem Ersatzrechner wieder her und prüfen, dass Sie sich anmelden können. Eine Kopie, die Sie nie wiederhergestellt haben, kann leer sein.

## Datenbank sichern

Der Stack muss laufen. Aus dem Installationsverzeichnis:

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env exec -T postgres \
  sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" --format=custom --no-owner --no-acl' \
  > "$HOME/okkey-postgres.dump"
```

`POSTGRES_USER` und `POSTGRES_DB` sind standardmäßig `okkey`.

Sie können das Volume `okkey_okkey-postgres` mit demselben `tar`-Befehl wie die Dateien unten archivieren. Wenn Sie in ein neues Postgres-Volume wiederherstellen, nutzen Sie den logischen `pg_dump`.

## Gespeicherte Dateien sichern

MinIO hält Objektdaten im Volume `okkey_okkey-minio`, gemountet unter `/data` im Container. Stoppen Sie den Stack, damit die Kopie ruhig ist, und archivieren Sie das Volume mit `postgres:16-alpine` (dieses Image enthält `tar`):

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env stop
docker run --rm \
  -v okkey_okkey-minio:/volume:ro \
  -v "$HOME":/backup \
  postgres:16-alpine \
  tar -C /volume -czf /backup/okkey-minio.tgz .
```

Redis-Daten sind das Volume `okkey_okkey-redis`. Archivieren Sie es auf dieselbe Weise, wenn Sie Sitzungen und wartende Mail behalten wollen:

```bash
docker run --rm \
  -v okkey_okkey-redis:/volume:ro \
  -v "$HOME":/backup \
  postgres:16-alpine \
  tar -C /volume -czf /backup/okkey-redis.tgz .
```

Kopieren Sie `.env` und die Compose-Datei und starten Sie den Stack erneut:

```bash
cp ~/okkey/.env "$HOME/okkey.env"
cp ~/okkey/docker-compose.prod.yml "$HOME/okkey-docker-compose.prod.yml"
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

## Einen Datenbank-Dump wiederherstellen

Stoppen Sie API und Worker, damit nichts schreibt. Ersetzen Sie dann die Datenbank `okkey` und laden Sie den Dump. Das Rollenpasswort bleibt das bereits in `.env` hinterlegte.

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env stop api worker
docker compose -p okkey -f docker-compose.prod.yml --env-file .env exec -T postgres \
  psql -U okkey -d postgres -v ON_ERROR_STOP=1 \
  -c "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = 'okkey' AND pid <> pg_backend_pid();" \
  -c "DROP DATABASE IF EXISTS okkey;" \
  -c "CREATE DATABASE okkey OWNER okkey;"
```

Wenn `DROP DATABASE` fehlschlägt, weil noch eine Verbindung offen ist, führen Sie die Anweisung `pg_terminate_backend` erneut aus und wiederholen Sie Drop und Create. Laden Sie dann den Dump:

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env exec -T postgres \
  pg_restore -U okkey -d okkey --no-owner --exit-on-error < "$HOME/okkey-postgres.dump"
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

Nutzen Sie die `.env` aus demselben Backup. Authenticator-Geheimnisse sind mit `SESSION_SECRET` versiegelt. Ein neues Geheimnis kann mit dem alten versiegelte Geheimnisse nicht öffnen.

Beim Start führt die API alle Migrationsdateien aus, die noch nicht in `schema_migrations` stehen.

## Volume-Archive wiederherstellen

Stoppen Sie den Stack, löschen Sie das alte Volume und lassen Sie Compose ein neues anlegen. Ein mit `docker volume create` erstelltes Volume hat keine Compose-Labels, und das nächste `up` warnt, dass das Volume bereits existiert. `docker compose create` schreibt diese Labels.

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

Wiederholen Sie das für `okkey_okkey-postgres` (`docker compose … create postgres`) und `okkey_okkey-redis` (`docker compose … create redis`), wenn Sie sie archiviert haben. Das Wiederherstellen des Postgres-Volumes stellt das Passwort wieder her, mit dem dieses Volume initialisiert wurde. Das `POSTGRES_PASSWORD` in `.env` muss das aus derselben Installation sein. Dann:

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

## Auf einen neuen Server umziehen

1. Erstellen Sie auf dem alten Server den Dump, das MinIO-Archiv und bei Bedarf das Redis-Archiv. Nehmen Sie `.env` und `docker-compose.prod.yml`.
2. Installieren Sie auf dem neuen Server Docker Engine 28 oder neuer, das Compose-Plugin und cosign. Siehe [Anforderungen](../install/requirements.md).
3. Legen Sie ein Verzeichnis an, zum Beispiel `~/okkey`. Legen Sie die gespeicherte `.env` und `docker-compose.prod.yml` dort ab. Auf einer leeren Maschine würde der Installer neue Geheimnisse erzeugen. Für einen Umzug brauchen Sie ihn nicht: Die Geheimnisse sind bereits in der gespeicherten `.env`.
4. Ziehen Sie die Images für denselben `OKKEY_IMAGE_TAG` und prüfen Sie die Signaturen, wie unter [Upgrade](./upgrade.md).
5. Starten Sie Postgres und stellen Sie den Dump mit den Befehlen oben wieder her. Stellen Sie das MinIO-Volume aus dem Archiv wieder her. Stellen Sie Redis wieder her, wenn Sie es kopiert haben.
6. Starten Sie den Stack: `docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d`.

Der Projektname muss zu den Volume-Namen in den Befehlen passen. Für das Verzeichnis `~/okkey` ist dieser Name `okkey`.

## So prüfen Sie es

Öffnen Sie auf derselben Maschine `http://127.0.0.1:4000/health`. Der Body enthält `"status": "ok"`. Öffnen Sie die Web-URL aus `.env` (`PUBLIC_APP_URL`, Standard `http://localhost:8080`) und entsperren Sie den Tresor mit demselben Master-Passwort.

Eine Testwiederherstellung wiederholt diese Schritte auf einem Ersatzrechner oder in einem zweiten Verzeichnis mit einer Kopie der Dateien. Anmelden und einen Eintrag öffnen zeigt, dass Dump und Dateiarchiv zu `.env` passen.

## Nächste Schritte

- [Upgrade](./upgrade.md)
- [Rollback](./rollback.md)
- [Installationsschritte](../install/free.md)
- [E-Mail](../install/email.md)

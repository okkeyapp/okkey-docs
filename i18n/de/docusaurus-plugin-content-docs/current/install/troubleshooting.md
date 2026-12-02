---
title: Wenn die Installation stoppt
sidebar_position: 7
plans: [free, enterprise]
---

# Wenn die Installation stoppt

Diese Seite gilt für Free und für Enterprise. Die Befehle gehen vom Verzeichnis `~/okkey` und dem Compose-Projekt `okkey` aus. Wenn das Verzeichnis anders ist, verwenden Sie seinen Pfad und seinen Namen in Kleinbuchstaben.

## Keine Adresse für Tarifanfragen

Das Skript stoppt und meldet, dass `OKKEY_SALES_EMAIL` erforderlich ist. Das passiert, wenn Sie die Installation per Pipe starten und weder ein Terminal noch eine Variable rechts von `|` vorhanden ist.

Führen Sie es erneut aus und übergeben Sie die Adresse rechts:

```bash
curl -fsSL https://raw.githubusercontent.com/okkeyapp/okkey/v1.0.0-beta.2/deploy/docker/install.sh \
  | OKKEY_REF=v1.0.0-beta.2 OKKEY_IMAGE_TAG=1.0.0-beta.2 OKKEY_SALES_EMAIL=you@example.com bash
```

Eine Adresse mit Leerzeichen, ohne `@` oder ohne Punkt in der Domain wird abgelehnt. Die Prüfung läuft, bevor Dateien geschrieben werden: eine ungültige Adresse überschreibt eine bereits vorhandene Installation nicht.

Wenn die API nicht startet und das Log `OKKEY_SALES_EMAIL is required` enthält, ist das Feld in `.env` leer. Tragen Sie die Adresse ein und starten Sie den Stack erneut.

## Variablen haben das Skript nicht erreicht

`OKKEY_REF=v1.0.0-beta.2 curl … | bash` übergibt die Variable nicht an `bash`. Setzen Sie sie rechts von `|`, wie im Befehl oben. Sonst kann das Skript Dateien vom falschen Ref herunterladen.

## Kein Docker Compose oder kein cosign

`docker compose plugin is required` - installieren Sie das Compose-Plugin und prüfen Sie `docker compose version`.

`cosign is not installed` - installieren Sie [cosign](https://docs.sigstore.dev/cosign/system_config/installation/) und führen Sie das Skript erneut aus. Die Installation setzt die Signaturprüfung fort.

`cosign verify failed` - die Signatur des gezogenen Images stimmte nicht. Prüfen Sie, dass `OKKEY_IMAGE_TAG` veröffentlicht ist, und ziehen Sie die Images erneut. Die manuelle Prüfung steht unter [Installationsschritte](./free.md).

`docker compose pull failed` - der Tag ist nicht in GHCR (`ghcr.io/okkeyapp/api`, `web`, `worker`). Der Tag auf dieser Seite ist `1.0.0-beta.2`.

## Die API wird nicht healthy

Das Skript wartet, bis der Container `api` healthy ist, und gibt dann das Ende seines Logs aus. Eine häufige Ursache ist ein Datenbankpasswort, das nicht zum Volume passt.

Postgres wendet `POSTGRES_PASSWORD` nur an, wenn das Volume erstmals erstellt wird. Wenn Sie `.env` gelöscht haben und der Installer ein neues Passwort schreiben würde, während das Volume `okkey_okkey-postgres` noch existiert, stoppt das Skript, bevor es dieses Passwort schreibt. Bei einem bereits falschen Passwort kann das API-Log `password authentication failed for user "okkey"` zeigen.

Stellen Sie die vorherige `.env` mit demselben `POSTGRES_PASSWORD` wieder her. Volumes zu löschen entfernt die Daten:

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env down -v
```

Nach `down -v` können Sie die Installation erneut ausführen. Die Datenbank, Sitzungen und Dateien sind weg.

## Die Web-App öffnet sich, aber nicht von einer anderen Maschine

Die API hört nur auf `127.0.0.1`. `http://<server>:4000` von einer anderen Maschine antwortet nicht. Für Zugriff per Name richten Sie eine [Domain und TLS](./domain-tls.md) ein. Veröffentlichen Sie die API nicht auf `0.0.0.0`, wenn `TRUSTED_PROXY_HOPS` größer als null ist.

Wenn der Proxy meldet, dass `/etc/nginx/certs/fullchain.pem` oder `privkey.pem` fehlt, legen Sie beide Dateien in `~/okkey/proxy/certs/` ab.

## Die Registrierung spricht vom Verschlüsselungsprofil

`.env` muss `DEPLOY_ENV=dev`, `CRYPTO_ALLOWED_PROFILE_VERSIONS=2` und `CRYPTO_ROLLOUT_MODE=compat` behalten. Profil `1` wird beim Start abgelehnt. Aktualisieren Sie `docker-compose.prod.yml` vom Tag `v1.0.0-beta.2`, wenn die Datei alt ist und eine andere Umgebung fest verdrahtet, und erstellen Sie `api` und `worker` neu:

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d --force-recreate api worker
```

## Der Setup-Code ist gesperrt

Nach 10 falschen Versuchen ist der einmalige Code auf `/setup` gesperrt. Starten Sie den API-Dienst neu, um ihn zu entsperren. Bei einer normalen Installation funktioniert derselbe Installer-Code nach dem Neustart wieder: Sein Hash bleibt in der Datei `.env` gespeichert. Ein neuer Code erscheint in den API-Logs nur, wenn dieser Hash in `.env` fehlt. Siehe [Erste Einrichtung](../getting-started/first-setup.md).

## Der Anmeldecode ist nicht im Posteingang

Solange E-Mail auf diesem Server nicht konfiguriert ist, steht der Bestätigungscode in den Worker-Logs. Führen Sie `docker compose logs worker` aus. Oder melden Sie sich mit Ihrem Master-Passwort an. Wie Sie SMTP einschalten, steht unter [E-Mail](./email.md).

Wenn E-Mail bereits aktiv ist und die Nachricht trotzdem fehlt, prüfen Sie den Worker. Nachrichten von der API warten in der Queue, solange er gestoppt ist.

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps
```

`worker` muss laufen. Wenn das Verzeichnis nicht `~/okkey` ist, verwenden Sie den Verzeichnisnamen in Kleinbuchstaben statt `okkey`.

## So prüfen Sie, dass es wieder läuft

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps
curl -fsS http://127.0.0.1:4000/health
```

Der Body enthält `"status": "ok"`. Die Web-App öffnet sich unter `PUBLIC_APP_URL` aus `.env`.

## Nächste Schritte

- [Installationsschritte](./free.md)
- [Anforderungen](./requirements.md)
- [Domain und TLS](./domain-tls.md)
- [E-Mail](./email.md)
- [Backup und Wiederherstellung](../admin/backup-restore.md)

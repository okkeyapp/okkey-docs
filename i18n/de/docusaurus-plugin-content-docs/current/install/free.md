---
title: Installationsschritte
sidebar_position: 3
plans: [free, enterprise]
---

# Installationsschritte

Installieren Sie Okkey mit einem Befehl. Sie müssen das Repository nicht klonen.

Nur Docker Compose wird unterstützt. Kubernetes und Helm sind geplant und gehören nicht zu v1.0.0.

Installationsdateien kommen aus dem Release `v1.0.0-beta.2`, und Images verwenden den Tag `1.0.0-beta.2`. Das Skript prüft Image-Signaturen mit cosign. Die Prüfung ist standardmäßig aktiv.

Die Befehle unten bleiben auf `v1.0.0-beta.2` festgelegt. So ist diese Installationsseite heute geschrieben.

Die Installation läuft auf Free. Ein Okkey-Mitarbeiter schaltet Enterprise frei. Siehe [Enterprise](./enterprise.md) und [Tarife](../plans.md).

## Bevor Sie starten

Sie brauchen die Programme aus [Anforderungen](./requirements.md): Docker Engine 28 oder neuer, das Compose-Plugin, `curl`, `bash` und cosign.

`OKKEY_SALES_EMAIL` ist erforderlich. Okkey sendet Tarifänderungsanfragen an diese Adresse. Es gibt keine eingebaute Adresse.

- Wenn das Skript ein Terminal hat, fragt es `OKKEY_SALES_EMAIL:` und wartet, bis die Adresse wie E-Mail aussieht: ein `@`, ein Punkt in der Domain, keine Leerzeichen.
- Wenn Sie das Skript per Pipe starten und kein Terminal vorhanden ist, stoppt die Installation. Übergeben Sie die Adresse rechts von `|`.

Setzen Sie Variablen rechts von `|`. `OKKEY_SALES_EMAIL=… curl … | bash` übergibt die Variable nicht an das Skript.

## Installation

```bash
curl -fsSL https://raw.githubusercontent.com/okkeyapp/okkey/v1.0.0-beta.2/deploy/docker/install.sh \
  | OKKEY_REF=v1.0.0-beta.2 OKKEY_IMAGE_TAG=1.0.0-beta.2 OKKEY_SALES_EMAIL=you@example.com bash
```

Ersetzen Sie `you@example.com` durch Ihre Adresse. Wenn ein Terminal angeschlossen ist und Sie die Variable weglassen, fragt das Skript danach.

Das Installationsverzeichnis ist `~/okkey`. Der Compose-Projektname ist der Verzeichnisname in Kleinbuchstaben. Für `~/okkey` ist dieser Name `okkey`.

Das Skript führt vier Schritte aus:

1. Prüft `OKKEY_SALES_EMAIL`, bevor es Dateien umschreibt.
2. Erstellt das Verzeichnis und lädt `docker-compose.prod.yml` und `.env.example` herunter.
3. Beim ersten Lauf schreibt es Geheimnisse und Passwörter in `.env` und speichert die Anfrageadresse.
4. Zieht die Images, prüft die Signaturen von `api`, `web` und `worker` und startet den Stack.

Nach dem Start gibt das Skript die Webadresse aus. Der Standard ist `http://localhost:8080`. Die API-Prüfung auf derselben Maschine ist `http://127.0.0.1:4000/health`. Der Body enthält `"status": "ok"`. Dieser API-Port ist von einer anderen Maschine nicht offen.

## Was in `.env` steht und was Sie behalten

`~/okkey/.env` wird einmal erstellt. Ein späterer Lauf des Skripts überschreibt sie nicht und ändert `OKKEY_IMAGE_TAG` darin nicht.

Bei einer Erstinstallation schreibt das Skript:

| Variable | Warum Sie sie behalten |
| --- | --- |
| `POSTGRES_PASSWORD` | Das Datenbankpasswort. Postgres wendet es nur an, wenn das Volume erstmals erstellt wird. Ein neues Passwort öffnet die alten Daten nicht. |
| `SESSION_SECRET` | Sitzungen und das Geheimnis des zweiten Faktors. Ein neues Geheimnis kann Werte, die mit dem alten versiegelt wurden, nicht öffnen. |
| `JWT_SECRET` | Wird als weiterer Name für dasselbe Sitzungsgeheimnis akzeptiert. |
| `EMAIL_DEAD_LETTER_SEAL_KEY` | Versiegelt Mail, die einen Code trug und nicht gesendet werden konnte. Fehlt der Schlüssel, wird `SESSION_SECRET` verwendet. |
| `MINIO_ROOT_PASSWORD` | Das Passwort für den Dateispeicher. |
| `OKKEY_SALES_EMAIL` | Wohin eine Tarifanfrage gesendet wird. Ohne sie startet die API nicht. |
| `OKKEY_UPDATE_AGENT_TOKEN` | Das Skript erstellt ihn, wenn das Feld leer ist. |

Die Datei behält auch `OKKEY_IMAGE_TAG=1.0.0-beta.2`, `PUBLIC_APP_URL`, `OKKEY_API_PUBLIC_URL`, Einstellungen zur Geräte-Schlüssel-Anmeldung und die Verschlüsselungsrichtlinie. Lassen Sie diese Richtlinie wie geschrieben. Nur Profil 2 ist erlaubt:

```text
DEPLOY_ENV=dev
CRYPTO_ALLOWED_PROFILE_VERSIONS=2
CRYPTO_ROLLOUT_MODE=compat
```

Neue Registrierungen verwenden KDF v2. Ein anderes Profil kann die Registrierung scheitern lassen.

Kopieren Sie `.env` zusammen mit der Datenkopie an einen sicheren Ort. Wie das geht, steht unter [Backup und Wiederherstellung](../admin/backup-restore.md).

:::warning
Das Datenbankpasswort wird angewendet, wenn die Daten erstmals erstellt werden. Wenn Sie `.env` löschen und den Installer erneut ausführen, während das Postgres-Volume noch existiert, stoppt das Skript und schreibt kein neues Passwort. Stellen Sie die alte `.env` wieder her. Volumes zu löschen (`OKKEY_RESET_VOLUMES=1`) löscht die Datenbank, Sitzungen und Dateien.
:::

Nützliche Installer-Variablen:

| Variable | Bedeutung |
| --- | --- |
| `OKKEY_REF` | Git-Ref der Installationsdateien. Für dieses Release: `v1.0.0-beta.2`. |
| `OKKEY_IMAGE_TAG` | Image-Tag, der in eine frische `.env` geschrieben wird. Für dieses Release: `1.0.0-beta.2`. |
| `OKKEY_SALES_EMAIL` | Posteingang für Tarifanfragen. Erforderlich. |
| `OKKEY_INSTALL_DIR` | Verzeichnis. Standard `~/okkey`. |
| `WEB_PORT` / `API_PORT` | Host-Ports. Standards `8080` und `4000`. Wenn Sie nur diese setzen, schreibt das Skript dieselben Ports in die öffentlichen URLs. |
| `OKKEY_RESET_VOLUMES=1` | Löscht Datenbank-, Sitzungs- und Dateidaten vor dem Start. |

## Images und die cosign-Prüfung

Images: `ghcr.io/okkeyapp/api`, `ghcr.io/okkeyapp/web` und `ghcr.io/okkeyapp/worker`. Sie können sie ohne Anmeldung an der Registry ziehen. Der Tag für dieses Release ist `1.0.0-beta.2`. Installationen verwenden nicht den fließenden Tag `latest`.

Vor dem Start prüft das Skript die cosign-Signatur des gezogenen Digests von `api`, `worker` und `web`. Die Signatur ist keyless, aus GitHub Actions, Issuer `https://token.actions.githubusercontent.com`. Postgres, Redis und MinIO sind von dieser Prüfung nicht erfasst.

Um ein Image nach dem Ziehen zu prüfen:

```bash
digest="$(docker image inspect --format '{{index .RepoDigests 0}}' ghcr.io/okkeyapp/api:1.0.0-beta.2)"
cosign verify \
  --certificate-identity-regexp '^https://github\.com/okkeyapp/okkey/\.github/workflows/publish-images\.yml@refs/(?:heads/dev|tags/v[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?)$' \
  --certificate-oidc-issuer 'https://token.actions.githubusercontent.com' \
  "$digest"
```

Wiederholen Sie das für `ghcr.io/okkeyapp/worker:1.0.0-beta.2` und `ghcr.io/okkeyapp/web:1.0.0-beta.2`.

## Manuelle Installation

1. Laden Sie die Dateien für Release `v1.0.0-beta.2` herunter.

```bash
mkdir -p ~/okkey && cd ~/okkey
curl -fsSL -O "https://raw.githubusercontent.com/okkeyapp/okkey/v1.0.0-beta.2/deploy/docker/docker-compose.prod.yml"
curl -fsSL -O "https://raw.githubusercontent.com/okkeyapp/okkey/v1.0.0-beta.2/deploy/docker/.env.example"
cp .env.example .env
```

2. Ersetzen Sie in `.env` die Passwörter und Geheimnisse. Lassen Sie `OKKEY_IMAGE_TAG=1.0.0-beta.2`. Setzen Sie eine echte `OKKEY_SALES_EMAIL`. Für eine HTTPS-Site setzen Sie `PUBLIC_APP_URL`, `OKKEY_API_PUBLIC_URL`, `CORS_ORIGIN`, `WEBAUTHN_ORIGINS` und `WEBAUTHN_RP_ID`. Lassen Sie das Verschlüsselungsprofil wie im Beispiel: nur `2`.
3. Ziehen Sie die Images und prüfen Sie die Signaturen mit dem Befehl oben. Starten Sie dann die Container.

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env pull
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

Für Zugriff von anderen Maschinen stellen Sie den [Proxy](./domain-tls.md) davor. Die Installation selbst aktiviert kein HTTPS. Der API-Port bleibt auf `127.0.0.1`.

## Assistent beim ersten Start

Nach der Installation öffnet sich ein Einrichtungsassistent. Im Schritt "Server" füllen Sie "Öffentliche App-URL" aus - sie wird für E-Mail, Einladungen und die Lizenz benötigt (dieselbe Adresse wie `PUBLIC_APP_URL`). Es gibt keine offene Registrierung: neue Personen treten nur per Einladung bei.

## Erste Anmeldung ohne E-Mail

Solange die Datenbank keine Benutzer hat, wird das erste Konto ohne Nachricht erstellt. Öffnen Sie die Adresse, die der Installer ausgegeben hat.

1. Auf "Willkommen bei Okkey" geben Sie eine E-Mail ein und wählen "Anmelden".
2. Dieses erste Konto braucht keinen Code. "Bei Okkey registrieren" öffnet sich.
3. Weiter mit [Erste Einrichtung](../getting-started/first-setup.md).

Solange E-Mail auf diesem Server nicht konfiguriert ist, steht der Bestätigungscode in den Worker-Logs. Führen Sie aus:

```bash
docker compose logs worker
```

Oder melden Sie sich mit Ihrem Master-Passwort an. E-Mail wird erst nach einer erfolgreichen Testnachricht in Einstellungen, E-Mail aktiv. Wie das aussieht, steht unter [E-Mail](./email.md).

## So prüfen Sie

Auf derselben Maschine:

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps
curl -fsS http://127.0.0.1:4000/health
```

In `ps` laufen `api`, `web` und `worker`, und `api` ist healthy. Der `/health`-Body enthält `"status": "ok"` und `"service": "okkey-api"`. Ein Browser auf dieser Maschine öffnet `http://localhost:8080`, sofern Sie den Port nicht geändert haben.

## Nächste Schritte

- [Domain und TLS](./domain-tls.md)
- [E-Mail](./email.md)
- [Erste Einrichtung](../getting-started/first-setup.md)
- [Wenn die Installation stoppt](./troubleshooting.md)
- [Backup und Wiederherstellung](../admin/backup-restore.md)
- [Tarife](../plans.md)

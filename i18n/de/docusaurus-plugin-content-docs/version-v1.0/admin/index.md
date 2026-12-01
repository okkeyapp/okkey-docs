---
title: Administration
sidebar_position: 1
plans: [free, enterprise]
---

# Administration

Dieser Abschnitt richtet sich an die Person, die den Okkey-Server betreibt. Er gilt gleichermaßen für Free und Enterprise. Der Serveradministrator kann den Inhalt der Tresore nicht lesen: Die Verschlüsselung bleibt auf dem Gerät des Benutzers.

Die Befehle gehen vom Verzeichnis `~/okkey` und vom Compose-Projekt `okkey` aus. Wenn Sie `OKKEY_INSTALL_DIR` gesetzt haben, wechseln Sie mit `cd` dorthin. Der Projektname ist der Verzeichnisname in Kleinbuchstaben. Die Volume-Namen sind `<project>_okkey-postgres`, `<project>_okkey-redis` und `<project>_okkey-minio`.

## Was liegt wo

| Was | Wo |
| --- | --- |
| Compose-Datei und `.env` | Das Installationsverzeichnis, standardmäßig `~/okkey`. |
| Metadaten, Benutzer, Geräte | Postgres-Volume `okkey_okkey-postgres`. |
| Verschlüsselte Dateien | MinIO-Volume `okkey_okkey-minio`, Pfad `/data` im Container. |
| Sitzungen und die Mail-Warteschlange | Redis-Volume `okkey_okkey-redis`. Tresoreinträge liegen in Postgres und in MinIO. |
| Web | Port `8080`, sofern Sie `WEB_PORT` nicht geändert haben. |
| API | `127.0.0.1:4000`, sofern Sie `API_PORT` nicht geändert haben. |

In `.env` liegen `POSTGRES_PASSWORD`, `SESSION_SECRET`, `JWT_SECRET`, `EMAIL_DEAD_LETTER_SEAL_KEY` und `MINIO_ROOT_PASSWORD`. Eine Kopie ohne diese Datei kann die alten Daten nicht zurückbringen.

## Was als Nächstes zu tun ist

1. Erstellen Sie ein [Backup](./backup-restore.md) und stellen Sie es einmal testweise wieder her.
2. Aktualisieren Sie über [Upgrade](./upgrade.md): Feeds, das Fenster in der App, den isolierten Modus und Docker Compose. Erstellen Sie vorher erneut ein Backup.
3. Die Rückkehr zu den vorherigen Daten steht unter [Rollback](./rollback.md). Das Ändern des Image-Tags macht bereits angewendete Datenbankmigrationen nicht rückgängig.

## So prüfen Sie es

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps
curl -fsS http://127.0.0.1:4000/health
```

`"status": "ok"` bedeutet, dass die API auf diesem Rechner antwortet.

## Nächste Schritte

- [Backup und Wiederherstellung](./backup-restore.md)
- [Upgrade](./upgrade.md)
- [Rollback](./rollback.md)
- [Installationsschritte](../install/free.md)

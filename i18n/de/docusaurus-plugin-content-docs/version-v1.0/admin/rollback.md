---
title: Rollback
sidebar_position: 4
plans: [free, enterprise]
---

# Rollback

Ein Rollback setzt den Server auf die Daten und Images vor einem Upgrade zurück. Das gilt gleichermaßen für Free und Enterprise.

`OKKEY_IMAGE_TAG` auf einen älteren Tag zurückzusetzen, macht Migrationen nicht rückgängig, die die neue API bereits in `schema_migrations` eingetragen hat. Dieser Startpfad hat keine Skripte, die diese SQL-Dateien zurückrollen. Der Weg zurück ist das Backup vor dem Upgrade: der Postgres-Dump, das MinIO-Archiv, `.env` und `docker-compose.prod.yml` aus dieser Version.

Tresorinhalte öffnen sich weiterhin mit dem Master-Passwort auf dem Gerät. Eine Serverkopie ohne die vorherige `.env` kann versiegelte Geheimnisse nicht öffnen.

## Schritte

1. Bestätigen Sie, dass Sie den Dump, das MinIO-Archiv und `.env` von vor dem Upgrade haben. Siehe [Backup und Wiederherstellung](./backup-restore.md).
2. Stoppen Sie den Stack.

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env down
```

3. Stellen Sie `.env` und `docker-compose.prod.yml` aus diesem Backup wieder her. `.env` muss den vorherigen `OKKEY_IMAGE_TAG`, dasselbe `POSTGRES_PASSWORD` und dasselbe `SESSION_SECRET` haben.
4. Ziehen Sie die Images für diesen Tag und prüfen Sie die Signaturen von `api`, `web` und `worker`, wie in [Versionen und Releases](./upgrade.md#versions-and-releases).
5. Starten Sie Postgres und stellen Sie den Dump wieder her. Stellen Sie das MinIO-Volume aus dem Archiv wieder her. Stellen Sie Redis nur wieder her, wenn das Backup es enthält und Sie die alten Sitzungen und die Mail-Warteschlange brauchen. Die Wiederherstellungsbefehle stehen unter [Backup und Wiederherstellung](./backup-restore.md).
6. Starten Sie den Stack ohne `OKKEY_RESET_VOLUMES`:

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

`OKKEY_RESET_VOLUMES=1` löscht die Volumes. Das gehört nicht in ein Rollback.

Wenn das Verzeichnis nicht `~/okkey` ist, ist der Projektname in `-p` der Verzeichnisname in Kleinbuchstaben. Volume-Namen beginnen mit demselben Namen.

## So prüfen Sie es

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps
curl -fsS http://127.0.0.1:4000/health
```

Der Body enthält `"status": "ok"`. Öffnen Sie die Web-App unter `PUBLIC_APP_URL` und entsperren Sie den Tresor. Ein Eintrag von vor dem Upgrade ist da. Wenn auf diesem Server keine E-Mail konfiguriert ist, steht der Bestätigungscode in den Worker-Logs. Führen Sie `docker compose logs worker` aus. Oder melden Sie sich mit Ihrem Master-Passwort an. Siehe [E-Mail](../install/email.md).

Wenn Sie `SESSION_SECRET` vor dem Upgrade geändert haben, kann das SMTP-Passwort unter Einstellungen, E-Mail unlesbar sein. Geben Sie es erneut ein und senden Sie die Test-E-Mail. Siehe [E-Mail](../install/email.md).

## Häufige Fehler

| Was Sie sehen | Was zu tun ist |
| --- | --- |
| Die API wird nicht healthy, und das Log sagt `password authentication failed` | `.env` gehört nicht zu diesem Postgres-Volume. Nutzen Sie das Passwort aus dem Backup, das zum Volume oder zum Dump passt. |
| Der zweite Faktor oder das SMTP-Passwort öffnet nicht | `SESSION_SECRET` ist neu. Stellen Sie das Geheimnis aus demselben Backup wie die Datenbank wieder her. |
| `DROP DATABASE` läuft nicht | Eine Verbindung hält die Datenbank noch. Führen Sie `pg_terminate_backend` erneut von der Backup-Seite aus und droppen Sie die Datenbank erneut. |
| `up` warnt, dass das Volume bereits existiert und keine Compose-Labels hat | Das Volume wurde mit `docker volume create` erstellt. Entfernen Sie es und erstellen Sie es mit `docker compose … create`, wie auf der Backup-Seite. |
| Das alte Image hat die Signatur nicht erfüllt | Starten Sie es nicht. Prüfen Sie Tag und Digest mit dem cosign-Befehl. |
| Nach dem alten Tag weigert sich die API weiterhin, das Schema zu aktualisieren | Die Datenbank passt zu keinem bekannten Migrations-Checkpoint. Stellen Sie den gesamten Dump wieder her. Mischen Sie kein neues Volume mit dem alten Image. |

## Nächste Schritte

- [Backup und Wiederherstellung](./backup-restore.md)
- [Upgrade](./upgrade.md)
- [Wenn die Installation stoppt](../install/troubleshooting.md)

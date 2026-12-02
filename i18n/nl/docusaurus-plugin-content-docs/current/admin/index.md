---
title: Beheer
sidebar_position: 1
plans: [free, enterprise]
---

# Beheer

Dit gedeelte is voor de persoon die de Okkey-server beheert. Het is hetzelfde op Free en op Enterprise. De serverbeheerder kan de inhoud van kluizen niet lezen: versleuteling blijft op het apparaat van de gebruiker.

De opdrachten gaan uit van de map `~/okkey` en het Compose-project `okkey`. Als u `OKKEY_INSTALL_DIR` hebt gezet, ga daarheen met `cd`. De projectnaam is de mapnaam in kleine letters. Volumenamen zijn `<project>_okkey-postgres`, `<project>_okkey-redis` en `<project>_okkey-minio`.

## Wat staat waar

| Wat | Waar |
| --- | --- |
| Compose-bestand en `.env` | De installatiemap, standaard `~/okkey`. |
| Metadata, gebruikers, apparaten | Postgres-volume `okkey_okkey-postgres`. |
| Versleutelde bestanden | MinIO-volume `okkey_okkey-minio`, pad `/data` in de container. |
| Sessies en de mailwachtrij | Redis-volume `okkey_okkey-redis`. Kluisitems staan in Postgres en in MinIO. |
| Web | Poort `8080`, tenzij u `WEB_PORT` hebt gewijzigd. |
| API | `127.0.0.1:4000`, tenzij u `API_PORT` hebt gewijzigd. |

In `.env` staan `POSTGRES_PASSWORD`, `SESSION_SECRET`, `JWT_SECRET`, `EMAIL_DEAD_LETTER_SEAL_KEY` en `MINIO_ROOT_PASSWORD`. Een kopie zonder dit bestand kan de oude gegevens niet terugzetten.

## Wat nu te doen

1. Maak een [back-up](./backup-restore.md) en herstel die eenmaal als test.
2. Werk bij via [Upgrade](./upgrade.md): feeds, het venster in de app, geïsoleerde modus en Docker Compose. Maak eerst opnieuw een back-up.
3. Terug naar de vorige gegevens staat op [Rollback](./rollback.md). Het wijzigen van de imagetag maakt reeds toegepaste databasemigraties niet ongedaan.

## Hoe te controleren

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps
curl -fsS http://127.0.0.1:4000/health
```

`"status": "ok"` betekent dat de API op deze machine antwoordt.

## Volgende stappen

- [Back-up en herstel](./backup-restore.md)
- [Upgrade](./upgrade.md)
- [Rollback](./rollback.md)
- [Installatiestappen](../install/free.md)

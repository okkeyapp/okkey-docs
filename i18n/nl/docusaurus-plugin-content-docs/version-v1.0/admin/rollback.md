---
title: Rollback
sidebar_position: 4
plans: [free, enterprise]
---

# Rollback

Een rollback zet de server terug naar de gegevens en images van vóór een upgrade. Het is hetzelfde op Free en op Enterprise.

`OKKEY_IMAGE_TAG` terugzetten naar een oudere tag maakt migraties die de nieuwe API al in `schema_migrations` heeft vastgelegd niet ongedaan. Dit startpad heeft geen scripts die die SQL-bestanden terugdraaien. De weg terug is de back-up van vóór de upgrade: de Postgres-dump, het MinIO-archief, `.env` en `docker-compose.prod.yml` van die versie.

Kluisinhoud opent nog steeds met het hoofdwachtwoord op het apparaat. Een serverkopie zonder de vorige `.env` kan verzegelde geheimen niet openen.

## Stappen

1. Bevestig dat u de dump, het MinIO-archief en `.env` van vóór de upgrade hebt. Zie [Back-up en herstel](./backup-restore.md).
2. Stop de stack.

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env down
```

3. Zet `.env` en `docker-compose.prod.yml` van die back-up terug. `.env` moet de vorige `OKKEY_IMAGE_TAG`, hetzelfde `POSTGRES_PASSWORD` en hetzelfde `SESSION_SECRET` hebben.
4. Pull de images voor die tag en controleer de handtekeningen van `api`, `web` en `worker`, zoals in [Versies en releases](./upgrade.md#versions-and-releases).
5. Start Postgres en herstel de dump. Herstel het MinIO-volume uit het archief. Herstel Redis alleen als de back-up die bevat en u de oude sessies en mailwachtrij nodig hebt. De herstelopdrachten staan op [Back-up en herstel](./backup-restore.md).
6. Start de stack zonder `OKKEY_RESET_VOLUMES`:

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

`OKKEY_RESET_VOLUMES=1` verwijdert de volumes. Dat hoort niet bij een rollback.

Als de map niet `~/okkey` is, is de projectnaam in `-p` de mapnaam in kleine letters. Volumenamen beginnen met diezelfde naam.

## Hoe te controleren

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps
curl -fsS http://127.0.0.1:4000/health
```

De body bevat `"status": "ok"`. Open de webapp op `PUBLIC_APP_URL` en ontgrendel de kluis. Een item van vóór de upgrade is er. Als mail op deze server niet is geconfigureerd, staat de bevestigingscode in de worker-logs. Voer `docker compose logs worker` uit. Of log in met uw hoofdwachtwoord. Zie [E-mail](../install/email.md).

Als u `SESSION_SECRET` vóór de upgrade hebt gewijzigd, kan het SMTP-wachtwoord in Instellingen, E-mail onleesbaar zijn. Voer het opnieuw in en stuur de test-e-mail. Zie [E-mail](../install/email.md).

## Veelvoorkomende fouten

| Wat u ziet | Wat te doen |
| --- | --- |
| De API wordt niet healthy, en de log zegt `password authentication failed` | `.env` hoort niet bij dit Postgres-volume. Gebruik het wachtwoord uit de back-up die bij het volume of de dump past. |
| De tweede factor of het SMTP-wachtwoord opent niet | `SESSION_SECRET` is nieuw. Zet het geheim uit dezelfde back-up als de database terug. |
| `DROP DATABASE` draait niet | Een verbinding houdt de database nog vast. Voer `pg_terminate_backend` opnieuw uit vanaf de back-uppagina, en drop de database opnieuw. |
| `up` waarschuwt dat het volume al bestaat en geen Compose-labels heeft | Het volume is gemaakt met `docker volume create`. Verwijder het en maak het met `docker compose … create`, zoals op de back-uppagina. |
| Het oude image voldeed niet aan de handtekening | Start het niet. Controleer de tag en de digest met de cosign-opdracht. |
| Na de oude tag weigert de API nog steeds het schema bij te werken | De database past bij geen bekende migratiecheckpoint. Herstel de hele dump. Meng geen nieuw volume met het oude image. |

## Volgende stappen

- [Back-up en herstel](./backup-restore.md)
- [Upgrade](./upgrade.md)
- [Als de installatie stopt](../install/troubleshooting.md)

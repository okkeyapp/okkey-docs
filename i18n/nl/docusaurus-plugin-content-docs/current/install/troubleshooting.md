---
title: Als de installatie stopt
sidebar_position: 7
plans: [free, enterprise]
---

# Als de installatie stopt

Deze pagina geldt voor Free en voor Enterprise. De opdrachten gaan uit van de map `~/okkey` en het Compose-project `okkey`. Als de map anders is, gebruikt u het pad en de naam in kleine letters.

## Geen adres voor abonnementsaanvragen

Het script stopt en meldt dat `OKKEY_SALES_EMAIL` vereist is. Dat gebeurt wanneer u de installatie via een pipe start en er geen terminal en geen variabele rechts van `|` is.

Voer het opnieuw uit en geef het adres rechts door:

```bash
curl -fsSL https://raw.githubusercontent.com/okkeyapp/okkey/v1.0.0-beta.2/deploy/docker/install.sh \
  | OKKEY_REF=v1.0.0-beta.2 OKKEY_IMAGE_TAG=1.0.0-beta.2 OKKEY_SALES_EMAIL=you@example.com bash
```

Een adres met een spatie, zonder `@`, of zonder punt in het domein wordt geweigerd. De controle draait voordat bestanden worden geschreven: een slecht adres herschrijft een al aanwezige installatie niet.

Als de API niet start en het log `OKKEY_SALES_EMAIL is required` bevat, is het veld in `.env` leeg. Vul het adres in en start de stack opnieuw.

## Variabelen bereikten het script niet

`OKKEY_REF=v1.0.0-beta.2 curl … | bash` geeft de variabele niet door aan `bash`. Zet ze rechts van `|`, zoals in de opdracht hierboven. Anders kan het script bestanden van de verkeerde ref downloaden.

## Geen Docker Compose of geen cosign

`docker compose plugin is required` - installeer de Compose-plugin en controleer `docker compose version`.

`cosign is not installed` - installeer [cosign](https://docs.sigstore.dev/cosign/system_config/installation/) en voer het script opnieuw uit. De installatie gaat niet verder zonder de handtekeningcontrole.

`cosign verify failed` - de handtekening van het opgehaalde image kwam niet overeen. Controleer dat `OKKEY_IMAGE_TAG` is gepubliceerd, en haal de images opnieuw op. De handmatige controle staat op [Installatiestappen](./free.md).

`docker compose pull failed` - de tag staat niet in GHCR (`ghcr.io/okkeyapp/api`, `web`, `worker`). De tag op deze pagina is `1.0.0-beta.2`.

## De API wordt niet healthy

Het script wacht tot de container `api` healthy is, en print daarna het einde van zijn log. Een veelvoorkomende oorzaak is een databasewachtwoord dat niet bij het volume past.

Postgres past `POSTGRES_PASSWORD` alleen toe wanneer het volume voor het eerst wordt aangemaakt. Als u `.env` hebt verwijderd en het installatieprogramma een nieuw wachtwoord zou schrijven terwijl het volume `okkey_okkey-postgres` nog bestaat, stopt het script voordat het dat wachtwoord schrijft. Bij een al verkeerd wachtwoord kan het API-log `password authentication failed for user "okkey"` tonen.

Zet de vorige `.env` terug met hetzelfde `POSTGRES_PASSWORD`. Volumes wissen verwijdert de gegevens:

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env down -v
```

Na `down -v` kunt u de installatie opnieuw uitvoeren. De database, sessies en bestanden zijn weg.

## De webapp opent, maar niet vanaf een andere machine

De API luistert alleen op `127.0.0.1`. `http://<server>:4000` vanaf een andere machine antwoordt niet. Voor toegang op naam stelt u een [domein en TLS](./domain-tls.md) in. Publiceer de API niet op `0.0.0.0` wanneer `TRUSTED_PROXY_HOPS` groter is dan nul.

Als de proxy meldt dat `/etc/nginx/certs/fullchain.pem` of `privkey.pem` ontbreekt, plaats beide bestanden in `~/okkey/proxy/certs/`.

## Registratie heeft het over het versleutelingsprofiel

`.env` moet `DEPLOY_ENV=dev`, `CRYPTO_ALLOWED_PROFILE_VERSIONS=2` en `CRYPTO_ROLLOUT_MODE=compat` behouden. Profiel `1` wordt bij het opstarten geweigerd. Vernieuw `docker-compose.prod.yml` vanaf tag `v1.0.0-beta.2` als het bestand oud is en een andere omgeving hardcodeert, en maak `api` en `worker` opnieuw aan:

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d --force-recreate api worker
```

## De setupcode is geblokkeerd

Na 10 foute pogingen is de eenmalige code op `/setup` geblokkeerd. Start de API-service opnieuw om hem te deblokkeren. Bij een normale installatie werkt dezelfde installatiecode na de herstart weer: de hash ervan blijft bewaard in het bestand `.env`. Een nieuwe code verschijnt alleen in de API-logboeken als die hash ontbreekt in `.env`. Zie [Eerste installatie](../getting-started/first-setup.md).

## De inlogcode zit niet in de mailbox

Zolang e-mail op deze server niet is geconfigureerd, staat de bevestigingscode in de worker-logs. Voer `docker compose logs worker` uit. Of log in met uw hoofdwachtwoord. Hoe u SMTP aanzet, staat op [E-mail](./email.md).

Wanneer e-mail al actief is en het bericht nog steeds ontbreekt, controleer de worker. Berichten van de API wachten in de wachtrij zolang die gestopt is.

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps
```

`worker` moet draaien. Als de map niet `~/okkey` is, gebruikt u de mapnaam in kleine letters in plaats van `okkey`.

## Zo controleert u dat alles weer actief is

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps
curl -fsS http://127.0.0.1:4000/health
```

De body bevat `"status": "ok"`. De webapp opent op `PUBLIC_APP_URL` uit `.env`.

## Volgende stappen

- [Installatiestappen](./free.md)
- [Vereisten](./requirements.md)
- [Domein en TLS](./domain-tls.md)
- [E-mail](./email.md)
- [Back-up en herstel](../admin/backup-restore.md)

---
title: Installatiestappen
sidebar_position: 3
plans: [free, enterprise]
---

# Installatiestappen

Installeer Okkey met één opdracht. U hoeft de repository niet te klonen.

Alleen Docker Compose wordt ondersteund. Kubernetes en Helm zijn gepland en horen niet bij v1.0.0.

Installatiebestanden komen uit release `v1.0.0-beta.2`, en images gebruiken de tag `1.0.0-beta.2`. Het script controleert imagehandtekeningen met cosign. De controle staat standaard aan.

De opdrachten hieronder blijven vastgezet op `v1.0.0-beta.2`. Zo is deze installatiepagina vandaag geschreven.

De installatie draait op Free. Een Okkey-medewerker schakelt Enterprise in. Zie [Enterprise](./enterprise.md) en [Abonnementen](../plans.md).

## Voordat u begint

U hebt de programma's uit [Vereisten](./requirements.md) nodig: Docker Engine 28 of nieuwer, de Compose-plugin, `curl`, `bash` en cosign.

`OKKEY_SALES_EMAIL` is vereist. Okkey stuurt verzoeken tot abonnementswijziging naar dat adres. Er is geen ingebouwd adres.

- Als het script een terminal heeft, vraagt het `OKKEY_SALES_EMAIL:` en wacht tot het adres op e-mail lijkt: één `@`, een punt in het domein, geen spaties.
- Als u het script via een pipe start en er is geen terminal, stopt de installatie. Geef het adres rechts van `|` door.

Zet variabelen rechts van `|`. `OKKEY_SALES_EMAIL=… curl … | bash` geeft de variabele niet door aan het script.

## Installeren

```bash
curl -fsSL https://raw.githubusercontent.com/okkeyapp/okkey/v1.0.0-beta.2/deploy/docker/install.sh \
  | OKKEY_REF=v1.0.0-beta.2 OKKEY_IMAGE_TAG=1.0.0-beta.2 OKKEY_SALES_EMAIL=you@example.com bash
```

Vervang `you@example.com` door uw adres. Als er een terminal is gekoppeld en u de variabele weglaat, vraagt het script ernaar.

De installatiemap is `~/okkey`. De Compose-projectnaam is de mapnaam in kleine letters. Voor `~/okkey` is die naam `okkey`.

Het script doet vier stappen:

1. Controleert `OKKEY_SALES_EMAIL` voordat het bestanden herschrijft.
2. Maakt de map aan en downloadt `docker-compose.prod.yml` en `.env.example`.
3. Bij een eerste run schrijft het geheimen en wachtwoorden naar `.env`, en slaat daarna het aanvraagadres op.
4. Haalt de images op, controleert de handtekeningen van `api`, `web` en `worker`, en start de stack.

Na het starten print het script het webadres. De standaard is `http://localhost:8080`. De API-controle op dezelfde machine is `http://127.0.0.1:4000/health`. De body bevat `"status": "ok"`. Die API-poort is vanaf een andere machine niet open.

## Wat er in `.env` staat, en wat u bewaart

`~/okkey/.env` wordt één keer aangemaakt. Een latere run van het script overschrijft die niet en wijzigt `OKKEY_IMAGE_TAG` erin niet.

Bij een eerste installatie schrijft het script:

| Variabele | Waarom u die bewaart |
| --- | --- |
| `POSTGRES_PASSWORD` | Het databasewachtwoord. Postgres past het alleen toe wanneer het volume voor het eerst wordt aangemaakt. Een nieuw wachtwoord opent de oude gegevens niet. |
| `SESSION_SECRET` | Sessies en het geheim van de tweede factor. Een nieuw geheim kan waarden die met het oude zijn verzegeld niet openen. |
| `JWT_SECRET` | Geaccepteerd als andere naam voor hetzelfde sessiegeheim. |
| `EMAIL_DEAD_LETTER_SEAL_KEY` | Verzegelt mail die een code droeg en niet kon worden verzonden. Ontbreekt de sleutel, dan wordt `SESSION_SECRET` gebruikt. |
| `MINIO_ROOT_PASSWORD` | Het wachtwoord voor bestandsopslag. |
| `OKKEY_SALES_EMAIL` | Waarheen een abonnementsaanvraag wordt gestuurd. Zonder die start de API niet. |
| `OKKEY_UPDATE_AGENT_TOKEN` | Het script maakt die aan wanneer het veld leeg is. |

Het bestand bewaart ook `OKKEY_IMAGE_TAG=1.0.0-beta.2`, `PUBLIC_APP_URL`, `OKKEY_API_PUBLIC_URL`, instellingen voor aanmelden met apparaattrefels, en het versleutelingsbeleid. Laat dat beleid staan zoals geschreven. Alleen profiel 2 is toegestaan:

```text
DEPLOY_ENV=dev
CRYPTO_ALLOWED_PROFILE_VERSIONS=2
CRYPTO_ROLLOUT_MODE=compat
```

Nieuwe registraties gebruiken KDF v2. Een ander profiel kan registratie laten mislukken.

Kopieer `.env` samen met de gegevenskopie naar een veilige plek. Hoe dat gaat, staat op [Back-up en herstel](../admin/backup-restore.md).

:::warning
Het databasewachtwoord wordt toegepast wanneer de gegevens voor het eerst worden aangemaakt. Als u `.env` verwijdert en het installatieprogramma opnieuw uitvoert terwijl het Postgres-volume nog bestaat, stopt het script en schrijft het geen nieuw wachtwoord. Zet de oude `.env` terug. Volumes wissen (`OKKEY_RESET_VOLUMES=1`) verwijdert de database, sessies en bestanden.
:::

Nuttige installervariabelen:

| Variabele | Betekenis |
| --- | --- |
| `OKKEY_REF` | Git-ref van de installatiebestanden. Voor deze release: `v1.0.0-beta.2`. |
| `OKKEY_IMAGE_TAG` | Image-tag die in een verse `.env` wordt geschreven. Voor deze release: `1.0.0-beta.2`. |
| `OKKEY_SALES_EMAIL` | Inbox voor abonnementsaanvragen. Vereist. |
| `OKKEY_INSTALL_DIR` | Map. Standaard `~/okkey`. |
| `WEB_PORT` / `API_PORT` | Hostpoorten. Standaard `8080` en `4000`. Als u alleen deze zet, schrijft het script dezelfde poorten naar de openbare URL's. |
| `OKKEY_RESET_VOLUMES=1` | Verwijder database-, sessie- en bestandsgegevens vóór het starten. |

## Images en de cosign-controle

Images: `ghcr.io/okkeyapp/api`, `ghcr.io/okkeyapp/web` en `ghcr.io/okkeyapp/worker`. U kunt ze ophalen zonder u bij de registry aan te melden. De tag voor deze release is `1.0.0-beta.2`. Installaties gebruiken niet de zwevende tag `latest`.

Voor het starten controleert het script de cosign-handtekening van de opgehaalde digest van `api`, `worker` en `web`. De handtekening is keyless, uit GitHub Actions, issuer `https://token.actions.githubusercontent.com`. Postgres, Redis en MinIO vallen buiten die controle.

Om één image te controleren nadat die is opgehaald:

```bash
digest="$(docker image inspect --format '{{index .RepoDigests 0}}' ghcr.io/okkeyapp/api:1.0.0-beta.2)"
cosign verify \
  --certificate-identity-regexp '^https://github\.com/okkeyapp/okkey/\.github/workflows/publish-images\.yml@refs/(?:heads/dev|tags/v[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?)$' \
  --certificate-oidc-issuer 'https://token.actions.githubusercontent.com' \
  "$digest"
```

Herhaal voor `ghcr.io/okkeyapp/worker:1.0.0-beta.2` en `ghcr.io/okkeyapp/web:1.0.0-beta.2`.

## Handmatige installatie

1. Download de bestanden voor release `v1.0.0-beta.2`.

```bash
mkdir -p ~/okkey && cd ~/okkey
curl -fsSL -O "https://raw.githubusercontent.com/okkeyapp/okkey/v1.0.0-beta.2/deploy/docker/docker-compose.prod.yml"
curl -fsSL -O "https://raw.githubusercontent.com/okkeyapp/okkey/v1.0.0-beta.2/deploy/docker/.env.example"
cp .env.example .env
```

2. Vervang in `.env` de wachtwoorden en geheimen. Laat `OKKEY_IMAGE_TAG=1.0.0-beta.2`. Stel een echte `OKKEY_SALES_EMAIL` in. Voor een HTTPS-site stelt u `PUBLIC_APP_URL`, `OKKEY_API_PUBLIC_URL`, `CORS_ORIGIN`, `WEBAUTHN_ORIGINS` en `WEBAUTHN_RP_ID` in. Laat het versleutelingsprofiel zoals in het voorbeeld: alleen `2`.
3. Haal de images op en controleer de handtekeningen met de opdracht hierboven. Start daarna de containers.

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env pull
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

Voor toegang vanaf andere machines zet u de [proxy](./domain-tls.md) ervoor. De installatie zelf schakelt geen HTTPS in. De API-poort blijft op `127.0.0.1`.

## Wizard bij de eerste start

Na de installatie opent een installatiewizard. Op de stap "Server" vult u "Openbare app-URL" in - die is nodig voor e-mail, uitnodigingen en de licentie (hetzelfde adres als `PUBLIC_APP_URL`). Er is geen open registratie: nieuwe mensen treden alleen toe via uitnodiging.

## Eerste aanmelding zonder e-mail

Zolang de database geen gebruikers heeft, wordt het eerste account zonder bericht aangemaakt. Open het adres dat het installatieprogramma heeft geprint.

1. Op "Welkom bij Okkey" voert u een e-mail in en kiest "Inloggen".
2. Dat eerste account heeft geen code nodig. "Registreren bij Okkey" opent.
3. Ga verder met [Eerste installatie](../getting-started/first-setup.md).

Zolang e-mail op deze server niet is geconfigureerd, staat de bevestigingscode in de worker-logs. Voer uit:

```bash
docker compose logs worker
```

Of log in met uw hoofdwachtwoord. E-mail wordt pas actief na een geslaagd testbericht in Instellingen, E-mail. Hoe dat eruitziet, staat op [E-mail](./email.md).

## Zo controleert u

Op dezelfde machine:

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps
curl -fsS http://127.0.0.1:4000/health
```

In `ps` draaien `api`, `web` en `worker`, en `api` is healthy. De `/health`-body bevat `"status": "ok"` en `"service": "okkey-api"`. Een browser op deze machine opent `http://localhost:8080`, tenzij u de poort hebt gewijzigd.

## Volgende stappen

- [Domein en TLS](./domain-tls.md)
- [E-mail](./email.md)
- [Eerste installatie](../getting-started/first-setup.md)
- [Als de installatie stopt](./troubleshooting.md)
- [Back-up en herstel](../admin/backup-restore.md)
- [Abonnementen](../plans.md)

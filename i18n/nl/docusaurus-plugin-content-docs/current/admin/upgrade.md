---
title: Upgrade
sidebar_position: 3
plans: [free, enterprise]
---

# Upgrade

Een upgrade is hetzelfde op Free en op Enterprise. Voor Okkey (core) kunt u het venster Systeemupdate, een offlinepakket of een handmatige imagetag-wijziging in Docker Compose gebruiken. Voor de Enterprise-module - een aparte onlinefeed in hetzelfde venster, een offlinepakket en Compose zoals hieronder beschreven.

Bewaar `~/okkey/.env` en de Docker-volumes. De installer opnieuw uitvoeren wijzigt `OKKEY_IMAGE_TAG` in een bestaande `.env` niet. Bewerk de tag zelf.

De opdrachten hieronder gaan uit van de map `~/okkey` en het project `okkey`. Voor een andere installatiemap doet u `cd` daarheen (opgeslagen in `.env` als `OKKEY_HOST_INSTALL_DIR`) en geeft u de mapnaam in kleine letters door aan `-p` (opgeslagen in `.env` als `OKKEY_COMPOSE_PROJECT`).

## Updatefeeds {#update-feeds}

**Okkey (core).** De feed wordt gepubliceerd in GitHub Releases van de openbare repository [okkeyapp/okkey](https://github.com/okkeyapp/okkey/releases). Een openbare release bevat `feed.json` en het pakket `okkey-<version>.okpkg`. Standaard leest het venster `https://github.com/okkeyapp/okkey/releases/latest/download/feed.json`. Een lege `OKKEY_UPDATE_CORE_FEED_URL` betekent die feed. De vorige naam van dezelfde instelling is `OKKEY_UPDATE_FEED_URL`. Updates van de Okkey-kern hangen niet af van een licentie en blijven beschikbaar nadat het abonnement op Enterprise-updates is geëindigd.

**Enterprise.** Online Enterprise-updates zijn beschikbaar tot de einddatum van de updates die in Abonnement wijzigen staat. Wat er gebeurt nadat het abonnement is geëindigd, staat op [Abonnementen](../plans.md#when-the-enterprise-license-ends). Het venster leest de Enterprise-feed apart van de core-feed. Zet het adres in `OKKEY_UPDATE_ENTERPRISE_FEED_URL`. Leeg betekent: de Enterprise-feed niet controleren. De variabele wordt gebruikt wanneer de Enterprise-module is geïnstalleerd.

Alleen een feed-doorverwijzing naar dezelfde origin (schema, host en poort) is toegestaan, en niet van https naar http. Een doorverwijzing naar een andere origin stopt het verzoek. Een pakket-URL mag naar een andere host wijzen (bijvoorbeeld een CDN): het pakket wordt daar vandaan gedownload.

Wat u als beheerder doet: wijs de feed-URL naar het uiteindelijke adres of houd doorverwijzingen op dezelfde origin via https, of werk bij met [Docker Compose](#steps) of een offlinepakket. Bij referenties- of licentiefouten neemt u contact op met Okkey of uploadt u een nieuw licentiebestand in "Abonnement wijzigen".

In het venster Systeemupdate heet de rij "Okkey". Een rij "Enterprise" verschijnt wanneer de module is geïnstalleerd. Het volledige scherm staat in [Het venster in de app](#the-window-in-the-app).

## Stappen met Docker Compose {#steps}

### Okkey (core)

1. Back-up de database, het MinIO-volume en `.env`. Zie [Back-up en herstel](./backup-restore.md).
2. Zet in `~/okkey/.env` `OKKEY_IMAGE_TAG` op `<tag>`.
3. Vernieuw het Compose-bestand vanaf git-tag `v<tag>` en pull daarna.

```bash
cd ~/okkey
curl -fsSL -o docker-compose.prod.yml \
  "https://get.okkey.io/v<tag>/deploy/docker/docker-compose.prod.yml"
docker compose -p okkey -f docker-compose.prod.yml --env-file .env pull
```

Verifieer `api`, `worker` en `web` met de cosign-opdracht in [Versies en releases](#versions-and-releases). Start daarna:

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

Open op deze machine `http://127.0.0.1:4000/health`.

`OKKEY_RESET_VOLUMES=1` verwijdert Postgres-, Redis- en MinIO-gegevens. Zet die niet tijdens een upgrade.

Voor de release waaraan deze installatiepagina is gepind, is `<tag>` `1.0.0-beta.5` en de git-tag `v1.0.0-beta.5`.

### Enterprise

U kunt Enterprise ook bijwerken met Docker Compose.

De openbare `docker-compose.prod.yml` van okkey houdt dezelfde services `api`, `web`, `worker` en `update-agent`. De Enterprise-module vervangt de images van `api`, `web` en `worker` via `OKKEY_API_IMAGE`, `OKKEY_WEB_IMAGE` en `OKKEY_WORKER_IMAGE`. De service `update-agent` haalt zijn image ook uit `OKKEY_API_IMAGE`. De tag komt uit `OKKEY_ENTERPRISE_IMAGE_TAG`, of uit `OKKEY_IMAGE_TAG` als die leeg is. De namen `enterprise-api`, `enterprise-web` en `enterprise-worker` verschijnen alleen als sleutels in een Enterprise-offlinepakket; er zijn geen aparte Compose-services met die namen. De service `update-agent` werkt met de Okkey-installatiemap op de host (`OKKEY_HOST_INSTALL_DIR` in `.env`, standaard `~/okkey`), waar het Compose-bestand en `.env` staan. Die map is in de agent gemount: bewaar daar `.env` met de vertrouwde verificatiesleutels, plus de cosign-materialen in `cosign-offline` voor een geïsoleerde installatie.

Wanneer de module al is geïnstalleerd:

1. Maak een [back-up](./backup-restore.md).
2. Zet in `.env` de nieuwe `OKKEY_ENTERPRISE_IMAGE_TAG` en, indien nodig, de imagenamen die de Okkey-medewerker heeft achtergelaten die het abonnement heeft ingeschakeld (`OKKEY_API_IMAGE`, `OKKEY_WEB_IMAGE`, `OKKEY_WORKER_IMAGE`).
3. Vernieuw het Compose-bestand vanaf git-tag `v<tag>`, pull de images, controleer de cosign-handtekening en herstart de stack:

```bash
cd ~/okkey
curl -fsSL -o docker-compose.prod.yml \
  "https://get.okkey.io/v<tag>/deploy/docker/docker-compose.prod.yml"
docker compose -p okkey -f docker-compose.prod.yml --env-file .env pull
```

Verifieer de Enterprise-images met cosign via de opdracht in [Versies en releases](#versions-and-releases). Start daarna:

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

Een Enterprise-pakket of -image heeft een voldoende nieuwe Okkey nodig. Werk eerst de core bij wanneer de installatie dat zegt.

## Proxy nginx {#proxy-nginx}

Vanaf 1.0.0-beta.4 gebruikt het proxy-image nginx 1.30.8. Dat lost CVE-2026-123007 en CVE-2026-123633 op (HTTP/2, remote code execution). Het pullen van de core-images (`api`, `web`, `worker`) met `docker compose pull` werkt de proxy niet bij: het proxy-image wordt op uw machine gebouwd.

Als u de Okkey-proxy draait, werk bij naar 1.0.0-beta.5: kopieer de map `proxy` vanaf git-tag `v1.0.0-beta.5` en bouw het image opnieuw. Bewaar de certificaatbestanden in `~/okkey/proxy/certs`.

```bash
rm -rf /tmp/okkey-src
git clone --depth 1 --branch v1.0.0-beta.5 https://github.com/okkeyapp/okkey.git /tmp/okkey-src
cp -a /tmp/okkey-src/deploy/docker/proxy/. ~/okkey/proxy/
```

Daarna, vanuit de installatiemap:

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml -f proxy/docker-compose.proxy.yml \
  --env-file .env up -d --build proxy
```

Als de projectnaam niet `okkey` is, gebruikt u de mapnaam in kleine letters. Als u uw eigen nginx vóór Okkey zet met HTTP/2 ingeschakeld, werk die bij naar nginx 1.30.7+ of 1.31.9+. Officiële nginx-advisories: [nginx.org/en/security_advisories.html](https://nginx.org/en/security_advisories.html).

## Wat de API bij het starten doet

Bij het starten passen de API en de worker de SQL-bestanden in `services/api/migrations` in volgorde toe en registreren elke bestandsnaam in `schema_migrations`. De twee processen nemen dezelfde Postgres-advisory-lock, zodat een gezamenlijke start een bestand niet twee keer toepast.

Een database die door v1.0.0-beta.1 is gemaakt, heeft geen tabel `schema_migrations`. Die release paste de bestanden `0001`-`0034` toe met `psql`. Bij de eerste start met de migrator herkent de API dat schema, registreert `0001`-`0034` als al toegepast, en voert alleen de bestanden na `0034` uit. Ze markeert niet elk bestand als toegepast. Een database die bij geen bekende checkpoint past, wordt geweigerd. Het proces slaat de SQL niet over.

Dit startpad heeft geen scripts die een al geregistreerde migratie ongedaan maken. Maak een [back-up](./backup-restore.md) voordat u upgradet. Terug naar de oude gegevens staat op [Rollback](./rollback.md).

## Het venster in de app {#the-window-in-the-app}

Het venster bestaat alleen op self-hosted, op Free en op Enterprise. Iedereen die is ingelogd kan het openen. Onderaan de zijbalk staat de versie, bijvoorbeeld `v1.0.0-beta.5`. Wanneer de server de commit kent waaruit de core is gebouwd, volgen de eerste 8 tekens van de SHA tussen haakjes: `v1.0.0-beta.5 (2bf668f3)`. De volledige SHA staat alleen in het attribuut `data-commit-sha`. Wanneer de versie een kale commit-SHA is, toont de zijbalk `v0.0.0-dev` gevolgd door de korte SHA tussen haakjes, bijvoorbeeld `v0.0.0-dev (2bf668f3)`. Het adres is `?popup=systemUpdate`.

Zolang de feed een nieuwere versie heeft dan die al in dit venster is geopend, verandert het versiepictogram. Een schermlezer hoort ook "Update beschikbaar". In de ingeklapte zijbalk blijft het pictogram en is de versietekst verborgen. Het openen van het venster wist die status voor de versies die het toont.

De titel is "Systeemupdate". De tekst is: "Bekijk updates uit de online feed, of upload een offlinepakket om het toe te passen na een geslaagde controle." "Sluiten" kan niet worden gebruikt terwijl een update loopt.

Het venster is gesplitst in online-update en upload van offlinepakket. Na een geslaagde lokale controle begint een offlinepakket automatisch toe te passen. In de rij "Okkey" ziet u de huidige versie en, wanneer de installatie de core-commit meldt, de korte core-SHA tussen haakjes: "Huidige versie 1.0.0-beta.5 (6e6ee86a)". Als de Enterprise-module is geïnstalleerd, doet de rij "Enterprise" hetzelfde voor de Enterprise-versie en de korte Enterprise-SHA. De korte SHA is altijd 8 tekens, zoals op de versieknop in de zijbalk. In de rij "Okkey" en op de zijbalkknop wordt de Enterprise-SHA niet getoond.

Voor Okkey dekt het venster in deze release de core-onlinefeed en een core-offlinepakket. Voor Enterprise leest het venster een aparte onlinefeed wanneer `OKKEY_UPDATE_ENTERPRISE_FEED_URL` is gezet; [Compose](#steps) en een offlinepakket blijven beschikbaar.

De update-agent werkt met de Okkey-installatiemap op de host - de map met `docker-compose.prod.yml` en `.env` (standaard `~/okkey`; `.env` bewaart het hostpad in `OKKEY_HOST_INSTALL_DIR` en de projectnaam in `OKKEY_COMPOSE_PROJECT`). Die map is gemount in de service `update-agent`, dus bewaar daar `.env` met de vertrouwde verificatiesleutels, plus de cosign-materialen in `cosign-offline` voor een geïsoleerde installatie. Offlinepakketten (`.okpkg`, `.okbundle`) worden via het venster "Systeemupdate" vanaf elk pad geüpload.

### Online-update

Het blok is "Online-update".

Als netwerkcontroles uit staan (`OKKEY_UPDATE_ISOLATED=true`), staat in het blok "Online-update": "Online-updates zijn uitgeschakeld door de serverbeheerder. Gebruik hieronder een offlinepakket." De rijen "Okkey" en, wanneer de module is geïnstalleerd, "Enterprise" blijven: daarin ziet u de huidige versie en de korte SHA. Knoppen "Bijwerken" en "Negeren" ontbreken in deze modus. Details staan in [Geïsoleerde modus](#isolated-mode).

Anders toont het venster een rij "Okkey". Een rij "Enterprise" is aanwezig wanneer de Enterprise-module is geïnstalleerd: die toont de huidige versie en een korte SHA wanneer de installatie er een meldt.

Voor Okkey zegt een rij "Huidige versie {'{version}'}". Wanneer de API de commit kent, wordt een korte SHA aan de versie toegevoegd. Wanneer de core-feed iets nieuwer heeft, zegt die ook "Nieuwe versie {'{version}'}", een korte releasesamenvatting, en een link "Release-opmerkingen" wanneer de release een `http`- of `https`-adres heeft. Wanneer niets nieuwer is: "Up-to-date". Wanneer de core-feed niet kon worden gelezen: "Okkey kon niet worden gecontroleerd."

Een lege lijst met een geconfigureerde core-feed zegt: "Deze instantie is up-to-date." Zonder feed: "Er is geen feed geconfigureerd. U kunt hieronder nog steeds een offlinepakket uploaden." Een onleesbare feed zegt: "De updatefeed kon niet worden gelezen. Er is niets toegepast."

Hoe de core- en Enterprise-feeds worden gezet, staat in [Updatefeeds](#update-feeds).

Alleen een werkruimteeigenaar kan een core-feed-update toepassen. Iedereen anders ziet: "Alleen een werkruimteeigenaar kan een update toepassen." Zij hebben geen knoppen "Bijwerken".

Wanneer de core-feed iets te installeren heeft, ziet de eigenaar rechts "Negeren" en "Bijwerken". De Okkey-rij heeft een eigen knop "Okkey bijwerken".

"Negeren" verbergt deze versies tot de feed een nieuwere aanbiedt. Voor de eigenaar geldt het verbergen voor de installatie. Voor anderen blijft het in deze browser.

Tijdens het downloaden van het pakket: "Pakket downloaden…". Daarna "Pakketondertekening verifiëren…" en "Update toepassen…". Het resultaat:

- Alleen Okkey: "Update toegepast. Okkey herstart op {'{version}'}."
- Alleen Enterprise: "Update toegepast. Enterprise {'{version}'} geïnstalleerd."
- Beide: "Okkey {'{core}'} en Enterprise {'{enterprise}'} zijn toegepast."
- Gedeeltelijk pakket (Okkey toegepast, Enterprise niet): "Okkey {'{core}'} is toegepast. Enterprise bleef op de vorige versie. Probeer de Enterprise-update opnieuw." Daaronder: "Okkey is toegepast. Enterprise is niet toegepast en is teruggedraaid." De knop is "Enterprise-update opnieuw proberen".
- Een volledige mislukking: "Update mislukt. Deze instantie draait nog op de vorige versie."

Onder een foutmelding dezelfde zin of een specifiekere:

| Wat u ziet | Wat het betekent |
| --- | --- |
| "Het pakket heeft geen handtekening, dus het is niet toegepast." | Het pakket heeft geen handtekening. |
| "De pakketondertekening is ongeldig, dus het is niet toegepast." | De handtekening kwam niet overeen. |
| "Verificatie van de handtekening is onderbroken, dus het pakket is niet toegepast." | De controle is gestopt. |
| "Er is geen vertrouwde openbare sleutel geconfigureerd, dus het pakket is niet toegepast." | Er is geen sleutel die het venster kan gebruiken om het pakket te controleren. Voor Okkey gebruikt een lege `OKKEY_UPDATE_TRUSTED_PUBLIC_KEY` de ingebouwde sleutel. Voor Enterprise is het `OKKEY_UPDATE_ENTERPRISE_TRUSTED_PUBLIC_KEY` in `.env`. |
| "De update-agent is niet beschikbaar. Er is niets toegepast." | De service die het pakket installeert, heeft niet geantwoord. |
| "De enterprise-pakketondertekening is gecontroleerd, maar deze installatie kan de enterprise-module niet toepassen. Okkey is niet gewijzigd." | Er is nergens om het Enterprise-pakket op deze instantie te installeren. |
| "Werk eerst de core bij. Dit enterprise-pakket vereist een nieuwere core, dus er is niets gewijzigd." | Het Enterprise-pakket is nieuwer dan de geïnstalleerde Okkey. |
| "Okkey is toegepast. Enterprise is niet toegepast en is teruggedraaid." | Het gecombineerde archief heeft Okkey geïnstalleerd, en Enterprise is teruggedraaid. |
| "De updatefeed heeft doorgestuurd naar een andere host, dus het verzoek is gestopt. Er is niets toegepast." | De feed ging naar een andere origin, of van https naar http. Wijs de feed-URL naar het uiteindelijke adres, houd doorverwijzingen op dezelfde origin via https, of werk bij met Compose of een offlinepakket. |
| "De updatefeed heeft te vaak doorgestuurd. Er is niets toegepast." | De feed-doorverwijzingsketen was te lang. Vereenvoudig de feed-URL of werk bij met Compose of een offlinepakket. |
| "De updatefeed heeft de referenties van deze installatie geweigerd. Er is niets toegepast." | De feed heeft deze installatie geweigerd. Neem contact op met Okkey of upload een nieuw licentiebestand in "Abonnement wijzigen". |
| "De pakketdownload heeft doorgestuurd naar een andere host, dus het verzoek is gestopt. Er is niets toegepast." | De pakketdownload ging naar een andere host en is gestopt. Een pakket-URL in de feed mag al naar een andere host (CDN) wijzen; een verdere doorverwijzing tijdens de download is niet toegestaan. Wijs de pakket-URL naar de uiteindelijke host of werk bij met Compose of een offlinepakket. |
| "De pakketdownload heeft te vaak doorgestuurd. Er is niets toegepast." | De doorverwijzingsketen bij de pakketdownload was te lang. Vereenvoudig de pakket-URL of werk bij met Compose of een offlinepakket. |
| "Het pakket kon niet vanaf de host worden gedownload. Er is niets toegepast." | Het pakket kon niet vanaf de host worden gedownload. Controleer of de pakkethost bereikbaar is, of werk bij met Compose of een offlinepakket. |
| "De enterprise-licentie is verlopen." | De periode voor Enterprise-updates is afgelopen. Om Enterprise-updates te ontvangen, verlengt u het abonnement en installeert u een nieuwe licentie in Abonnement wijzigen. Updates van de Okkey-kern blijven beschikbaar. |
| "Het offlinepakket is groter dan de toegestane grootte." | Een pakket waarvan het zip-archief groter is dan 1.000.000 bytes. |
| "Update mislukt. Deze instantie draait nog op de vorige versie." | Toepassen is gestopt. |

Het imagetag-pad hierboven is dat voor Docker Compose. Het venster vervangt geen databaseback-up voordat u van versie wisselt.

### Offlinepakket

Het blok is "Offlinepakket". De tekst is: "Upload een ondertekend pakket (.okpkg / .json met payload+signature) of een gecombineerd archief (.okbundle, .zip). Na een geslaagde lokale controle wordt het pakket automatisch toegepast." De knop is "Offlinepakket uploaden". Er kunnen meerdere bestanden worden gekozen. Een gekozen bestand heeft "Bestand verwijderen".

Na een geslaagde lokale controle begint het pakket automatisch toe te passen. Dat geldt voor een ondertekend bestand (`.okpkg` / `.json`) en een gecombineerd archief (`.okbundle`, `.zip`). Er is daarvoor geen tweede klik op "Bijwerken". Een pakket waarvan het zip-archief groter is dan 1.000.000 bytes zegt: "Het offlinepakket is groter dan de toegestane grootte." Een onherkend bestand zegt: "Het bestand is geen Okkey-offlinepakket." Een herkend bestand waaruit nu niets kan worden geïnstalleerd zegt: "Het pakket is herkend, maar er kan er nu niets uit worden toegepast."

Iemand die geen eigenaar is, ziet bij het kiezen van een bestand: "Alleen een werkruimteeigenaar kan een update toepassen." De uploadknop is voor hen uitgeschakeld.

Neem het core-pakket `okkey-<version>.okpkg` uit de [openbare okkey-releases](https://github.com/okkeyapp/okkey/releases). Een gecombineerd `.okbundle`-archief maakt geen deel uit van openbare okkey Releases: het wordt aan Enterprise-klanten uitgegeven bij de Enterprise-release. Voor Enterprise zijn ook de onlinefeed (zie [Updatefeeds](#update-feeds)) en [Compose](#steps) beschikbaar.

## Geïsoleerde modus {#isolated-mode}

`OKKEY_UPDATE_ISOLATED=true` zet onlinecontroles uit, inclusief de standaard core-feed. Updates lopen dan via een offlinepakket of Compose.

### Hoe in te schakelen

In `~/okkey/.env` zet u `OKKEY_UPDATE_ISOLATED=true`. Bij een verse installatie staat de regel al met `false`; bij een oudere installatie voegt u die toe als die ontbreekt. Maak daarna api en update-agent opnieuw aan:

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d api update-agent
```

De variabele wordt gelezen bij het starten van de container; een gewone `restart` leest `.env` niet opnieuw. In het updatevenster blijven de rijen met huidige versie en korte SHA zichtbaar, er zijn geen knoppen "Bijwerken" of "Negeren", het offlinepakket blijft, en images worden niet uit het netwerk opgehaald.

### Wat te downloaden

- Alleen Okkey: vanaf de [okkey-releasespagina](https://github.com/okkeyapp/okkey/releases) het bestand `okkey-<version>.okpkg` voor de tag die u nodig hebt. Dezelfde openbare release heeft ook `feed.json`. Er is geen gecombineerd `.okbundle` in openbare okkey Releases.
- Okkey en Enterprise samen: een gecombineerd `.okbundle`-archief wordt aan Enterprise-klanten uitgegeven bij de Enterprise-release. Er kan een `.sha256`-checksumbestand naast staan. Het archief bevat beide pakketten.

Het venster accepteert ook een gecombineerd archief als `.zip` met dezelfde pakketten.

### Hoe te verifiëren

Als er een `.sha256`-bestand bij het gecombineerde archief is uitgegeven, controleer de checksum:

```bash
echo "$(cat okkey-offline-<version>.okbundle.sha256)  okkey-offline-<version>.okbundle" | sha256sum -c -
```

Of vergelijk de hash van het gedownloade bestand met de enkele regel in `.sha256`. Na upload controleert het venster de pakketondertekening opnieuw. Voor een core-pakket wordt de ingebouwde sleutel of `OKKEY_UPDATE_TRUSTED_PUBLIC_KEY` uit `.env` gebruikt. Voor een Enterprise-pakket en voor een gecombineerd `.okbundle`-archief is ook `OKKEY_UPDATE_ENTERPRISE_TRUSTED_PUBLIC_KEY` vereist. Zonder de benodigde sleutel wordt het pakket niet toegepast.

In geïsoleerde modus worden images niet vanaf het netwerk gedownload. De vereiste images moeten al op de machine staan, anders stopt het toepassen.

### Hoe te uploaden

1. Open Systeemupdate via de versie in de zijbalk.
2. Klik in Offlinepakket op "Offlinepakket uploaden" en kies een `.okbundle`-pakketbestand (het bevat core en Enterprise) of een aparte `.okpkg`.
3. Na een geslaagde lokale controle begint het pakket automatisch toe te passen. Er is geen tweede klik op "Bijwerken".

Alleen een werkruimteeigenaar kan toepassen. Maak eerst een [back-up](./backup-restore.md). Voor Enterprise op een geïsoleerde installatie gebruikt u [Compose](#steps) en de pakketten die bij de Enterprise-release zijn uitgegeven.

## Wijzigen van de vertrouwde openbare sleutel voor core-updatepakketten

Vanaf 1.0.0-beta.4 is de openbare sleutel voor het controleren van core-updatepakketten ingebouwd in Okkey. Als `OKKEY_UPDATE_TRUSTED_PUBLIC_KEY` in `.env` leeg is, wordt de ingebouwde sleutel gebruikt. Een niet-lege waarde overschrijft die. Vingerafdruk van de ingebouwde sleutel (SHA-256 van SPKI):

```text
1f76d178a93e9b29f0182dc7ced8785b71c814b984d112f3833956910df1fec6
```

### Upgraden vanaf 1.0.0-beta.3

1.0.0-beta.3 is ondertekend met de vorige sleutel, en 1.0.0-beta.4 en latere versies met de nieuwe. Als in `~/okkey/.env` nog de vorige sleutel staat, weigert het updatevenster het pakket. Doe vóór de upgrade een van de volgende twee:

1. Maak `OKKEY_UPDATE_TRUSTED_PUBLIC_KEY` in `~/okkey/.env` leeg (aanbevolen) of zet daar de nieuwe openbare sleutel. Dit is een SPKI PEM Ed25519, samen met de regels `-----BEGIN PUBLIC KEY-----` en `-----END PUBLIC KEY-----`; in `.env` kunt u die op één regel schrijven, met `\n` in plaats van regeleinden. Maak daarna `api` en `update-agent` opnieuw aan:

   ```bash
   docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d api update-agent
   ```

2. Of upgrade handmatig naar 1.0.0-beta.4 met [Compose](#steps).

Na de upgrade maakt u `api` en `update-agent` opnieuw aan met dezelfde opdracht. Een gewone `docker compose restart` leest het bestand `.env` niet opnieuw.

De installatie controleert een core-pakket met slechts één sleutel: de ingebouwde of die in `.env` is gezet. `OKKEY_UPDATE_ENTERPRISE_TRUSTED_PUBLIC_KEY` hoort niet bij deze wijziging.

## Versies en releases {#versions-and-releases}

Okkey-versies volgen SemVer: `X.Y.Z`. Pre-releases voegen een suffix toe, bijvoorbeeld `1.0.0-beta.3` of `1.0.0-rc.1`.

| Wat wordt gepubliceerd | Imagetags |
| --- | --- |
| Git-tag `vX.Y.Z` zonder suffix | `:X.Y.Z`, `:X.Y` en `:X` |
| Een pre-release git-tag, bijvoorbeeld `v1.0.0-beta.3` | alleen `:1.0.0-beta.3` |

Een installatie pint zowel de git-ref als de imagetag. Voor de opdrachten op de installatiepagina's is die pin `OKKEY_REF=v1.0.0-beta.5` en `OKKEY_IMAGE_TAG=1.0.0-beta.5`. Installaties gebruiken niet de floating tag `latest`.

Okkey-images: `ghcr.io/okkeyapp/api`, `ghcr.io/okkeyapp/web` en `ghcr.io/okkeyapp/worker`. U kunt ze pullen zonder in te loggen op de registry.

Openbare okkey Releases publiceren `feed.json` en `okkey-<version>.okpkg`. Een gecombineerd `.okbundle`-archief zit daar niet bij.

`docker compose pull` verifieert geen imagehandtekeningen. De installer `install.sh` controleert ze na `pull` en vóór `up`. Voor een handmatige upgrade voert de beheerder cosign uit.

De opdracht hieronder verifieert alleen core-images (`ghcr.io/okkeyapp/api`, `web`, `worker`). Vervang `1.0.0-beta.5` door uw tag:

```bash
digest="$(docker image inspect --format '{{index .RepoDigests 0}}' ghcr.io/okkeyapp/api:1.0.0-beta.5)"
cosign verify \
  --certificate-identity-regexp '^https://github\.com/okkeyapp/okkey/\.github/workflows/publish-images\.yml@refs/(?:heads/dev|tags/v[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?)$' \
  --certificate-oidc-issuer 'https://token.actions.githubusercontent.com' \
  "$digest"
```

Herhaal voor `worker` en `web`. Postgres, Redis en MinIO vallen buiten deze handtekening.

Enterprise-images zijn `ghcr.io/okkeyapp/okkey-enterprise/api`, `ghcr.io/okkeyapp/okkey-enterprise/worker` en `ghcr.io/okkeyapp/okkey-enterprise/web`. Ze worden ondertekend door de repository `okkey-enterprise` (GitHub Actions-workflow `publish-images.yml`, dezelfde OIDC-issuer `https://token.actions.githubusercontent.com`). Vertrouwde refs zijn release-tags `v*`, branches `release/*` en `hotfix/*` (niet `dev`). Verificatie heeft de handtekeningidentiteit van die repository nodig, niet de core-opdracht hierboven. De images zijn privé: voer `docker login ghcr.io` uit vóór pull en verify. Zet uw tag in `OKKEY_ENTERPRISE_IMAGE_TAG`:

```bash
identity_regexp='^https://github\.com/okkeyapp/okkey-enterprise/\.github/workflows/publish-images\.yml@refs/(?:tags/v[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?|heads/release/[0-9A-Za-z._-]+|heads/hotfix/[0-9A-Za-z._-]+)$'

for image in \
  ghcr.io/okkeyapp/okkey-enterprise/api \
  ghcr.io/okkeyapp/okkey-enterprise/web \
  ghcr.io/okkeyapp/okkey-enterprise/worker
do
  digest_ref="$(docker image inspect --format '{{index .RepoDigests 0}}' "${image}:${OKKEY_ENTERPRISE_IMAGE_TAG}")"
  cosign verify \
    --certificate-identity-regexp "${identity_regexp}" \
    --certificate-oidc-issuer 'https://token.actions.githubusercontent.com' \
    "${digest_ref}"
done
```

Release-opmerkingen staan op de GitHub-releasespagina: [github.com/okkeyapp/okkey/releases](https://github.com/okkeyapp/okkey/releases). Een pre-release-notitie zegt dat de versie nog niet final is.

## Hoe te controleren

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps
curl -fsS http://127.0.0.1:4000/health
```

`api`, `web` en `worker` draaien, en `api` is healthy. De `/health`-body bevat `"status": "ok"`. Open de webapp en log in. In Systeemupdate komt de huidige Okkey-versie overeen met de release die u hebt geïnstalleerd.

## Veelvoorkomende fouten

| Wat u ziet | Wat te doen |
| --- | --- |
| `docker compose pull` vindt de tag niet | De tag staat nog niet in GHCR. Behoud de vorige `OKKEY_IMAGE_TAG` en het vorige Compose-bestand. |
| `cosign verify failed` | Het image voldeed niet aan de handtekening. Start het niet. Zet de vorige tag terug uit de `.env`-kopie. |
| `password authentication failed for user "okkey"` | `POSTGRES_PASSWORD` hoort niet bij dit volume. Zet `.env` terug uit de back-up. |
| De installer zegt dat de tag in `.env` is gelaten zoals die was | Dat gebeurt wanneer `.env` al bestaat. Bewerk de tag in het bestand zelf. |
| `OKKEY_RESET_VOLUMES=1` staat in `.env` | Verwijder die vóór `up`. Anders worden database, Redis en MinIO gewist. |
| Geen knoppen "Bijwerken" en "Negeren" met `OKKEY_UPDATE_ISOLATED=true` | De rijen met versie en korte SHA blijven. Werk bij via een core-[offlinepakket](#isolated-mode) of Compose. |

## Volgende stappen

- [Back-up en herstel](./backup-restore.md)
- [Rollback](./rollback.md)
- [Installatiestappen](../install/free.md)
- [Enterprise](../install/enterprise.md)

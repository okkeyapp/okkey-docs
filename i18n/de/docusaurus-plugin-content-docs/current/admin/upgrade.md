---
title: Upgrade
sidebar_position: 3
plans: [free, enterprise]
---

# Upgrade

Ein Upgrade ist auf Free und auf Enterprise gleich. Für Okkey (Core) können Sie das Fenster Systemupdate, ein Offline-Paket oder eine manuelle Änderung des Image-Tags in Docker Compose nutzen. Für das Enterprise-Modul - einen eigenen Online-Feed im selben Fenster, ein Offline-Paket und Compose, wie unten beschrieben.

Behalten Sie `~/okkey/.env` und die Docker-Volumes. Ein erneuter Lauf des Installers ändert `OKKEY_IMAGE_TAG` in einer bestehenden `.env` nicht. Bearbeiten Sie den Tag selbst.

Die Befehle unten gehen vom Verzeichnis `~/okkey` und vom Projekt `okkey` aus. Für ein anderes Installationsverzeichnis wechseln Sie mit `cd` dorthin (gespeichert in `.env` als `OKKEY_HOST_INSTALL_DIR`) und übergeben dessen Namen in Kleinbuchstaben an `-p` (gespeichert in `.env` als `OKKEY_COMPOSE_PROJECT`).

## Update-Feeds {#update-feeds}

**Okkey (Core).** Der Feed wird in den GitHub Releases des öffentlichen Repositories [okkeyapp/okkey](https://github.com/okkeyapp/okkey/releases) veröffentlicht. Ein öffentliches Release enthält `feed.json` und das Paket `okkey-<version>.okpkg`. Standardmäßig liest das Fenster `https://github.com/okkeyapp/okkey/releases/latest/download/feed.json`. Ein leeres `OKKEY_UPDATE_CORE_FEED_URL` bedeutet diesen Feed. Der vorherige Name derselben Einstellung ist `OKKEY_UPDATE_FEED_URL`. Updates des Okkey-Kerns hängen nicht von einer Lizenz ab und bleiben nach dem Ende des Abonnements für Enterprise-Updates verfügbar.

**Enterprise.** Online-Updates für Enterprise sind bis zu dem Update-Enddatum verfügbar, das unter Tarif ändern steht. Was nach dem Ende des Abonnements passiert, steht unter [Tarife](../plans.md#when-the-enterprise-license-ends). Das Fenster liest den Enterprise-Feed getrennt vom Core-Feed. Die Adresse setzen Sie in `OKKEY_UPDATE_ENTERPRISE_FEED_URL`. Leer bedeutet: den Enterprise-Feed nicht prüfen. Die Variable wird genutzt, wenn das Enterprise-Modul installiert ist.

Eine Feed-Umleitung ist nur auf denselben Origin (Schema, Host und Port) erlaubt, und nicht von https nach http. Eine Umleitung auf einen anderen Origin stoppt die Anfrage. Eine Paket-URL darf auf einen anderen Host zeigen (zum Beispiel ein CDN): das Paket wird von dort heruntergeladen.

Was Sie als Administrator tun: setzen Sie die Feed-URL auf die endgültige Adresse oder halten Sie Umleitungen auf demselben Origin über https, oder aktualisieren Sie mit [Docker Compose](#steps) oder einem Offline-Paket. Bei Anmelde- oder Lizenzfehlern wenden Sie sich an Okkey oder laden Sie eine neue Lizenzdatei unter "Tarif ändern" hoch.

Im Fenster Systemupdate heißt die Zeile "Okkey". Eine Zeile "Enterprise" erscheint, wenn das Modul installiert ist. Der vollständige Bildschirm steht unter [Das Fenster in der App](#the-window-in-the-app).

## Schritte mit Docker Compose {#steps}

### Okkey (Core)

1. Sichern Sie die Datenbank, das MinIO-Volume und `.env`. Siehe [Backup und Wiederherstellung](./backup-restore.md).
2. Setzen Sie in `~/okkey/.env` `OKKEY_IMAGE_TAG` auf `<tag>`.
3. Aktualisieren Sie die Compose-Datei vom Git-Tag `v<tag>` und ziehen Sie danach.

```bash
cd ~/okkey
curl -fsSL -o docker-compose.prod.yml \
  "https://get.okkey.io/v<tag>/deploy/docker/docker-compose.prod.yml"
docker compose -p okkey -f docker-compose.prod.yml --env-file .env pull
```

Prüfen Sie `api`, `worker` und `web` mit dem cosign-Befehl unter [Versionen und Releases](#versions-and-releases). Starten Sie dann:

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

Öffnen Sie auf diesem Rechner `http://127.0.0.1:4000/health`.

`OKKEY_RESET_VOLUMES=1` löscht Postgres-, Redis- und MinIO-Daten. Setzen Sie es während eines Upgrades nicht.

Für das Release, auf das diese Installationsseite gepinnt ist, ist `<tag>` `1.0.0-beta.5` und der Git-Tag `v1.0.0-beta.5`.

### Enterprise

Enterprise können Sie auch mit Docker Compose aktualisieren.

Die öffentliche `docker-compose.prod.yml` aus okkey behält dieselben Dienste `api`, `web`, `worker` und `update-agent`. Das Enterprise-Modul ersetzt die Images von `api`, `web` und `worker` über `OKKEY_API_IMAGE`, `OKKEY_WEB_IMAGE` und `OKKEY_WORKER_IMAGE`. Der Dienst `update-agent` nimmt sein Image ebenfalls aus `OKKEY_API_IMAGE`. Der Tag kommt aus `OKKEY_ENTERPRISE_IMAGE_TAG` oder aus `OKKEY_IMAGE_TAG`, wenn das leer ist. Die Namen `enterprise-api`, `enterprise-web` und `enterprise-worker` erscheinen nur als Schlüssel in einem Enterprise-Offline-Paket; es gibt keine separaten Compose-Dienste mit diesen Namen. Der Dienst `update-agent` arbeitet mit dem Okkey-Installationsverzeichnis auf dem Host (`OKKEY_HOST_INSTALL_DIR` in `.env`, Standard `~/okkey`), wo die Compose-Datei und `.env` liegen. Dieses Verzeichnis ist in den Agent gemountet: behalten Sie dort `.env` mit den vertrauenswürdigen Prüfschlüsseln sowie die cosign-Materialien in `cosign-offline` für eine isolierte Installation.

Wenn das Modul bereits installiert ist:

1. Erstellen Sie ein [Backup](./backup-restore.md).
2. Setzen Sie in `.env` den neuen `OKKEY_ENTERPRISE_IMAGE_TAG` und bei Bedarf die Image-Namen, die der Okkey-Mitarbeiter hinterlassen hat, der den Tarif freigeschaltet hat (`OKKEY_API_IMAGE`, `OKKEY_WEB_IMAGE`, `OKKEY_WORKER_IMAGE`).
3. Aktualisieren Sie die Compose-Datei vom Git-Tag `v<tag>`, ziehen Sie die Images, prüfen Sie die cosign-Signatur und starten Sie den Stack neu:

```bash
cd ~/okkey
curl -fsSL -o docker-compose.prod.yml \
  "https://get.okkey.io/v<tag>/deploy/docker/docker-compose.prod.yml"
docker compose -p okkey -f docker-compose.prod.yml --env-file .env pull
```

Prüfen Sie die Enterprise-Images mit cosign anhand des Befehls unter [Versionen und Releases](#versions-and-releases). Starten Sie dann:

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

Ein Enterprise-Paket oder -Image braucht ein ausreichend neues Okkey. Aktualisieren Sie zuerst den Core, wenn die Installation das verlangt.

## Proxy nginx {#proxy-nginx}

Ab 1.0.0-beta.4 nutzt das Proxy-Image nginx 1.30.8. Das behebt CVE-2026-123007 und CVE-2026-123633 (HTTP/2, Remote Code Execution). Das Ziehen der Core-Images (`api`, `web`, `worker`) mit `docker compose pull` aktualisiert den Proxy nicht: Das Proxy-Image wird auf Ihrer Maschine gebaut.

Wenn Sie den Okkey-Proxy betreiben, aktualisieren Sie auf 1.0.0-beta.5: kopieren Sie das Verzeichnis `proxy` vom Git-Tag `v1.0.0-beta.5` und bauen Sie das Image neu. Behalten Sie die Zertifikatsdateien in `~/okkey/proxy/certs`.

```bash
rm -rf /tmp/okkey-src
git clone --depth 1 --branch v1.0.0-beta.5 https://github.com/okkeyapp/okkey.git /tmp/okkey-src
cp -a /tmp/okkey-src/deploy/docker/proxy/. ~/okkey/proxy/
```

Dann aus dem Installationsverzeichnis:

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml -f proxy/docker-compose.proxy.yml \
  --env-file .env up -d --build proxy
```

Wenn der Projektname nicht `okkey` ist, nutzen Sie den Verzeichnisnamen in Kleinbuchstaben. Wenn Sie Ihr eigenes nginx vor Okkey mit aktiviertem HTTP/2 betreiben, aktualisieren Sie es auf nginx 1.30.7+ oder 1.31.9+. Offizielle nginx-Hinweise: [nginx.org/en/security_advisories.html](https://nginx.org/en/security_advisories.html).

## Was die API beim Start tut

Beim Start wenden API und Worker die SQL-Dateien in `services/api/migrations` der Reihe nach an und tragen jeden Dateinamen in `schema_migrations` ein. Die beiden Prozesse nehmen dieselbe Postgres-Advisory-Sperre, sodass ein gemeinsamer Start eine Datei nicht zweimal anwendet.

Eine von v1.0.0-beta.1 erstellte Datenbank hat keine Tabelle `schema_migrations`. Dieses Release hat die Dateien `0001`-`0034` mit `psql` angewendet. Beim ersten Start mit dem Migrator erkennt die API dieses Schema, trägt `0001`-`0034` als bereits angewendet ein und führt nur die Dateien nach `0034` aus. Sie markiert nicht jede Datei als angewendet. Eine Datenbank, die zu keinem bekannten Checkpoint passt, wird abgelehnt. Der Prozess überspringt das SQL nicht.

Dieser Startpfad hat keine Skripte, die eine bereits eingetragene Migration rückgängig machen. Erstellen Sie vor dem Upgrade ein [Backup](./backup-restore.md). Die Rückkehr zu den alten Daten steht unter [Rollback](./rollback.md).

## Das Fenster in der App {#the-window-in-the-app}

Das Fenster gibt es nur auf self-hosted, auf Free und auf Enterprise. Jeder Angemeldete kann es öffnen. Unten in der Seitenleiste steht die Version, zum Beispiel `v1.0.0-beta.5`. Wenn der Server den Commit kennt, aus dem der Core gebaut wurde, folgen die ersten 8 Zeichen seiner SHA in Klammern: `v1.0.0-beta.5 (2bf668f3)`. Die volle SHA steht nur im Attribut `data-commit-sha`. Wenn die Version eine reine Commit-SHA ist, zeigt die Seitenleiste `v0.0.0-dev` gefolgt von der kurzen SHA in Klammern, zum Beispiel `v0.0.0-dev (2bf668f3)`. Die Adresse ist `?popup=systemUpdate`.

Solange der Feed eine neuere Version hat als die in diesem Fenster bereits geöffnete, ändert sich das Versions-Icon. Ein Screenreader hört auch "Update verfügbar". In der eingeklappten Seitenleiste bleibt das Icon, und der Versionstext ist ausgeblendet. Das Öffnen des Fensters löscht diesen Zustand für die angezeigten Versionen.

Der Titel lautet "Systemupdate". Der Text lautet: "Prüfen Sie Online-Feed-Updates oder laden Sie ein Offline-Paket hoch, das nach erfolgreicher Prüfung angewendet wird." "Schließen" kann während eines laufenden Updates nicht verwendet werden.

Das Fenster ist in Online-Update und Offline-Paket-Upload geteilt. Nach erfolgreicher lokaler Prüfung beginnt ein Offline-Paket automatisch mit dem Anwenden. Die Zeile "Okkey" zeigt die aktuelle Version und, wenn die Installation den Core-Commit meldet, die kurze Core-SHA in Klammern: "Aktuelle Version 1.0.0-beta.5 (6e6ee86a)". Wenn das Enterprise-Modul installiert ist, gilt in der Zeile "Enterprise" dasselbe für die Enterprise-Version und die kurze Enterprise-SHA. Die kurze SHA hat immer 8 Zeichen, wie auf der Versions-Schaltfläche in der Seitenleiste. In der Zeile "Okkey" und auf der Seitenleisten-Schaltfläche wird die Enterprise-SHA nicht angezeigt.

Für Okkey deckt das Fenster in diesem Release den Core-Online-Feed und ein Core-Offline-Paket ab. Für Enterprise liest das Fenster einen eigenen Online-Feed, wenn `OKKEY_UPDATE_ENTERPRISE_FEED_URL` gesetzt ist; [Compose](#steps) und ein Offline-Paket bleiben verfügbar.

Der Update-Agent arbeitet mit dem Okkey-Installationsverzeichnis auf dem Host - dem Verzeichnis mit `docker-compose.prod.yml` und `.env` (Standard `~/okkey`; `.env` speichert den Host-Pfad in `OKKEY_HOST_INSTALL_DIR` und den Projektnamen in `OKKEY_COMPOSE_PROJECT`). Dieses Verzeichnis ist in den Dienst `update-agent` gemountet; behalten Sie dort `.env` mit den vertrauenswürdigen Prüfschlüsseln sowie die cosign-Materialien in `cosign-offline` für eine isolierte Installation. Offline-Pakete (`.okpkg`, `.okbundle`) werden über das Fenster "Systemupdate" von einem beliebigen Pfad hochgeladen.

### Online-Update

Der Block heißt "Online-Update".

Wenn Netzwerkprüfungen aus sind (`OKKEY_UPDATE_ISOLATED=true`), steht im Block "Online-Update": "Online-Updates sind vom Serveradministrator deaktiviert. Nutzen Sie unten ein Offline-Paket." Die Zeilen "Okkey" und, wenn das Modul installiert ist, "Enterprise" bleiben: darin sind die aktuelle Version und die kurze SHA zu sehen. Schaltflächen "Aktualisieren" und "Ignorieren" gibt es in diesem Modus nicht. Details stehen unter [Isolierter Modus](#isolated-mode).

Sonst zeigt das Fenster eine Zeile "Okkey". Eine Zeile "Enterprise" ist vorhanden, wenn das Enterprise-Modul installiert ist: Sie zeigt die aktuelle Version und eine kurze SHA, wenn die Installation eine meldet.

Für Okkey sagt eine Zeile "Aktuelle Version {'{version}'}". Wenn die API den Commit kennt, wird eine kurze SHA an die Version angehängt. Wenn der Core-Feed etwas Neueres hat, sagt sie auch "Neue Version {'{version}'}", eine kurze Release-Zusammenfassung und einen Link "Versionshinweise", wenn das Release eine `http`- oder `https`-Adresse hat. Wenn nichts neuer ist: "Aktuell". Wenn der Core-Feed nicht gelesen werden konnte: "Okkey konnte nicht geprüft werden."

Eine leere Liste mit konfiguriertem Core-Feed sagt: "Diese Instanz ist aktuell." Ohne Feed: "Kein Feed konfiguriert. Sie können unten weiterhin ein Offline-Paket hochladen." Ein nicht lesbarer Feed sagt: "Der Update-Feed konnte nicht gelesen werden. Nichts wurde angewendet."

Wie Core- und Enterprise-Feed gesetzt werden, steht unter [Update-Feeds](#update-feeds).

Nur ein Arbeitsbereichseigentümer kann ein Core-Feed-Update anwenden. Alle anderen sehen: "Nur ein Arbeitsbereichseigentümer kann ein Update anwenden." Sie haben keine Schaltflächen "Aktualisieren".

Wenn der Core-Feed etwas zu installieren hat, sieht der Eigentümer rechts "Ignorieren" und "Aktualisieren". Die Okkey-Zeile hat ihre eigene Schaltfläche "Okkey aktualisieren".

"Ignorieren" blendet diese Versionen aus, bis der Feed eine neuere anbietet. Für den Eigentümer gilt das Ausblenden für die Installation. Für alle anderen bleibt es in diesem Browser.

Während das Paket heruntergeladen wird: "Paket wird heruntergeladen…". Dann "Paketsignatur wird geprüft…" und "Update wird angewendet…". Das Ergebnis:

- Nur Okkey: "Update angewendet. Okkey startet neu auf {'{version}'}."
- Nur Enterprise: "Update angewendet. Enterprise {'{version}'} installiert."
- Beides: "Okkey {'{core}'} und Enterprise {'{enterprise}'} wurden angewendet."
- Teilpaket (Okkey angewendet, Enterprise nicht): "Okkey {'{core}'} wurde angewendet. Enterprise blieb auf der vorherigen Version. Wiederholen Sie das Enterprise-Update." Darunter: "Okkey wurde angewendet. Enterprise wurde nicht angewendet und zurückgerollt." Die Schaltfläche ist "Enterprise-Update wiederholen".
- Ein vollständiger Fehler: "Update fehlgeschlagen. Diese Instanz läuft weiterhin auf der vorherigen Version."

Unter einer Fehlermeldung derselbe Satz oder ein spezifischerer:

| Was Sie sehen | Was es bedeutet |
| --- | --- |
| "Das Paket hat keine Signatur und wurde nicht angewendet." | Das Paket hat keine Signatur. |
| "Die Paketsignatur ist ungültig und wurde nicht angewendet." | Die Signatur hat nicht gepasst. |
| "Die Signaturprüfung wurde unterbrochen, das Paket wurde nicht angewendet." | Die Prüfung hat aufgehört. |
| "Kein vertrauenswürdiger öffentlicher Schlüssel konfiguriert, das Paket wurde nicht angewendet." | Es gibt keinen Schlüssel, den das Fenster zum Prüfen des Pakets nutzen kann. Für Okkey wird bei leerem `OKKEY_UPDATE_TRUSTED_PUBLIC_KEY` der eingebaute Schlüssel verwendet. Für Enterprise ist es `OKKEY_UPDATE_ENTERPRISE_TRUSTED_PUBLIC_KEY` in `.env`. |
| "Der Update-Agent ist nicht verfügbar. Nichts wurde angewendet." | Der Dienst, der das Paket installiert, hat nicht geantwortet. |
| "Die Enterprise-Paketsignatur wurde geprüft, aber diese Installation kann das Enterprise-Modul nicht anwenden. Okkey wurde nicht geändert." | Es gibt auf dieser Instanz keinen Ort, um das Enterprise-Paket zu installieren. |
| "Aktualisieren Sie zuerst den Core. Dieses Enterprise-Paket benötigt einen neueren Core, daher wurde nichts geändert." | Das Enterprise-Paket ist neuer als das installierte Okkey. |
| "Okkey wurde angewendet. Enterprise wurde nicht angewendet und zurückgerollt." | Das kombinierte Archiv hat Okkey installiert, und Enterprise wurde zurückgerollt. |
| "Der Update-Feed hat auf einen anderen Host umgeleitet, daher wurde die Anfrage gestoppt. Nichts wurde angewendet." | Der Feed ist auf einen anderen Origin gewechselt oder von https nach http. Setzen Sie die Feed-URL auf die endgültige Adresse, halten Sie Umleitungen auf demselben Origin über https, oder aktualisieren Sie mit Compose oder einem Offline-Paket. |
| "Der Update-Feed hat zu oft umgeleitet. Nichts wurde angewendet." | Die Feed-Umleitungskette war zu lang. Vereinfachen Sie die Feed-URL oder aktualisieren Sie mit Compose oder einem Offline-Paket. |
| "Der Update-Feed hat die Anmeldedaten dieser Installation abgelehnt. Nichts wurde angewendet." | Der Feed hat diese Installation abgelehnt. Wenden Sie sich an Okkey oder laden Sie eine neue Lizenzdatei unter "Tarif ändern" hoch. |
| "Der Paketdownload hat auf einen anderen Host umgeleitet, daher wurde die Anfrage gestoppt. Nichts wurde angewendet." | Der Paketdownload ist auf einen anderen Host gewechselt und wurde gestoppt. Eine Paket-URL im Feed darf bereits auf einen anderen Host (CDN) zeigen; eine weitere Umleitung beim Download ist nicht erlaubt. Setzen Sie die Paket-URL auf den endgültigen Host oder aktualisieren Sie mit Compose oder einem Offline-Paket. |
| "Der Paketdownload hat zu oft umgeleitet. Nichts wurde angewendet." | Die Umleitungskette beim Paketdownload war zu lang. Vereinfachen Sie die Paket-URL oder aktualisieren Sie mit Compose oder einem Offline-Paket. |
| "Das Paket konnte nicht von seinem Host heruntergeladen werden. Nichts wurde angewendet." | Das Paket konnte von seinem Host nicht heruntergeladen werden. Prüfen Sie, ob der Paket-Host erreichbar ist, oder aktualisieren Sie mit Compose oder einem Offline-Paket. |
| "Die Enterprise-Lizenz ist abgelaufen." | Der Zeitraum für Enterprise-Updates ist beendet. Um Enterprise-Updates zu erhalten, verlängern Sie das Abonnement und installieren Sie eine neue Lizenz unter Tarif ändern. Updates des Okkey-Kerns bleiben verfügbar. |
| "Das Offline-Paket ist größer als die erlaubte Größe." | Ein Paket, dessen Zip-Archiv größer als 1.000.000 Bytes ist. |
| "Update fehlgeschlagen. Diese Instanz läuft weiterhin auf der vorherigen Version." | Das Anwenden wurde gestoppt. |

Der Image-Tag-Weg oben ist der für Docker Compose beschriebene. Das Fenster ersetzt kein Datenbank-Backup, bevor Sie Versionen ändern.

### Offline-Paket

Der Block heißt "Offline-Paket". Der Text lautet: "Laden Sie ein signiertes Paket (.okpkg / .json mit payload+signature) oder ein kombiniertes Archiv (.okbundle, .zip) hoch. Nach erfolgreicher lokaler Prüfung wird das Paket automatisch angewendet." Die Schaltfläche ist "Offline-Paket hochladen". Mehrere Dateien können gewählt werden. Eine gewählte Datei hat "Datei entfernen".

Nach erfolgreicher lokaler Prüfung beginnt das Paket automatisch mit dem Anwenden. Das gilt für eine signierte Datei (`.okpkg` / `.json`) und ein kombiniertes Archiv (`.okbundle`, `.zip`). Es gibt dafür keinen zweiten Klick auf "Aktualisieren". Ein Paket, dessen Zip-Archiv größer als 1.000.000 Bytes ist, sagt: "Das Offline-Paket ist größer als die erlaubte Größe." Eine unerkannte Datei sagt: "Die Datei ist kein Okkey-Offline-Paket." Eine erkannte Datei, aus der gerade nichts installiert werden kann, sagt: "Das Paket wurde erkannt, aber derzeit kann nichts daraus angewendet werden."

Wer nicht Eigentümer ist, sieht beim Wählen einer Datei: "Nur ein Arbeitsbereichseigentümer kann ein Update anwenden." Die Upload-Schaltfläche ist für sie deaktiviert.

Nehmen Sie das Core-Paket `okkey-<version>.okpkg` aus den [öffentlichen okkey Releases](https://github.com/okkeyapp/okkey/releases). Ein kombiniertes Archiv `.okbundle` ist kein Teil der öffentlichen okkey Releases: Es wird Enterprise-Kunden mit dem Enterprise-Release ausgestellt. Für Enterprise sind auch der Online-Feed (siehe [Update-Feeds](#update-feeds)) und [Compose](#steps) verfügbar.

## Isolierter Modus {#isolated-mode}

`OKKEY_UPDATE_ISOLATED=true` schaltet Online-Prüfungen aus, einschließlich des Standard-Core-Feeds. Updates laufen dann über ein Offline-Paket oder Compose.

### So schalten Sie ihn ein

In `~/okkey/.env` setzen Sie `OKKEY_UPDATE_ISOLATED=true`. Bei einer frischen Installation ist die Zeile bereits mit `false` vorhanden; bei einer älteren Installation fügen Sie sie hinzu, falls sie fehlt. Erstellen Sie dann api und update-agent neu:

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d api update-agent
```

Die Variable wird beim Start des Containers gelesen; ein einfaches `restart` liest `.env` nicht erneut. Im Update-Fenster bleiben die Zeilen mit aktueller Version und kurzer SHA sichtbar, es gibt keine Schaltflächen "Aktualisieren" oder "Ignorieren", das Offline-Paket bleibt, und Images werden nicht aus dem Netzwerk gezogen.

### Was heruntergeladen wird

- Nur Okkey: von der [okkey-Releases-Seite](https://github.com/okkeyapp/okkey/releases) die Datei `okkey-<version>.okpkg` für den benötigten Tag. Dasselbe öffentliche Release hat auch `feed.json`. Es gibt kein kombiniertes `.okbundle` in den öffentlichen okkey Releases.
- Okkey und Enterprise zusammen: Ein kombiniertes Archiv `.okbundle` wird Enterprise-Kunden mit dem Enterprise-Release ausgestellt. Daneben kann eine Prüfsummendatei `.sha256` liegen. Das Archiv enthält beide Pakete.

Das Fenster akzeptiert auch ein kombiniertes Archiv als `.zip` mit denselben Paketen.

### So prüfen Sie

Wenn mit dem kombinierten Archiv eine `.sha256`-Datei ausgegeben wurde, prüfen Sie die Prüfsumme:

```bash
echo "$(cat okkey-offline-<version>.okbundle.sha256)  okkey-offline-<version>.okbundle" | sha256sum -c -
```

Oder vergleichen Sie den Hash der heruntergeladenen Datei mit der einzelnen Zeile in `.sha256`. Nach dem Upload prüft das Fenster die Paketsignatur erneut. Für ein Core-Paket wird der eingebaute Schlüssel oder `OKKEY_UPDATE_TRUSTED_PUBLIC_KEY` aus `.env` verwendet. Für ein Enterprise-Paket und für ein kombiniertes Archiv `.okbundle` ist auch `OKKEY_UPDATE_ENTERPRISE_TRUSTED_PUBLIC_KEY` erforderlich. Ohne den benötigten Schlüssel wird das Paket nicht angewendet.

Im isolierten Modus werden Images nicht aus dem Netzwerk heruntergeladen. Die benötigten Images müssen bereits auf der Maschine sein, sonst stoppt das Anwenden.

### So laden Sie hoch

1. Öffnen Sie Systemupdate über die Version in der Seitenleiste.
2. Klicken Sie unter Offline-Paket auf "Offline-Paket hochladen" und wählen Sie eine `.okbundle`-Paketdatei (sie enthält Core und Enterprise) oder eine separate `.okpkg`.
3. Nach erfolgreicher lokaler Prüfung beginnt das Paket automatisch mit dem Anwenden. Es gibt keinen zweiten Klick auf "Aktualisieren".

Nur ein Eigentümer des Arbeitsbereichs kann anwenden. Erstellen Sie zuerst ein [Backup](./backup-restore.md). Für Enterprise auf einer isolierten Installation nutzen Sie [Compose](#steps) und die mit dem Enterprise-Release ausgegebenen Pakete.

## Wechsel des vertrauenswürdigen öffentlichen Schlüssels für Core-Update-Pakete

Ab 1.0.0-beta.4 ist der öffentliche Schlüssel zur Prüfung von Core-Update-Paketen in Okkey eingebaut. Wenn `OKKEY_UPDATE_TRUSTED_PUBLIC_KEY` in `.env` leer ist, wird der eingebaute Schlüssel verwendet. Ein nicht leerer Wert überschreibt ihn. Fingerabdruck des eingebauten Schlüssels (SHA-256 von SPKI):

```text
1f76d178a93e9b29f0182dc7ced8785b71c814b984d112f3833956910df1fec6
```

### Upgrade von 1.0.0-beta.3

1.0.0-beta.3 ist mit dem vorherigen Schlüssel signiert, und 1.0.0-beta.4 und spätere Versionen mit dem neuen. Wenn in `~/okkey/.env` noch der vorherige Schlüssel steht, lehnt das Update-Fenster das Paket ab. Vor dem Upgrade tun Sie eines von beidem:

1. Leeren Sie `OKKEY_UPDATE_TRUSTED_PUBLIC_KEY` in `~/okkey/.env` (empfohlen) oder setzen Sie dort den neuen öffentlichen Schlüssel. Das ist ein SPKI PEM Ed25519, einschließlich der Zeilen `-----BEGIN PUBLIC KEY-----` und `-----END PUBLIC KEY-----`; in `.env` können Sie ihn in einer Zeile schreiben, mit `\n` statt Zeilenumbrüchen. Erstellen Sie dann `api` und `update-agent` neu:

   ```bash
   docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d api update-agent
   ```

2. Oder aktualisieren Sie manuell auf 1.0.0-beta.4 mit [Compose](#steps).

Nach dem Upgrade erstellen Sie `api` und `update-agent` mit demselben Befehl erneut. Ein einfaches `docker compose restart` lädt die Datei `.env` nicht neu.

Die Installation prüft ein Core-Paket nur mit einem Schlüssel: dem eingebauten oder dem in `.env` gesetzten. `OKKEY_UPDATE_ENTERPRISE_TRUSTED_PUBLIC_KEY` ist von diesem Wechsel nicht betroffen.

## Versionen und Releases {#versions-and-releases}

Okkey-Versionen folgen SemVer: `X.Y.Z`. Vorabversionen fügen ein Suffix hinzu, zum Beispiel `1.0.0-beta.3` oder `1.0.0-rc.1`.

| Was veröffentlicht wird | Image-Tags |
| --- | --- |
| Git-Tag `vX.Y.Z` ohne Suffix | `:X.Y.Z`, `:X.Y` und `:X` |
| Ein Pre-Release-Git-Tag, zum Beispiel `v1.0.0-beta.3` | nur `:1.0.0-beta.3` |

Eine Installation pinnt sowohl den Git-Ref als auch den Image-Tag. Für die Befehle auf den Installationsseiten ist dieser Pin `OKKEY_REF=v1.0.0-beta.5` und `OKKEY_IMAGE_TAG=1.0.0-beta.5`. Installationen nutzen nicht den floating Tag `latest`.

Okkey-Images: `ghcr.io/okkeyapp/api`, `ghcr.io/okkeyapp/web` und `ghcr.io/okkeyapp/worker`. Sie können sie ohne Anmeldung an der Registry ziehen.

Öffentliche okkey Releases veröffentlichen `feed.json` und `okkey-<version>.okpkg`. Ein kombiniertes Archiv `.okbundle` ist dort nicht enthalten.

`docker compose pull` prüft keine Image-Signaturen. Der Installer `install.sh` prüft sie nach `pull` und vor `up`. Für ein manuelles Upgrade führt der Administrator cosign aus.

Der Befehl unten prüft nur Core-Images (`ghcr.io/okkeyapp/api`, `web`, `worker`). Ersetzen Sie `1.0.0-beta.5` durch Ihren Tag:

```bash
digest="$(docker image inspect --format '{{index .RepoDigests 0}}' ghcr.io/okkeyapp/api:1.0.0-beta.5)"
cosign verify \
  --certificate-identity-regexp '^https://github\.com/okkeyapp/okkey/\.github/workflows/publish-images\.yml@refs/(?:heads/dev|tags/v[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?)$' \
  --certificate-oidc-issuer 'https://token.actions.githubusercontent.com' \
  "$digest"
```

Wiederholen Sie das für `worker` und `web`. Postgres, Redis und MinIO sind von dieser Signatur nicht abgedeckt.

Enterprise-Images sind `ghcr.io/okkeyapp/okkey-enterprise/api`, `ghcr.io/okkeyapp/okkey-enterprise/worker` und `ghcr.io/okkeyapp/okkey-enterprise/web`. Sie werden vom Repository `okkey-enterprise` signiert (GitHub Actions-Workflow `publish-images.yml`, derselbe OIDC-Issuer `https://token.actions.githubusercontent.com`). Vertrauenswürdige Refs sind Release-Tags `v*`, Branches `release/*` und `hotfix/*` (nicht `dev`). Die Prüfung braucht die Signaturidentität dieses Repositories, nicht den Core-Befehl oben. Die Images sind privat: Führen Sie vor Pull und Verify `docker login ghcr.io` aus. Setzen Sie Ihren Tag in `OKKEY_ENTERPRISE_IMAGE_TAG`:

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

Versionshinweise stehen auf der GitHub-Releases-Seite: [github.com/okkeyapp/okkey/releases](https://github.com/okkeyapp/okkey/releases). Ein Pre-Release-Hinweis sagt, dass die Version noch nicht final ist.

## So prüfen Sie es

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps
curl -fsS http://127.0.0.1:4000/health
```

`api`, `web` und `worker` laufen, und `api` ist healthy. Der Body von `/health` enthält `"status": "ok"`. Öffnen Sie die Web-App und melden Sie sich an. Unter Systemupdate stimmt die aktuelle Okkey-Version mit dem installierten Release überein.

## Häufige Fehler

| Was Sie sehen | Was zu tun ist |
| --- | --- |
| `docker compose pull` findet den Tag nicht | Der Tag ist noch nicht in GHCR. Behalten Sie den vorherigen `OKKEY_IMAGE_TAG` und die vorherige Compose-Datei. |
| `cosign verify failed` | Das Image hat die Signatur nicht erfüllt. Starten Sie es nicht. Stellen Sie den vorherigen Tag aus der `.env`-Kopie wieder her. |
| `password authentication failed for user "okkey"` | `POSTGRES_PASSWORD` gehört nicht zu diesem Volume. Stellen Sie `.env` aus dem Backup wieder her. |
| Der Installer sagt, der Tag in `.env` sei unverändert geblieben | Das passiert, wenn `.env` bereits existiert. Bearbeiten Sie den Tag in der Datei selbst. |
| `OKKEY_RESET_VOLUMES=1` ist in `.env` gesetzt | Entfernen Sie es vor `up`. Sonst werden Datenbank, Redis und MinIO gelöscht. |
| Keine Schaltflächen "Aktualisieren" und "Ignorieren" bei `OKKEY_UPDATE_ISOLATED=true` | Die Zeilen mit Version und kurzer SHA bleiben. Aktualisieren Sie über ein Core-[Offline-Paket](#isolated-mode) oder Compose. |

## Nächste Schritte

- [Backup und Wiederherstellung](./backup-restore.md)
- [Rollback](./rollback.md)
- [Installationsschritte](../install/free.md)
- [Enterprise](../install/enterprise.md)

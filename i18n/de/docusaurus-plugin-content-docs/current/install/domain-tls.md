---
title: Domain und TLS
sidebar_position: 4
plans: [free, enterprise]
---

# Domain und TLS

Diese Seite gilt für Free und für Enterprise. Beide laufen auf Ihrer Maschine mit derselben Compose-Datei.

Der API-Port wird nur auf `127.0.0.1` veröffentlicht. Ein Browser auf derselben Maschine öffnet die Web-App unter `http://localhost:8080`. Eine andere Maschine erreicht die API nicht direkt. Ein Name im Netzwerk braucht den Reverse-Proxy in `deploy/docker/proxy`.

Der Proxy ist nginx mit OpenSSL 3.5 oder neuer. Der Standard-Listener akzeptiert nur TLS 1.3 und handelt die Hybridgruppe `X25519MLKEM768` aus. Das ist der Post-Quantum-Schlüsselaustausch auf dem Pfad zwischen Browser und Proxy. Ein Client ohne diese Gruppe verbindet sich nicht mit dem Hauptnamen. Ein separater Name für ältere Clients ist aus. Sie schalten ihn ausdrücklich ein, auf anderen Namen und mit einem Enddatum. Die klassische Gruppe wird dem Hauptnamen nicht hinzugefügt.

Kopieren Sie das Verzeichnis `proxy` aus dem Release `v1.0.0-beta.4`. Wie Sie einen bereits installierten Proxy aktualisieren, steht unter [Proxy nginx](../admin/upgrade.md#proxy-nginx).

## Was Sie vorbereiten

1. Zwei DNS-Namen für diese Maschine, zum Beispiel `app.example.com` und `api.example.com`.
2. Ein Zertifikat, das beide Namen enthält. Dateien: `fullchain.pem` und `privkey.pem`.
3. Das gesamte Verzeichnis `proxy` neben `docker-compose.prod.yml`. Das Compose-Overlay allein reicht nicht: der Build nutzt `proxy/nginx` und das Zertifikatsverzeichnis.

Kopieren Sie das Verzeichnis aus dem Release:

```bash
rm -rf /tmp/okkey-src
git clone --depth 1 --branch v1.0.0-beta.4 https://github.com/okkeyapp/okkey.git /tmp/okkey-src
cp -a /tmp/okkey-src/deploy/docker/proxy ~/okkey/proxy
```

Legen Sie das Zertifikat unter `~/okkey/proxy/certs/fullchain.pem` und den Schlüssel unter `~/okkey/proxy/certs/privkey.pem` ab.

`proxy/scripts/gen-self-signed.sh` schreibt ein selbstsigniertes Zertifikat in dasselbe Verzeichnis. Nutzen Sie es, um den Proxy auf Ihrer eigenen Maschine auszuprobieren. Personen, die die Site von anderen Maschinen öffnen, brauchen ein normales Zertifikat.

## Variablen

In `~/okkey/.env` setzen Sie die Namen und Adressen. Beispiel:

```bash
PUBLIC_APP_URL=https://app.example.com
OKKEY_API_PUBLIC_URL=https://api.example.com
CORS_ORIGIN=https://app.example.com
WEBAUTHN_ORIGINS=https://app.example.com
WEBAUTHN_RP_ID=example.com
OKKEY_WEB_HOST=app.example.com
OKKEY_API_HOST=api.example.com
TRUSTED_PROXY_HOPS=1
```

`TRUSTED_PROXY_HOPS=1` ist erforderlich, weil nginx einen Hop zu `X-Forwarded-For` hinzufügt. Lassen Sie den API-Host-Port auf `127.0.0.1`. Wenn Sie `0.0.0.0` veröffentlichen, während `TRUSTED_PROXY_HOPS` größer als null ist, können Clients den Proxy umgehen.

Der Proxy erreicht die API im Compose-Netzwerk unter `api:4000`. Von außen hört die Web-App auf 443, und die API hört auf 443 unter ihrem eigenen Namen.

## Start

Aus dem Installationsverzeichnis:

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml -f proxy/docker-compose.proxy.yml \
  --env-file .env up -d --build proxy
```

Das Proxy-Image wird auf der Maschine gebaut. Es ist kein Image `ghcr.io/okkeyapp/*`, und cosign signiert es nicht. Die Signaturen von `api`, `web` und `worker` werden weiterhin bei der Installation geprüft.

Wenn der Projektname nicht `okkey` ist, verwenden Sie den Verzeichnisnamen in Kleinbuchstaben.

## So prüfen Sie

Auf einer Maschine mit OpenSSL 3.5 oder neuer, die die Gruppe `X25519MLKEM768` auflistet:

```bash
cd ~/okkey
./proxy/verify-tls.sh app.example.com 443
curl -fsSI https://app.example.com/
curl -fsS https://api.example.com/health
```

Das Skript erwartet die Gruppe `X25519MLKEM768` und eine Ablehnung von TLS 1.2 auf dem Hauptnamen. `/health` antwortet mit `"status": "ok"`. Ein Browser öffnet `https://app.example.com`.

Der API-Port auf dem Server selbst ist weiterhin `http://127.0.0.1:4000/health`.

## Nächste Schritte

- [Installationsschritte](./free.md)
- [E-Mail](./email.md)
- [Wenn die Installation stoppt](./troubleshooting.md)
- [Upgrade](../admin/upgrade.md)

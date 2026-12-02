---
title: Domein en TLS
sidebar_position: 4
plans: [free, enterprise]
---

# Domein en TLS

Deze pagina geldt voor Free en voor Enterprise. Beide draaien op uw machine met hetzelfde Compose-bestand.

De API-poort wordt alleen gepubliceerd op `127.0.0.1`. Een browser op diezelfde machine opent de webapp op `http://localhost:8080`. Een andere machine kan de API niet rechtstreeks bereiken. Een naam op het netwerk heeft de reverse proxy in `deploy/docker/proxy` nodig.

De proxy is nginx met OpenSSL 3.5 of nieuwer. De standaardlistener accepteert alleen TLS 1.3 en onderhandelt de hybride groep `X25519MLKEM768`. Dat is de post-quantum-sleuteluitwisseling op het pad tussen browser en proxy. Een client zonder die groep maakt geen verbinding met de hoofdnaam. Een aparte naam voor oudere clients staat uit. U zet die expliciet aan, op andere namen, en met een einddatum. De klassieke groep wordt niet aan de hoofdnaam toegevoegd.

Kopieer de map `proxy` uit release `v1.0.0-beta.4`. Hoe u een al geïnstalleerde proxy bijwerkt, staat onder [Proxy nginx](../admin/upgrade.md#proxy-nginx).

## Wat u voorbereidt

1. Twee DNS-namen voor deze machine, bijvoorbeeld `app.example.com` en `api.example.com`.
2. Een certificaat dat beide namen bevat. Bestanden: `fullchain.pem` en `privkey.pem`.
3. De hele map `proxy` naast `docker-compose.prod.yml`. Alleen de Compose-overlay is niet genoeg: de build gebruikt `proxy/nginx` en de certificaatmap.

Kopieer de map uit de release:

```bash
rm -rf /tmp/okkey-src
git clone --depth 1 --branch v1.0.0-beta.4 https://github.com/okkeyapp/okkey.git /tmp/okkey-src
cp -a /tmp/okkey-src/deploy/docker/proxy ~/okkey/proxy
```

Plaats het certificaat op `~/okkey/proxy/certs/fullchain.pem` en de sleutel op `~/okkey/proxy/certs/privkey.pem`.

`proxy/scripts/gen-self-signed.sh` schrijft een zelfondertekend certificaat naar dezelfde map. Gebruik het om de proxy op uw eigen machine te proberen. Mensen die de site vanaf andere machines openen, hebben een normaal certificaat nodig.

## Variabelen

In `~/okkey/.env` stelt u de namen en adressen in. Voorbeeld:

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

`TRUSTED_PROXY_HOPS=1` is vereist omdat nginx één hop aan `X-Forwarded-For` toevoegt. Laat de API-hostpoort op `127.0.0.1`. Als u `0.0.0.0` publiceert terwijl `TRUSTED_PROXY_HOPS` groter is dan nul, kunnen clients de proxy omzeilen.

De proxy bereikt de API op het Compose-netwerk op `api:4000`. Van buiten luistert de webapp op 443, en de API luistert op 443 onder de eigen naam.

## Starten

Vanuit de installatiemap:

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml -f proxy/docker-compose.proxy.yml \
  --env-file .env up -d --build proxy
```

Het proxy-image wordt op de machine gebouwd. Het is geen image `ghcr.io/okkeyapp/*`, en cosign ondertekent het niet. De handtekeningen van `api`, `web` en `worker` worden bij installatie nog steeds gecontroleerd.

Als de projectnaam niet `okkey` is, gebruikt u de mapnaam in kleine letters.

## Zo controleert u

Op een machine met OpenSSL 3.5 of nieuwer die de groep `X25519MLKEM768` vermeldt:

```bash
cd ~/okkey
./proxy/verify-tls.sh app.example.com 443
curl -fsSI https://app.example.com/
curl -fsS https://api.example.com/health
```

Het script verwacht de groep `X25519MLKEM768` en een afwijzing van TLS 1.2 op de hoofdnaam. `/health` antwoordt met `"status": "ok"`. Een browser opent `https://app.example.com`.

De API-poort op de server zelf blijft `http://127.0.0.1:4000/health`.

## Volgende stappen

- [Installatiestappen](./free.md)
- [E-mail](./email.md)
- [Als de installatie stopt](./troubleshooting.md)
- [Upgrade](../admin/upgrade.md)

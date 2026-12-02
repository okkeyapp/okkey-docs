---
title: Domaine et TLS
sidebar_position: 4
plans: [free, enterprise]
---

# Domaine et TLS

Cette page concerne Free et Enterprise. Les deux s'exécutent sur votre machine avec le même fichier Compose.

Le port de l'API n'est publié que sur `127.0.0.1`. Un navigateur sur cette même machine ouvre l'application web à `http://localhost:8080`. Une autre machine ne peut pas atteindre l'API directement. Un nom sur le réseau nécessite le reverse proxy dans `deploy/docker/proxy`.

Le proxy est nginx avec OpenSSL 3.5 ou plus récent. L'écouteur par défaut n'accepte que TLS 1.3 et négocie le groupe hybride `X25519MLKEM768`. C'est l'échange de clés post-quantique sur le chemin entre le navigateur et le proxy. Un client sans ce groupe ne se connecte pas au nom principal. Un nom séparé pour les clients plus anciens est désactivé. Vous l'activez explicitement, sur des noms différents, et avec une date de fin. Le groupe classique n'est pas ajouté au nom principal.

Copiez le répertoire `proxy` depuis la version `v1.0.0-beta.4`. Comment mettre à jour un proxy déjà installé est décrit dans [Proxy nginx](../admin/upgrade.md#proxy-nginx).

## Ce qu'il faut préparer

1. Deux noms DNS pour cette machine, par exemple `app.example.com` et `api.example.com`.
2. Un certificat qui inclut les deux noms. Fichiers : `fullchain.pem` et `privkey.pem`.
3. Tout le répertoire `proxy` à côté de `docker-compose.prod.yml`. Le overlay Compose seul ne suffit pas : le build utilise `proxy/nginx` et le répertoire des certificats.

Copiez le répertoire depuis la version :

```bash
rm -rf /tmp/okkey-src
git clone --depth 1 --branch v1.0.0-beta.4 https://github.com/okkeyapp/okkey.git /tmp/okkey-src
cp -a /tmp/okkey-src/deploy/docker/proxy ~/okkey/proxy
```

Placez le certificat dans `~/okkey/proxy/certs/fullchain.pem` et la clé dans `~/okkey/proxy/certs/privkey.pem`.

`proxy/scripts/gen-self-signed.sh` écrit un certificat auto-signé dans le même répertoire. Utilisez-le pour essayer le proxy sur votre propre machine. Les personnes qui ouvrent le site depuis d'autres machines ont besoin d'un certificat normal.

## Variables

Dans `~/okkey/.env`, définissez les noms et adresses. Exemple :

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

`TRUSTED_PROXY_HOPS=1` est requis parce que nginx ajoute un hop à `X-Forwarded-For`. Laissez le port hôte de l'API sur `127.0.0.1`. Publier `0.0.0.0` alors que `TRUSTED_PROXY_HOPS` est supérieur à zéro permet aux clients de contourner le proxy.

Le proxy atteint l'API sur le réseau Compose à `api:4000`. Depuis l'extérieur, l'application web écoute sur 443, et l'API écoute sur 443 sous son propre nom.

## Démarrage

Depuis le répertoire d'installation :

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml -f proxy/docker-compose.proxy.yml \
  --env-file .env up -d --build proxy
```

L'image du proxy est construite sur la machine. Ce n'est pas une image `ghcr.io/okkeyapp/*`, et cosign ne la signe pas. Les signatures de `api`, `web` et `worker` sont toujours vérifiées à l'installation.

Si le nom du projet n'est pas `okkey`, utilisez le nom du répertoire en minuscules.

## Comment vérifier

Sur une machine avec OpenSSL 3.5 ou plus récent qui liste le groupe `X25519MLKEM768` :

```bash
cd ~/okkey
./proxy/verify-tls.sh app.example.com 443
curl -fsSI https://app.example.com/
curl -fsS https://api.example.com/health
```

Le script attend le groupe `X25519MLKEM768` et un rejet de TLS 1.2 sur le nom principal. `/health` répond `"status": "ok"`. Un navigateur ouvre `https://app.example.com`.

Le port de l'API sur le serveur lui-même reste `http://127.0.0.1:4000/health`.

## Étapes suivantes

- [Étapes d'installation](./free.md)
- [E-mail](./email.md)
- [Si l'installation s'arrête](./troubleshooting.md)
- [Mise à niveau](../admin/upgrade.md)

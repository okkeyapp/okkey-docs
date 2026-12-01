---
title: Étapes d'installation
sidebar_position: 3
plans: [free, enterprise]
---

# Étapes d'installation

Installez Okkey avec une seule commande. Vous n'avez pas besoin de cloner le dépôt.

Seul Docker Compose est pris en charge. Kubernetes et Helm sont prévus et ne font pas partie de v1.0.0.

Les fichiers d'installation viennent de la version `v1.0.0-beta.2`, et les images utilisent le tag `1.0.0-beta.2`. Le script vérifie les signatures des images avec cosign. La vérification est activée par défaut.

Les commandes ci-dessous restent figées sur `v1.0.0-beta.2`. C'est ainsi que cette page d'installation est écrite aujourd'hui.

L'installation s'exécute sur Free. Un collaborateur Okkey active Enterprise. Voir [Enterprise](./enterprise.md) et [Forfaits](../plans.md).

## Avant de commencer

Vous avez besoin des programmes de [Exigences](./requirements.md) : Docker Engine 28 ou plus récent, le plugin Compose, `curl`, `bash` et cosign.

`OKKEY_SALES_EMAIL` est requis. Okkey envoie les demandes de changement de forfait à cette adresse. Il n'y a pas d'adresse intégrée.

- Si le script a un terminal, il demande `OKKEY_SALES_EMAIL:` et attend que l'adresse ressemble à un e-mail : un `@`, un point dans le domaine, pas d'espaces.
- Si vous lancez le script par un pipe et qu'il n'y a pas de terminal, l'installation s'arrête. Passez l'adresse à droite de `|`.

Placez les variables à droite de `|`. `OKKEY_SALES_EMAIL=… curl … | bash` ne passe pas la variable au script.

## Installation

```bash
curl -fsSL https://raw.githubusercontent.com/okkeyapp/okkey/v1.0.0-beta.2/deploy/docker/install.sh \
  | OKKEY_REF=v1.0.0-beta.2 OKKEY_IMAGE_TAG=1.0.0-beta.2 OKKEY_SALES_EMAIL=you@example.com bash
```

Remplacez `you@example.com` par votre adresse. Si un terminal est attaché et que vous omettez la variable, le script la demande.

Le répertoire d'installation est `~/okkey`. Le nom du projet Compose est le nom du répertoire en minuscules. Pour `~/okkey`, ce nom est `okkey`.

Le script effectue quatre étapes :

1. Vérifie `OKKEY_SALES_EMAIL` avant de réécrire des fichiers.
2. Crée le répertoire et télécharge `docker-compose.prod.yml` et `.env.example`.
3. Lors d'une première exécution, écrit les secrets et mots de passe dans `.env`, puis enregistre l'adresse de demande.
4. Tire les images, vérifie les signatures de `api`, `web` et `worker`, et démarre la pile.

Après le démarrage, le script affiche l'adresse web. La valeur par défaut est `http://localhost:8080`. La vérification de l'API sur la même machine est `http://127.0.0.1:4000/health`. Le corps contient `"status": "ok"`. Ce port d'API n'est pas ouvert depuis une autre machine.

## Ce que contient `.env`, et ce qu'il faut conserver

`~/okkey/.env` est créé une fois. Une exécution ultérieure du script ne l'écrase pas et ne change pas `OKKEY_IMAGE_TAG` à l'intérieur.

Lors d'une première installation, le script écrit :

| Variable | Pourquoi vous la conservez |
| --- | --- |
| `POSTGRES_PASSWORD` | Le mot de passe de la base de données. Postgres ne l'applique que lors de la première création du volume. Un nouveau mot de passe n'ouvre pas les anciennes données. |
| `SESSION_SECRET` | Les sessions et le secret du second facteur. Un nouveau secret ne peut pas ouvrir les valeurs scellées avec l'ancien. |
| `JWT_SECRET` | Accepté comme autre nom pour le même secret de session. |
| `EMAIL_DEAD_LETTER_SEAL_KEY` | Scelle le courrier qui portait un code et n'a pas pu être envoyé. Si la clé manque, `SESSION_SECRET` est utilisé. |
| `MINIO_ROOT_PASSWORD` | Le mot de passe du stockage de fichiers. |
| `OKKEY_SALES_EMAIL` | Où une demande de forfait est envoyée. Sans elle, l'API ne démarre pas. |
| `OKKEY_UPDATE_AGENT_TOKEN` | Le script le crée lorsque le champ est vide. |

Le fichier conserve aussi `OKKEY_IMAGE_TAG=1.0.0-beta.2`, `PUBLIC_APP_URL`, `OKKEY_API_PUBLIC_URL`, les paramètres de connexion par clé d'appareil, et la politique de chiffrement. Laissez cette politique telle qu'écrite. Seul le profil 2 est autorisé :

```text
DEPLOY_ENV=dev
CRYPTO_ALLOWED_PROFILE_VERSIONS=2
CRYPTO_ROLLOUT_MODE=compat
```

Les nouvelles inscriptions utilisent KDF v2. Un autre profil peut faire échouer l'inscription.

Copiez `.env` en lieu sûr avec la copie des données. Comment faire est sur [Sauvegarde et restauration](../admin/backup-restore.md).

:::warning
Le mot de passe de la base de données est appliqué lors de la première création des données. Si vous supprimez `.env` et relancez l'installateur alors que le volume Postgres existe encore, le script s'arrête et n'écrit pas de nouveau mot de passe. Remettez l'ancien `.env`. Effacer les volumes (`OKKEY_RESET_VOLUMES=1`) supprime la base de données, les sessions et les fichiers.
:::

Variables utiles de l'installateur :

| Variable | Signification |
| --- | --- |
| `OKKEY_REF` | Référence Git des fichiers d'installation. Pour cette version : `v1.0.0-beta.2`. |
| `OKKEY_IMAGE_TAG` | Tag d'image écrit dans un `.env` neuf. Pour cette version : `1.0.0-beta.2`. |
| `OKKEY_SALES_EMAIL` | Boîte de réception pour les demandes de forfait. Requis. |
| `OKKEY_INSTALL_DIR` | Répertoire. Par défaut `~/okkey`. |
| `WEB_PORT` / `API_PORT` | Ports hôte. Par défaut `8080` et `4000`. Si vous ne définissez que ceux-ci, le script écrit les mêmes ports dans les URL publiques. |
| `OKKEY_RESET_VOLUMES=1` | Supprime les données de base, de session et de fichiers avant le démarrage. |

## Images et vérification cosign

Images : `ghcr.io/okkeyapp/api`, `ghcr.io/okkeyapp/web` et `ghcr.io/okkeyapp/worker`. Vous pouvez les tirer sans vous connecter au registre. Le tag pour cette version est `1.0.0-beta.2`. Les installations n'utilisent pas le tag flottant `latest`.

Avant le démarrage, le script vérifie la signature cosign du digest tiré de `api`, `worker` et `web`. La signature est sans clé, depuis GitHub Actions, émetteur `https://token.actions.githubusercontent.com`. Postgres, Redis et MinIO ne sont pas couverts par cette vérification.

Pour vérifier une image après l'avoir tirée :

```bash
digest="$(docker image inspect --format '{{index .RepoDigests 0}}' ghcr.io/okkeyapp/api:1.0.0-beta.2)"
cosign verify \
  --certificate-identity-regexp '^https://github\.com/okkeyapp/okkey/\.github/workflows/publish-images\.yml@refs/(?:heads/dev|tags/v[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?)$' \
  --certificate-oidc-issuer 'https://token.actions.githubusercontent.com' \
  "$digest"
```

Répétez pour `ghcr.io/okkeyapp/worker:1.0.0-beta.2` et `ghcr.io/okkeyapp/web:1.0.0-beta.2`.

## Installation manuelle

1. Téléchargez les fichiers pour la version `v1.0.0-beta.2`.

```bash
mkdir -p ~/okkey && cd ~/okkey
curl -fsSL -O "https://raw.githubusercontent.com/okkeyapp/okkey/v1.0.0-beta.2/deploy/docker/docker-compose.prod.yml"
curl -fsSL -O "https://raw.githubusercontent.com/okkeyapp/okkey/v1.0.0-beta.2/deploy/docker/.env.example"
cp .env.example .env
```

2. Dans `.env`, remplacez les mots de passe et secrets. Laissez `OKKEY_IMAGE_TAG=1.0.0-beta.2`. Définissez un vrai `OKKEY_SALES_EMAIL`. Pour un site HTTPS, définissez `PUBLIC_APP_URL`, `OKKEY_API_PUBLIC_URL`, `CORS_ORIGIN`, `WEBAUTHN_ORIGINS` et `WEBAUTHN_RP_ID`. Laissez le profil de chiffrement comme dans l'exemple : `2` uniquement.
3. Tirez les images et vérifiez les signatures avec la commande ci-dessus. Puis démarrez les conteneurs.

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env pull
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

Pour l'accès depuis d'autres machines, placez le [proxy](./domain-tls.md) devant. L'installation elle-même n'active pas HTTPS. Le port de l'API reste sur `127.0.0.1`.

## Assistant de première exécution

Après l'installation, un assistant de configuration s'ouvre. À l'étape "Serveur", vous renseignez "URL publique de l'application" - elle est nécessaire pour la messagerie, les invitations et la licence (la même adresse que `PUBLIC_APP_URL`). Il n'y a pas d'inscription ouverte : les nouvelles personnes rejoignent uniquement sur invitation.

## Première connexion sans messagerie

Tant que la base de données n'a pas d'utilisateurs, le premier compte est créé sans message. Ouvrez l'adresse affichée par l'installateur.

1. Sur "Bienvenue sur Okkey", saisissez un e-mail et choisissez "Se connecter".
2. Ce premier compte n'a pas besoin de code. "S'inscrire avec Okkey" s'ouvre.
3. Continuez avec [Première configuration](../getting-started/first-setup.md).

Tant que la messagerie n'est pas configurée sur ce serveur, le code de confirmation est dans les journaux du worker. Exécutez :

```bash
docker compose logs worker
```

Ou connectez-vous avec votre mot de passe principal. La messagerie ne devient active qu'après un message de test réussi dans Paramètres, Messagerie. À quoi cela ressemble est sur [E-mail](./email.md).

## Comment vérifier

Sur la même machine :

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps
curl -fsS http://127.0.0.1:4000/health
```

Dans `ps`, `api`, `web` et `worker` tournent, et `api` est healthy. Le corps de `/health` contient `"status": "ok"` et `"service": "okkey-api"`. Un navigateur sur cette machine ouvre `http://localhost:8080`, sauf si vous avez changé le port.

## Étapes suivantes

- [Domaine et TLS](./domain-tls.md)
- [E-mail](./email.md)
- [Première configuration](../getting-started/first-setup.md)
- [Si l'installation s'arrête](./troubleshooting.md)
- [Sauvegarde et restauration](../admin/backup-restore.md)
- [Forfaits](../plans.md)

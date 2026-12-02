---
title: Si l'installation s'arrête
sidebar_position: 7
plans: [free, enterprise]
---

# Si l'installation s'arrête

Cette page concerne Free et Enterprise. Les commandes supposent le répertoire `~/okkey` et le projet Compose `okkey`. Si le répertoire est différent, utilisez son chemin et son nom en minuscules.

## Pas d'adresse pour les demandes de forfait

Le script s'arrête et indique que `OKKEY_SALES_EMAIL` est requis. Cela arrive lorsque vous lancez l'installation par un pipe et qu'il n'y a ni terminal ni variable à droite de `|`.

Relancez-le et passez l'adresse à droite :

```bash
curl -fsSL https://raw.githubusercontent.com/okkeyapp/okkey/v1.0.0-beta.2/deploy/docker/install.sh \
  | OKKEY_REF=v1.0.0-beta.2 OKKEY_IMAGE_TAG=1.0.0-beta.2 OKKEY_SALES_EMAIL=you@example.com bash
```

Une adresse avec un espace, sans `@`, ou sans point dans le domaine est rejetée. La vérification s'exécute avant l'écriture des fichiers : une mauvaise adresse ne réécrit pas une installation déjà en place.

Si l'API ne démarre pas et que le journal contient `OKKEY_SALES_EMAIL is required`, le champ dans `.env` est vide. Écrivez l'adresse et redémarrez la pile.

## Les variables n'ont pas atteint le script

`OKKEY_REF=v1.0.0-beta.2 curl … | bash` ne passe pas la variable à `bash`. Placez-les à droite de `|`, comme dans la commande ci-dessus. Sinon le script peut télécharger des fichiers depuis la mauvaise référence.

## Pas de Docker Compose ou pas de cosign

`docker compose plugin is required` - installez le plugin Compose et vérifiez `docker compose version`.

`cosign is not installed` - installez [cosign](https://docs.sigstore.dev/cosign/system_config/installation/) et relancez le script. L'installation ne continue pas sans la vérification des signatures.

`cosign verify failed` - la signature de l'image tirée ne correspondait pas. Vérifiez que `OKKEY_IMAGE_TAG` est publié, et tirez les images à nouveau. La vérification manuelle est sur [Étapes d'installation](./free.md).

`docker compose pull failed` - le tag n'est pas dans GHCR (`ghcr.io/okkeyapp/api`, `web`, `worker`). Le tag de cette page est `1.0.0-beta.2`.

## L'API ne devient pas healthy

Le script attend que le conteneur `api` soit healthy, puis affiche la fin de son journal. Une cause fréquente est un mot de passe de base de données qui ne correspond pas au volume.

Postgres applique `POSTGRES_PASSWORD` uniquement lors de la première création du volume. Si vous avez supprimé `.env` et que l'installateur écrirait un nouveau mot de passe alors que le volume `okkey_okkey-postgres` existe encore, le script s'arrête avant d'écrire ce mot de passe. Avec un mot de passe déjà incorrect, le journal de l'API peut afficher `password authentication failed for user "okkey"`.

Remettez le précédent `.env` avec le même `POSTGRES_PASSWORD`. Effacer les volumes supprime les données :

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env down -v
```

Après `down -v` vous pouvez relancer l'installation. La base de données, les sessions et les fichiers sont partis.

## L'application web s'ouvre, mais pas depuis une autre machine

L'API n'écoute que sur `127.0.0.1`. `http://<server>:4000` depuis une autre machine ne répond pas. Pour un accès par nom, configurez un [domaine et TLS](./domain-tls.md). Ne publiez pas l'API sur `0.0.0.0` lorsque `TRUSTED_PROXY_HOPS` est supérieur à zéro.

Si le proxy indique que `/etc/nginx/certs/fullchain.pem` ou `privkey.pem` est manquant, placez les deux fichiers dans `~/okkey/proxy/certs/`.

## L'inscription parle du profil de chiffrement

`.env` doit conserver `DEPLOY_ENV=dev`, `CRYPTO_ALLOWED_PROFILE_VERSIONS=2` et `CRYPTO_ROLLOUT_MODE=compat`. Le profil `1` est refusé au démarrage. Actualisez `docker-compose.prod.yml` depuis le tag `v1.0.0-beta.2` si le fichier est ancien et code en dur un autre environnement, puis recréez `api` et `worker` :

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d --force-recreate api worker
```

## Le code de configuration est bloqué

Après 10 mauvaises tentatives, le code à usage unique sur `/setup` est bloqué. Redémarrez le service API pour le débloquer. Sur une installation normale, le même code d'installation fonctionne à nouveau après le redémarrage : son empreinte est conservée dans le fichier `.env`. Un nouveau code n'apparaît dans les journaux de l'API que si cette empreinte est absente de `.env`. Voir [Première configuration](../getting-started/first-setup.md).

## Le code de connexion n'est pas dans la boîte de réception

Tant que la messagerie n'est pas configurée sur ce serveur, le code de confirmation est dans les journaux du worker. Exécutez `docker compose logs worker`. Ou connectez-vous avec votre mot de passe principal. Comment activer SMTP est sur [E-mail](./email.md).

Lorsque la messagerie est déjà active et que le message manque encore, vérifiez le worker. Les messages de l'API attendent dans la file tant qu'il est arrêté.

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps
```

`worker` doit être en cours d'exécution. Si le répertoire n'est pas `~/okkey`, utilisez le nom du répertoire en minuscules à la place de `okkey`.

## Comment vérifier que tout est de nouveau opérationnel

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps
curl -fsS http://127.0.0.1:4000/health
```

Le corps contient `"status": "ok"`. L'application web s'ouvre à `PUBLIC_APP_URL` depuis `.env`.

## Étapes suivantes

- [Étapes d'installation](./free.md)
- [Exigences](./requirements.md)
- [Domaine et TLS](./domain-tls.md)
- [E-mail](./email.md)
- [Sauvegarde et restauration](../admin/backup-restore.md)

---
title: Mise à niveau
sidebar_position: 3
plans: [free, enterprise]
---

# Mise à niveau

Une mise à niveau est la même sur Free et sur Enterprise. Pour Okkey (core) vous pouvez utiliser la fenêtre Mise à jour système, un package hors ligne, ou un changement manuel de tag d'image dans Docker Compose. Pour le module Enterprise - un flux en ligne séparé dans la même fenêtre, un package hors ligne et Compose comme décrit ci-dessous.

Conservez `~/okkey/.env` et les volumes Docker. Relancer l'installateur ne change pas `OKKEY_IMAGE_TAG` dans un `.env` existant. Modifiez le tag vous-même.

Les commandes ci-dessous partent du répertoire `~/okkey` et du projet `okkey`. Pour un autre répertoire d'installation, faites `cd` vers celui-ci (stocké dans `.env` comme `OKKEY_HOST_INSTALL_DIR`) et passez son nom en minuscules à `-p` (stocké dans `.env` comme `OKKEY_COMPOSE_PROJECT`).

## Flux de mise à jour {#update-feeds}

**Okkey (core).** Le flux est publié dans les GitHub Releases du dépôt public [okkeyapp/okkey](https://github.com/okkeyapp/okkey/releases). Une release publique inclut `feed.json` et le package `okkey-<version>.okpkg`. Par défaut la fenêtre lit `https://github.com/okkeyapp/okkey/releases/latest/download/feed.json`. Un `OKKEY_UPDATE_CORE_FEED_URL` vide signifie ce flux. Le nom précédent du même réglage est `OKKEY_UPDATE_FEED_URL`. Les mises à jour du cœur d'Okkey ne dépendent pas d'une licence et restent disponibles après la fin de l'abonnement aux mises à jour Enterprise.

**Enterprise.** Les mises à jour Enterprise en ligne sont disponibles jusqu'à la date de fin des mises à jour indiquée dans Changer de forfait. Ce qui se passe après la fin de l'abonnement est décrit sur [Forfaits](../plans.md#when-the-enterprise-license-ends). La fenêtre lit le flux Enterprise séparément du flux core. Réglez l'adresse dans `OKKEY_UPDATE_ENTERPRISE_FEED_URL`. Vide signifie ne pas vérifier le flux Enterprise. La variable est utilisée quand le module Enterprise est installé.

Seule une redirection du flux vers la même origine (schéma, hôte et port) est autorisée, et pas de https vers http. Une redirection vers une autre origine arrête la requête. L'URL du package peut pointer vers un autre hôte (par exemple un CDN) : le package est téléchargé depuis là.

Que faire en tant qu'administrateur : pointez l'URL du flux vers l'adresse finale ou gardez les redirections sur la même origine en https, ou mettez à jour avec [Docker Compose](#steps) ou un package hors ligne. Pour les erreurs d'identifiants ou de licence, contactez Okkey ou téléversez un nouveau fichier de licence dans "Changer de forfait".

Dans la fenêtre Mise à jour système la ligne s'appelle "Okkey". Une ligne "Enterprise" apparaît quand le module est installé. L'écran complet est dans [La fenêtre dans l'app](#the-window-in-the-app).

## Étapes avec Docker Compose {#steps}

### Okkey (core)

1. Sauvegardez la base, le volume MinIO et `.env`. Voir [Sauvegarde et restauration](./backup-restore.md).
2. Dans `~/okkey/.env`, réglez `OKKEY_IMAGE_TAG` sur `<tag>`.
3. Rafraîchissez le fichier Compose depuis le tag git `v<tag>`, puis tirez.

```bash
cd ~/okkey
curl -fsSL -o docker-compose.prod.yml \
  "https://get.okkey.io/v<tag>/deploy/docker/docker-compose.prod.yml"
docker compose -p okkey -f docker-compose.prod.yml --env-file .env pull
```

Vérifiez `api`, `worker` et `web` avec la commande cosign dans [Versions et releases](#versions-and-releases). Puis démarrez :

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

Sur cette machine, ouvrez `http://127.0.0.1:4000/health`.

`OKKEY_RESET_VOLUMES=1` supprime les données Postgres, Redis et MinIO. Ne le réglez pas pendant une mise à niveau.

Pour la release à laquelle cette page d'installation est épinglée, `<tag>` est `1.0.0-beta.5` et le tag git est `v1.0.0-beta.5`.

### Enterprise

Vous pouvez aussi mettre à jour Enterprise avec Docker Compose.

Le `docker-compose.prod.yml` public d'okkey conserve les mêmes services `api`, `web`, `worker` et `update-agent`. Le module Enterprise remplace les images `api`, `web` et `worker` via `OKKEY_API_IMAGE`, `OKKEY_WEB_IMAGE` et `OKKEY_WORKER_IMAGE`. Le service `update-agent` prend aussi son image depuis `OKKEY_API_IMAGE`. Le tag vient de `OKKEY_ENTERPRISE_IMAGE_TAG`, ou de `OKKEY_IMAGE_TAG` quand celui-ci est vide. Les noms `enterprise-api`, `enterprise-web` et `enterprise-worker` n'apparaissent que comme clés dans un package hors ligne Enterprise ; il n'y a pas de services Compose séparés avec ces noms. Le service `update-agent` travaille avec le répertoire d'installation Okkey sur l'hôte (`OKKEY_HOST_INSTALL_DIR` dans `.env`, défaut `~/okkey`), où vivent le fichier Compose et `.env`. Ce répertoire est monté dans l'agent : conservez-y `.env` avec les clés de vérification de confiance, ainsi que les matériaux cosign dans `cosign-offline` pour une installation isolée.

Quand le module est déjà installé :

1. Faites une [sauvegarde](./backup-restore.md).
2. Dans `.env`, réglez le nouveau `OKKEY_ENTERPRISE_IMAGE_TAG` et, si besoin, les noms d'images laissés par l'employé Okkey qui a activé le forfait (`OKKEY_API_IMAGE`, `OKKEY_WEB_IMAGE`, `OKKEY_WORKER_IMAGE`).
3. Rafraîchissez le fichier Compose depuis le tag git `v<tag>`, tirez les images, vérifiez la signature cosign, puis redémarrez la pile :

```bash
cd ~/okkey
curl -fsSL -o docker-compose.prod.yml \
  "https://get.okkey.io/v<tag>/deploy/docker/docker-compose.prod.yml"
docker compose -p okkey -f docker-compose.prod.yml --env-file .env pull
```

Vérifiez les images Enterprise avec cosign en utilisant la commande dans [Versions et releases](#versions-and-releases). Puis démarrez :

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d
```

Un package ou une image Enterprise a besoin d'un Okkey assez récent. Mettez d'abord à jour le core quand l'installation le demande.

## Proxy nginx {#proxy-nginx}

À partir de 1.0.0-beta.4 l'image proxy utilise nginx 1.30.8. Cela corrige CVE-2026-123007 et CVE-2026-123633 (HTTP/2, exécution de code à distance). Tirer les images core (`api`, `web`, `worker`) avec `docker compose pull` ne met pas à jour le proxy : l'image proxy est construite sur votre machine.

Si vous faites tourner le proxy Okkey, mettez à jour vers 1.0.0-beta.5 : copiez le répertoire `proxy` depuis le tag git `v1.0.0-beta.5` et reconstruisez l'image. Conservez les fichiers de certificat dans `~/okkey/proxy/certs`.

```bash
rm -rf /tmp/okkey-src
git clone --depth 1 --branch v1.0.0-beta.5 https://github.com/okkeyapp/okkey.git /tmp/okkey-src
cp -a /tmp/okkey-src/deploy/docker/proxy/. ~/okkey/proxy/
```

Puis, depuis le répertoire d'installation :

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml -f proxy/docker-compose.proxy.yml \
  --env-file .env up -d --build proxy
```

Si le nom du projet n'est pas `okkey`, utilisez le nom du répertoire en minuscules. Si vous placez votre propre nginx devant Okkey avec HTTP/2 activé, mettez-le à jour vers nginx 1.30.7+ ou 1.31.9+. Avis officiels nginx : [nginx.org/en/security_advisories.html](https://nginx.org/en/security_advisories.html).

## Ce que fait l'API au démarrage

Au démarrage, l'API et le worker appliquent les fichiers SQL dans `services/api/migrations` dans l'ordre et enregistrent chaque nom de fichier dans `schema_migrations`. Les deux processus prennent le même verrou advisory Postgres, donc un démarrage ensemble n'applique pas un fichier deux fois.

Une base créée par v1.0.0-beta.1 n'a pas de table `schema_migrations`. Cette release a appliqué les fichiers `0001`-`0034` avec `psql`. Au premier démarrage avec le migrateur, l'API reconnaît ce schéma, enregistre `0001`-`0034` comme déjà appliqués, et n'exécute que les fichiers après `0034`. Elle ne marque pas chaque fichier comme appliqué. Une base qui ne correspond à aucun point de contrôle connu est refusée. Le processus ne saute pas le SQL.

Ce chemin de démarrage n'a pas de scripts qui annuleraient une migration déjà enregistrée. Faites une [sauvegarde](./backup-restore.md) avant de mettre à niveau. Le retour aux anciennes données est dans [Retour en arrière](./rollback.md).

## La fenêtre dans l'app {#the-window-in-the-app}

La fenêtre n'existe que sur self-hosted, sur Free et sur Enterprise. Quiconque est connecté peut l'ouvrir. Le bas de la barre latérale montre la version, par exemple `v1.0.0-beta.5`. Quand le serveur connaît le commit à partir duquel le core a été construit, les 8 premiers caractères de son SHA suivent entre parenthèses : `v1.0.0-beta.5 (2bf668f3)`. Le SHA complet n'est que dans l'attribut `data-commit-sha`. Quand la version est un SHA de commit nu, la barre latérale montre `v0.0.0-dev` suivi du SHA court entre parenthèses, par exemple `v0.0.0-dev (2bf668f3)`. L'adresse est `?popup=systemUpdate`.

Tant que le flux a une version plus récente que celle déjà ouverte dans cette fenêtre, l'icône de version change. Un lecteur d'écran entend aussi "Mise à jour disponible". Dans la barre latérale repliée l'icône reste et le texte de version est masqué. Ouvrir la fenêtre efface cet état pour les versions qu'elle montre.

Le titre est "Mise à jour système". Le texte est : "Consultez les mises à jour du flux en ligne, ou téléversez un package hors ligne pour l’appliquer après une vérification réussie." "Fermer" ne peut pas être utilisé pendant qu'une mise à jour tourne.

La fenêtre est partagée entre mise à jour en ligne et téléversement de package hors ligne. Après une vérification locale réussie, un package hors ligne commence à s'appliquer automatiquement. La ligne "Okkey" montre la version actuelle et, quand l'installation rapporte le commit du core, le SHA court du core entre parenthèses : "Version actuelle 1.0.0-beta.5 (6e6ee86a)". Quand le module Enterprise est installé, la ligne "Enterprise" fait de même pour la version Enterprise et le SHA court Enterprise. Le SHA court fait toujours 8 caractères, comme sur le bouton de version de la barre latérale. La ligne "Okkey" et le bouton de la barre latérale n'affichent pas le SHA Enterprise.

Pour Okkey dans cette release la fenêtre couvre le flux en ligne core et un package hors ligne core. Pour Enterprise la fenêtre lit un flux en ligne séparé quand `OKKEY_UPDATE_ENTERPRISE_FEED_URL` est défini ; [Compose](#steps) et un package hors ligne restent disponibles.

L'agent de mise à jour travaille avec le répertoire d'installation Okkey sur l'hôte - le répertoire qui contient `docker-compose.prod.yml` et `.env` (défaut `~/okkey` ; `.env` stocke le chemin hôte dans `OKKEY_HOST_INSTALL_DIR` et le nom du projet dans `OKKEY_COMPOSE_PROJECT`). Ce répertoire est monté dans le service `update-agent`, donc conservez-y `.env` avec les clés de vérification de confiance, ainsi que les matériaux cosign dans `cosign-offline` pour une installation isolée. Les packages hors ligne (`.okpkg`, `.okbundle`) sont téléversés via la fenêtre "Mise à jour système" depuis n'importe quel chemin.

### Mise à jour en ligne

Le bloc est "Mise à jour en ligne".

Si les vérifications réseau sont désactivées (`OKKEY_UPDATE_ISOLATED=true`), le bloc "Mise à jour en ligne" indique : "Les mises à jour en ligne sont désactivées par l’administrateur du serveur. Utilisez un package hors ligne ci-dessous." Les lignes "Okkey" et, quand le module est installé, "Enterprise" restent : on y voit la version actuelle et le SHA court. Il n'y a pas de boutons "Mettre à jour" ni "Ignorer" dans ce mode. Les détails sont dans [Mode isolé](#isolated-mode).

Sinon la fenêtre montre une ligne "Okkey". Une ligne "Enterprise" est présente quand le module Enterprise est installé : elle montre la version actuelle et un SHA court quand l'installation en rapporte un.

Pour Okkey une ligne dit "Version actuelle {'{version}'}". Quand l'API connaît le commit, un SHA court est ajouté à la version. Quand le flux core a quelque chose de plus récent, elle dit aussi "Nouvelle version {'{version}'}", un court résumé de release, et un lien "Notes de version" quand la release a une adresse `http` ou `https`. Quand rien n'est plus récent : "À jour". Quand le flux core n'a pas pu être lu : "Okkey n'a pas pu être vérifié."

Une liste vide avec un flux core configuré dit : "Cette instance est à jour." Sans flux : "Aucun flux n’est configuré. Vous pouvez toujours téléverser un package hors ligne ci-dessous." Un flux illisible dit : "Le flux de mise à jour n’a pas pu être lu. Rien n’a été appliqué."

Comment les flux core et Enterprise sont réglés est dans [Flux de mise à jour](#update-feeds).

Seul un propriétaire de l'espace de travail peut appliquer une mise à jour du flux core. Tous les autres voient : "Seul un propriétaire de l’espace de travail peut appliquer une mise à jour." Ils n'ont pas de boutons "Mettre à jour".

Quand le flux core a quelque chose à installer, le propriétaire voit "Ignorer" et "Mettre à jour" à droite. La ligne Okkey a son propre bouton "Mettre à jour Okkey".

"Ignorer" masque ces versions jusqu'à ce que le flux en propose une plus récente. Pour le propriétaire, le masquage s'applique à l'installation. Pour les autres, il reste dans ce navigateur.

Pendant le téléchargement du package : "Téléchargement du package…". Puis "Vérification de la signature du package…" et "Application de la mise à jour…". Le résultat :

- Okkey seulement : "Mise à jour appliquée. Okkey redémarre sur {'{version}'}."
- Enterprise seulement : "Mise à jour appliquée. Enterprise {'{version}'} installé."
- Les deux : "Okkey {'{core}'} et Enterprise {'{enterprise}'} ont été appliqués."
- Package partiel (Okkey appliqué, Enterprise non) : "Okkey {'{core}'} a été appliqué. Enterprise est resté sur la version précédente. Réessayez la mise à jour Enterprise." En dessous : "Okkey a été appliqué. Enterprise n’a pas été appliqué et a été annulé." Le bouton est "Réessayer la mise à jour Enterprise".
- Un échec complet : "La mise à jour a échoué. Cette instance est toujours sur la version précédente."

Sous un message d'échec, la même phrase ou une plus précise :

| Ce que vous voyez | Ce que cela signifie |
| --- | --- |
| "Le package n’a pas de signature, il n’a donc pas été appliqué." | Le package n'a pas de signature. |
| "La signature du package n’est pas valide, il n’a donc pas été appliqué." | La signature n'a pas correspondu. |
| "La vérification de la signature a été interrompue, le package n’a donc pas été appliqué." | La vérification s'est arrêtée. |
| "Aucune clé publique de confiance n’est configurée, le package n’a donc pas été appliqué." | Il n'y a pas de clé que la fenêtre puisse utiliser pour vérifier le package. Pour Okkey, si `OKKEY_UPDATE_TRUSTED_PUBLIC_KEY` est vide, la clé intégrée est utilisée. Pour Enterprise c'est `OKKEY_UPDATE_ENTERPRISE_TRUSTED_PUBLIC_KEY` dans `.env`. |
| "L’agent de mise à jour n’est pas disponible. Rien n’a été appliqué." | Le service qui installe le package n'a pas répondu. |
| "La signature du package Enterprise a été vérifiée, mais cette installation ne peut pas appliquer le module Enterprise. Okkey n’a pas été modifié." | Il n'y a nulle part où installer le package Enterprise sur cette instance. |
| "Mettez d’abord à jour le core. Ce package Enterprise nécessite un core plus récent, rien n’a donc été modifié." | Le package Enterprise est plus récent que l'Okkey installé. |
| "Okkey a été appliqué. Enterprise n’a pas été appliqué et a été annulé." | L'archive combinée a installé Okkey, et Enterprise a été annulé. |
| "Le flux de mise à jour a redirigé vers un autre hôte, la requête a donc été arrêtée. Rien n’a été appliqué." | Le flux est parti vers une autre origine, ou de https vers http. Pointez l'URL du flux vers l'adresse finale, gardez les redirections sur la même origine en https, ou mettez à jour avec Compose ou un package hors ligne. |
| "Le flux de mise à jour a trop redirigé. Rien n’a été appliqué." | La chaîne de redirections du flux était trop longue. Simplifiez l'URL du flux ou mettez à jour avec Compose ou un package hors ligne. |
| "Le flux de mise à jour a rejeté les identifiants de cette installation. Rien n’a été appliqué." | Le flux a rejeté cette installation. Contactez Okkey ou téléversez un nouveau fichier de licence dans "Changer de forfait". |
| "Le téléchargement du package a redirigé vers un autre hôte, la requête a donc été arrêtée. Rien n’a été appliqué." | Le téléchargement du package est parti vers un autre hôte et a été arrêté. L'URL du package dans le flux peut déjà pointer vers un autre hôte (CDN) ; une redirection supplémentaire pendant le téléchargement n'est pas autorisée. Pointez l'URL du package vers l'hôte final ou mettez à jour avec Compose ou un package hors ligne. |
| "Le téléchargement du package a trop redirigé. Rien n’a été appliqué." | La chaîne de redirections lors du téléchargement du package était trop longue. Simplifiez l'URL du package ou mettez à jour avec Compose ou un package hors ligne. |
| "Le package n’a pas pu être téléchargé depuis son hôte. Rien n’a été appliqué." | Le package n'a pas pu être téléchargé depuis son hôte. Vérifiez que l'hôte du package est joignable, ou mettez à jour avec Compose ou un package hors ligne. |
| "La licence Enterprise a expiré." | La période des mises à jour Enterprise est terminée. Pour recevoir les mises à jour Enterprise, renouvelez l'abonnement et installez une nouvelle licence dans Changer de forfait. Les mises à jour du cœur d'Okkey restent disponibles. |
| "Le package hors ligne dépasse la taille autorisée." | Un package dont l'archive zip dépasse 1 000 000 octets. |
| "La mise à jour a échoué. Cette instance est toujours sur la version précédente." | L'application s'est arrêtée. |

Le chemin tag d'image ci-dessus est celui décrit pour Docker Compose. La fenêtre ne remplace pas une sauvegarde de base avant de changer de versions.

### Package hors ligne

Le bloc est "Package hors ligne". Le texte est : "Téléversez un package signé (.okpkg / .json avec payload+signature) ou une archive combinée (.okbundle, .zip). Après une vérification locale réussie, le package commence à s’appliquer automatiquement." Le bouton est "Téléverser un package hors ligne". Plusieurs fichiers peuvent être choisis. Un fichier choisi a "Retirer le fichier".

Après une vérification locale réussie le package commence à s'appliquer automatiquement. Cela couvre un fichier signé (`.okpkg` / `.json`) et une archive combinée (`.okbundle`, `.zip`). Il n'y a pas de second clic "Mettre à jour" pour cela. Un package dont l'archive zip dépasse 1 000 000 octets dit : "Le package hors ligne dépasse la taille autorisée." Un fichier non reconnu dit : "Le fichier n'est pas un package hors ligne Okkey." Un fichier reconnu sans rien à installer pour le moment dit : "Le package a été reconnu, mais rien ne peut en être appliqué pour le moment."

Quelqu'un qui n'est pas le propriétaire, en choisissant un fichier, voit : "Seul un propriétaire de l’espace de travail peut appliquer une mise à jour." Le bouton de téléversement est désactivé pour eux.

Prenez le package core `okkey-<version>.okpkg` depuis les [releases publiques okkey](https://github.com/okkeyapp/okkey/releases). Une archive combinée `.okbundle` ne fait pas partie des Releases publiques okkey : elle est délivrée aux clients Enterprise avec la release Enterprise. Pour Enterprise, le flux en ligne (voir [Flux de mise à jour](#update-feeds)) et [Compose](#steps) sont aussi disponibles.

## Mode isolé {#isolated-mode}

`OKKEY_UPDATE_ISOLATED=true` coupe les vérifications en ligne, y compris le flux core par défaut. Les mises à jour passent alors par un package hors ligne ou Compose.

### Comment l'activer

Dans `~/okkey/.env`, définissez `OKKEY_UPDATE_ISOLATED=true`. Sur une installation neuve la ligne est déjà présente avec `false` ; sur une installation plus ancienne, ajoutez-la si elle manque. Recréez ensuite api et update-agent :

```bash
docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d api update-agent
```

La variable est lue au démarrage du conteneur ; un simple `restart` ne relit pas `.env`. Dans la fenêtre de mise à jour les lignes avec la version actuelle et le SHA court restent visibles, il n'y a pas de boutons "Mettre à jour" ni "Ignorer", le package hors ligne reste, et les images ne sont pas téléchargées depuis le réseau.

### Que télécharger

- Okkey seulement : depuis la [page des releases okkey](https://github.com/okkeyapp/okkey/releases), le fichier `okkey-<version>.okpkg` pour le tag dont vous avez besoin. La même release publique a aussi `feed.json`. Il n'y a pas de `.okbundle` combiné dans les Releases publiques okkey.
- Okkey et Enterprise ensemble : une archive combinée `.okbundle` est délivrée aux clients Enterprise avec la release Enterprise. Un fichier de checksum `.sha256` peut accompagner. L'archive contient les deux packages.

La fenêtre accepte aussi une archive combinée en `.zip` avec les mêmes packages.

### Comment vérifier

Si un fichier `.sha256` a été délivré avec l'archive combinée, vérifiez la checksum :

```bash
echo "$(cat okkey-offline-<version>.okbundle.sha256)  okkey-offline-<version>.okbundle" | sha256sum -c -
```

Ou comparez le hash du fichier téléchargé avec la seule ligne dans `.sha256`. Après téléversement, la fenêtre revérifie la signature du package. Pour un package core, la clé intégrée ou `OKKEY_UPDATE_TRUSTED_PUBLIC_KEY` depuis `.env` est utilisée. Pour un package Enterprise et pour une archive combinée `.okbundle`, `OKKEY_UPDATE_ENTERPRISE_TRUSTED_PUBLIC_KEY` est aussi requis. Sans la clé nécessaire le package n'est pas appliqué.

En mode isolé les images ne sont pas téléchargées depuis le réseau. Les images requises doivent déjà être sur la machine, sinon l'application s'arrête.

### Comment téléverser

1. Ouvrez Mise à jour système depuis la version dans la barre latérale.
2. Dans Package hors ligne, cliquez sur "Téléverser un package hors ligne" et choisissez un fichier package `.okbundle` (il contient core et Enterprise) ou un `.okpkg` séparé.
3. Après une vérification locale réussie le package commence à s'appliquer automatiquement. Il n'y a pas de second clic "Mettre à jour".

Seul un propriétaire de l'espace de travail peut appliquer. Faites d'abord une [sauvegarde](./backup-restore.md). Pour Enterprise sur une installation isolée, utilisez [Compose](#steps) et les packages délivrés avec la release Enterprise.

## Changement de la clé publique de confiance pour les packages de mise à jour core

À partir de 1.0.0-beta.4, la clé publique utilisée pour vérifier les packages de mise à jour core est intégrée dans Okkey. Si `OKKEY_UPDATE_TRUSTED_PUBLIC_KEY` dans `.env` est vide, la clé intégrée est utilisée. Une valeur non vide la remplace. Empreinte de la clé intégrée (SHA-256 de SPKI) :

```text
1f76d178a93e9b29f0182dc7ced8785b71c814b984d112f3833956910df1fec6
```

### Mise à niveau depuis 1.0.0-beta.3

1.0.0-beta.3 est signée avec la clé précédente, et 1.0.0-beta.4 et les versions suivantes avec la nouvelle. Si `~/okkey/.env` contient encore la clé précédente, la fenêtre de mise à jour refuse le package. Avant la mise à niveau, faites l'une des deux options suivantes :

1. Videz `OKKEY_UPDATE_TRUSTED_PUBLIC_KEY` dans `~/okkey/.env` (recommandé) ou définissez-y la nouvelle clé publique. C'est une clé SPKI PEM Ed25519, avec les lignes `-----BEGIN PUBLIC KEY-----` et `-----END PUBLIC KEY-----` ; dans `.env`, vous pouvez l'écrire sur une seule ligne, avec `\n` à la place des sauts de ligne. Puis recréez `api` et `update-agent` :

   ```bash
   docker compose -p okkey -f docker-compose.prod.yml --env-file .env up -d api update-agent
   ```

2. Ou mettez à niveau vers 1.0.0-beta.4 manuellement avec [Compose](#steps).

Après la mise à niveau, recréez `api` et `update-agent` avec la même commande. Un simple `docker compose restart` ne recharge pas le fichier `.env`.

L'installation vérifie un package core avec une seule clé : la clé intégrée ou celle définie dans `.env`. `OKKEY_UPDATE_ENTERPRISE_TRUSTED_PUBLIC_KEY` ne fait pas partie de ce changement.

## Versions et releases {#versions-and-releases}

Les versions Okkey suivent SemVer : `X.Y.Z`. Les préversions ajoutent un suffixe, par exemple `1.0.0-beta.3` ou `1.0.0-rc.1`.

| Ce qui est publié | Tags d'image |
| --- | --- |
| Tag git `vX.Y.Z` sans suffixe | `:X.Y.Z`, `:X.Y` et `:X` |
| Un tag git préversion, par exemple `v1.0.0-beta.3` | `:1.0.0-beta.3` seulement |

Une installation épingle à la fois la ref git et le tag d'image. Pour les commandes des pages d'installation cet épinglage est `OKKEY_REF=v1.0.0-beta.5` et `OKKEY_IMAGE_TAG=1.0.0-beta.5`. Les installations n'utilisent pas le tag flottant `latest`.

Images Okkey : `ghcr.io/okkeyapp/api`, `ghcr.io/okkeyapp/web` et `ghcr.io/okkeyapp/worker`. Vous pouvez les tirer sans vous connecter au registre.

Les Releases publiques okkey publient `feed.json` et `okkey-<version>.okpkg`. Une archive combinée `.okbundle` n'y est pas incluse.

`docker compose pull` ne vérifie pas les signatures d'images. L'installateur `install.sh` les vérifie après `pull` et avant `up`. Pour une mise à niveau manuelle l'administrateur exécute cosign.

La commande ci-dessous vérifie uniquement les images core (`ghcr.io/okkeyapp/api`, `web`, `worker`). Remplacez `1.0.0-beta.5` par votre tag :

```bash
digest="$(docker image inspect --format '{{index .RepoDigests 0}}' ghcr.io/okkeyapp/api:1.0.0-beta.5)"
cosign verify \
  --certificate-identity-regexp '^https://github\.com/okkeyapp/okkey/\.github/workflows/publish-images\.yml@refs/(?:heads/dev|tags/v[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?)$' \
  --certificate-oidc-issuer 'https://token.actions.githubusercontent.com' \
  "$digest"
```

Répétez pour `worker` et `web`. Postgres, Redis et MinIO ne sont pas couverts par cette signature.

Les images Enterprise sont `ghcr.io/okkeyapp/okkey-enterprise/api`, `ghcr.io/okkeyapp/okkey-enterprise/worker` et `ghcr.io/okkeyapp/okkey-enterprise/web`. Elles sont signées par le dépôt `okkey-enterprise` (workflow GitHub Actions `publish-images.yml`, même émetteur OIDC `https://token.actions.githubusercontent.com`). Les refs de confiance sont les tags de release `v*`, les branches `release/*` et `hotfix/*` (pas `dev`). La vérification a besoin de l'identité de signature de ce dépôt, pas de la commande core ci-dessus. Les images sont privées : exécutez `docker login ghcr.io` avant pull et verify. Réglez votre tag dans `OKKEY_ENTERPRISE_IMAGE_TAG` :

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

Les notes de version sont sur la page GitHub releases : [github.com/okkeyapp/okkey/releases](https://github.com/okkeyapp/okkey/releases). Une note de préversion dit que la version n'est pas encore finale.

## Comment vérifier

```bash
cd ~/okkey
docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps
curl -fsS http://127.0.0.1:4000/health
```

`api`, `web` et `worker` tournent, et `api` est healthy. Le corps de `/health` contient `"status": "ok"`. Ouvrez l'application web et connectez-vous. Dans Mise à jour système, la version Okkey actuelle correspond à la release que vous avez installée.

## Erreurs courantes

| Ce que vous voyez | Que faire |
| --- | --- |
| `docker compose pull` ne trouve pas le tag | Le tag n'est pas encore dans GHCR. Conservez le précédent `OKKEY_IMAGE_TAG` et le précédent fichier Compose. |
| `cosign verify failed` | L'image n'a pas correspondu à la signature. Ne la démarrez pas. Remettez le tag précédent depuis la copie de `.env`. |
| `password authentication failed for user "okkey"` | `POSTGRES_PASSWORD` n'est pas celui de ce volume. Remettez `.env` depuis la sauvegarde. |
| L'installateur dit que le tag dans `.env` a été laissé tel quel | C'est ce qui arrive quand `.env` existe déjà. Modifiez le tag dans le fichier vous-même. |
| `OKKEY_RESET_VOLUMES=1` est réglé dans `.env` | Retirez-le avant `up`. Sinon la base, Redis et MinIO sont effacés. |
| Pas de boutons "Mettre à jour" ni "Ignorer" avec `OKKEY_UPDATE_ISOLATED=true` | Les lignes avec la version et le SHA court restent. Mettez à jour avec un [package hors ligne](#isolated-mode) core ou Compose. |

## Étapes suivantes

- [Sauvegarde et restauration](./backup-restore.md)
- [Retour en arrière](./rollback.md)
- [Étapes d'installation](../install/free.md)
- [Enterprise](../install/enterprise.md)

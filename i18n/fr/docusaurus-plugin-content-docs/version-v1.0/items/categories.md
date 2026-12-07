---
title: Catégories et modèles
sidebar_position: 2
plans: [free, enterprise]
---

# Catégories et modèles

La catégorie décide avec quels champs un nouvel élément commence, pour que vous n'ayez pas à assembler un identifiant ou une carte à partir de zéro. La fenêtre de nouvel élément regroupe les catégories ainsi :

1. "Catégories favorites" - si la liste des favoris n'est pas vide.
2. "Modèles" - si vous avez enregistré vos propres modèles. Le bloc se place avant le groupe d'autorisation.
3. "Autorisation".
4. "Finance".
5. "Données personnelles".

"Fichiers sécurisés" apparaît lorsque "Autoriser les fichiers dans les éléments" est activé pour l'espace de travail. Ce paramètre est disponible sur Free et sur Enterprise. Comment l'activer est dans [paramètres des éléments](../workspace/index.md#items).

## Favoris et ordre

Favoris par défaut, dans cet ordre : "Identifiant / Mot de passe", "Note sécurisée", "Carte de crédit", "Données personnelles", "Passeport", "Fichiers sécurisés".

"Réorganiser" (sur un écran étroit "Trier") active le glisser-déposer. "Terminé" quitte le mode. L'étoile ajoute et retire une catégorie ou un modèle des favoris.

## Groupe Autorisation

L'ordre dans le groupe est l'ordre déclaré dans le catalogue.

### Identifiant / Mot de passe

Champs d'identifiant et de site :

| Champ | Type | Requis | Peut être supprimé | Libellé modifiable |
| --- | --- | --- | --- | --- |
| "identifiant" | texte | oui | non | non |
| "mot de passe" | mot de passe, secret | oui | non | non |
| "URL du site" | URL | oui | pas le premier | oui |

Une URL est par défaut "Remplir sur tout le site". D'autres URL s'ajoutent avec "Ajouter une URL". Le TOTP n'est pas dans le préréglage ; il s'ajoute séparément ("Ajouter un TOTP") au besoin.

En mode édition, le bouton "Se connecter avec" ajoute une section pour se connecter via un autre compte, par exemple Google. Dans la section, choisissez un identifiant dans "Rechercher des éléments", la liste n'affiche que des identifiants. "Ajouter un compte" ajoute un autre identifiant, il peut y en avoir plusieurs. Si au moins un compte est sélectionné, l'identifiant et le mot de passe peuvent rester vides. En mode lecture, l'identifiant lié a "Ouvrir l’élément".

### Identifiants API

| Champ | Type | Requis | Supprimable |
| --- | --- | --- | --- |
| "nom" | texte | oui | non |
| "données de connexion" | secret, une ligne | oui | non |
| "type" | sélection | non | oui |
| "nom du fichier" | texte | non | oui |
| "valide à partir du" | date | non | oui |
| "valide jusqu'au" | date | non | oui |
| "nom d'hôte" | texte | non | oui |

Options de "type" : "Données de connexion JSON", "JSON Web Token", "Jeton Bearer", "Autre".

### Base de données

Une section. Chaque champ peut être supprimé et renommé.

| Champ | Type |
| --- | --- |
| "type" | sélection |
| "serveur" | texte |
| "port" | texte |
| "base de données" | texte |
| "nom d'utilisateur" | texte |
| "mot de passe" | secret, type "Mot de passe" |
| "SID" | texte |
| "alias" | texte |
| "paramètres de connexion" | texte |

Options de type : PostgreSQL, MySQL, Microsoft SQL Server, Oracle Database, SQLite, MongoDB, Redis, Apache Cassandra, Elasticsearch, Snowflake, ClickHouse, "Autre".

### Serveur

Section serveur : "adresse URL", "identifiant", "mot de passe" (secret). Section supplémentaire "Console d'administration" : "URL de la console", "identifiant de la console", "mot de passe de la console". Tous ces champs sont supprimables.

### Routeur Wi‑Fi

Champs supprimables : "nom de la station", "mot de passe de la station", "serveur / adresse IP", "ID AirPort", "nom du réseau", "protocole de sécurité du réseau" (sélection), "mot de passe du réseau", "mot de passe du stockage connecté".

Protocole : WEP, WPA, WPA2-Enterprise, WPA2-Personal, WPA3-Enterprise, WPA3-Personal, "Non sécurisé".

## Groupe Finance

### Carte de crédit

Une section. Ceux-ci ne peuvent pas être supprimés ni renommés :

| Champ | Type | Requis |
| --- | --- | --- |
| "numéro de carte" | carte | oui |
| "date d'expiration" | expiration de carte | oui |
| "CVC/CVV" | pin | oui |
| "titulaire de la carte" | texte | non |

Menu du champ CVC : "Afficher le CVC/CVV" / "Masquer le CVC/CVV".

### Compte bancaire

Section compte, champs supprimables et renommables : "nom de la banque", "nom du titulaire du compte", "numéro de compte", "code SWIFT", "numéro IBAN".

Section supplémentaire "Coordonnées bancaires" : "adresse de la banque" (texte), "téléphone de la banque" (téléphone). Également supprimables.

### Portefeuille crypto

Section accès, champs secrets sur une ligne, supprimables : "mot de passe d'accès / PIN", "phrase de passe".

Section supplémentaire "Portefeuille" : "adresse du portefeuille".

## Groupe Données personnelles

L'ordre dans le groupe est fixé séparément : "Données personnelles", "Passeport", "Carte de fidélité", "Véhicule", "Réservation de voyage", "Fichiers sécurisés", "Note sécurisée".

### Données personnelles

Section données personnelles. Les champs préréglés ne peuvent pas être supprimés ni renommés. La validation du formulaire exige "prénom" et "nom". Le reste : "deuxième prénom", "genre", "date de naissance", "téléphone", "e-mail", "pseudonyme", "adresse".

"genre" est une sélection : "Homme", "Femme".

Section "Travail" : "entreprise", "département", "poste", "téléphone professionnel", "e-mail professionnel".

Le champ "initiales" a été retiré du modèle. S'il reste sur un ancien élément, la liste peut encore l'afficher dans la description de la ligne.

### Passeport

Section passeport, champs préréglés : "type", "pays d'émission", "numéro", "nom complet", "genre", "nationalité", "autorité émettrice", "date de naissance", "lieu de naissance", "date d'émission", "date d'expiration".

### Carte de fidélité

Une section. Champs supprimables et renommables : "programme de fidélité", "numéro de carte", "code-barres / QR", "date d'expiration" (date), "notes" (texte multiligne).

### Véhicule

Section véhicule, champs supprimables et renommables : "marque / modèle", "plaque d'immatriculation", "VIN", "contrôle technique" (date), "notes" (texte multiligne).

Section supplémentaire "Assurance" : "numéro de police", "assureur", "valable jusqu'au" (date). Également supprimables.

### Réservation de voyage

Une section. Champs supprimables et renommables : "type de transport" (sélection), "transporteur", "numéro de vol / trajet", "date / heure de départ" (texte), "de", "vers", "référence de réservation (PNR)", "passagers", "sièges", "notes" (texte multiligne).

Options de "type de transport" : "Vol", "Train", "Bus", "Ferry", "Autre".

### Fichiers sécurisés

Un champ fichier. La catégorie reste masquée jusqu'à ce que "Autoriser les fichiers dans les éléments" soit activé. Le paramètre lui-même est disponible sur Free et sur Enterprise.

### Note sécurisée

Un champ "note".

## Modèles

Un modèle conserve la catégorie et l'ensemble de champs pour que le prochain élément similaire n'ait pas à être reconstruit.

"Enregistrer comme modèle" demande un nom et peut ajouter le modèle aux favoris immédiatement. Après l'enregistrement, il apparaît dans le bloc "Modèles".

Un modèle déjà enregistré se met à jour dans la fenêtre "Mettre à jour le modèle". Après l'enregistrement, la liste des catégories a la nouvelle version de ce modèle.

## Étapes suivantes

- [Champs et sections](./fields.md)
- [Actions sur les éléments](./actions.md)
- [Paramètres des éléments](../workspace/index.md#items)

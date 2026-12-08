---
title: Importation
sidebar_position: 3
plans: [free, enterprise]
---

# Importation

L'importation déplace des éléments depuis un fichier vers un coffre sélectionné. Le texte de la section est : "Transférez des données d'autres services vers Okkey en quelques étapes. Les formats standard et les gestionnaires de mots de passe populaires sont pris en charge."

L'importation est disponible sur Free et sur Enterprise.

## Comment importer

1. "Sélectionnez un coffre dans lequel importer les enregistrements". Si vous ne pouvez pas écrire dans ce coffre : "Vous ne pouvez pas écrire dans le coffre sélectionné".
2. "Format". Recherche : "Rechercher un format". Recherche vide : "Aucun format trouvé".
3. Méthode d'entrée : "Fichier" ou "Texte". "Téléverser un fichier", "Retirer le fichier". Pour le texte, le champ est libellé "Texte", espace réservé "Coller le contenu de l'export". "Texte" disparaît pour les formats qui n'acceptent qu'un fichier. Le fichier d'importation lui-même fait au plus 200 Mo.
4. "Importer les dossiers" n'apparaît que pour les formats qui prennent en charge les dossiers. L'interrupteur crée l'arborescence des dossiers et y place les éléments. Les dossiers sont personnels, voir [Dossiers](../items/folders.md).
5. "Importer". Progression : "Analyse du fichier…", puis "Importation N/M : title". Succès : "N enregistrements importés. Ignorés : M." Certains éléments peuvent être omis : "Certains enregistrements n'ont pas été importés (N)." Analyse vide : "Aucun enregistrement à importer".

Si un fichier Okkey (json), Okkey ZIP, Bitwarden (json) ou Bitwarden ZIP est protégé par un mot de passe d'export, la fenêtre "Mot de passe d'export" s'ouvre. Bouton "Déverrouiller". Mot de passe incorrect : "Mot de passe d'export non valide". Les autres formats n'ouvrent pas cette fenêtre.

Okkey ZIP et Bitwarden ZIP avec pièces jointes affichent une note. L'archive peut être volumineuse, chaque pièce jointe reste limitée par le paramètre de taille de l'espace de travail, et seuls les formats autorisés dans les paramètres sont téléversés.

:::note
Les fichiers d'un ZIP ne sont enregistrés dans les éléments que lorsque "Autoriser les fichiers dans les éléments" est activé. Sur self-hosted, le paramètre est disponible sur Free et sur Enterprise.
:::

Un identifiant de format inconnu est lu comme Custom CSV lors de l'analyse. La liste à l'écran vous demande de choisir l'un des formats ci-dessous.

## Formats

| Format | Fichier | Texte | Dossiers | Mot de passe d'export |
| --- | --- | --- | --- | --- |
| Okkey (json) | json | oui | oui | oui, si le fichier est chiffré |
| Okkey (csv) | csv | oui | oui | non |
| Okkey ZIP (с файлами) | zip | non | oui | oui, si le fichier est chiffré |
| 1Password (csv) | csv | oui | non | non |
| 1Password (1pux) | 1pux, zip | non | oui | non |
| Bitwarden (json) | json | oui | oui | oui, si le fichier est chiffré |
| Bitwarden (csv) | csv | oui | oui | non |
| Bitwarden ZIP (с файлами) | zip | non | oui | oui, si le fichier est chiffré |
| Chrome (csv) | csv | oui | non | non |
| Microsoft Edge (csv) | csv | oui | non | non |
| Firefox (csv) | csv | oui | non | non |
| Safari (csv) | csv | oui | non | non |
| LastPass (csv) | csv | oui | non | non |
| NordPass (csv) | csv | oui | non | non |
| RoboForm (csv) | csv | oui | non | non |
| KeePass 2 (xml) | xml | oui | non | non |
| Kaspersky Password Manager (txt) | txt | oui | non | non |
| Kaspersky / My Kaspersky (csv) | csv | oui | non | non |
| Yandex Browser (csv) | csv | oui | non | non |
| Yandex Browser (zip) | zip | non | non | non |
| Passwork (json) | json | oui | non | non |
| Custom CSV | csv | oui | non | non |

Les noms "Okkey ZIP (с файлами)" et "Bitwarden ZIP (с файлами)" sont écrits ainsi dans l'interface en anglais aussi. La colonne "Dossiers" indique si l'écran a l'interrupteur "Importer les dossiers".

## Comment vérifier

1. Ouvrez "Importer" sur Free. La liste "Format" contient les lignes du tableau, y compris "1Password (csv)" et "1Password (1pux)".
2. Sélectionnez Chrome (csv). Il y a deux onglets, "Fichier" et "Texte". Il n'y a pas d'interrupteur "Importer les dossiers".
3. Sélectionnez Okkey ZIP (с файлами). Seul "Fichier" reste, les dossiers sont disponibles, et la note sur les pièces jointes est sous le champ.
4. Importez un court csv dans le coffre personnel. Le toast dit "N enregistrements importés. Ignorés : M." Les éléments apparaissent dans le coffre sélectionné.

## Étapes suivantes

- [Exportation](./export.md)
- [Dossiers](../items/folders.md)
- [Paramètres des éléments](../workspace/index.md#items)

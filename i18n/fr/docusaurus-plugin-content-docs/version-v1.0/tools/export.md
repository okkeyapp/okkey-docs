---
title: Exportation
sidebar_position: 4
plans: [free, enterprise]
---

# Exportation

L'exportation construit le fichier dans votre navigateur, à partir d'un coffre déjà ouvert. Le texte de la section est : "Exportez vos données vers un fichier pour une sauvegarde ou un transfert vers un autre service."

L'exportation est disponible sur Free et sur Enterprise. Le fichier contient les éléments du coffre sélectionné que vous pouvez voir. Les éléments supprimés ne sont pas inclus.

## Comment exporter

1. "Sélectionnez un coffre depuis lequel exporter les enregistrements". Recherche : "Rechercher un coffre". Sans permission d'export pour ce coffre : "Vous ne pouvez pas exporter depuis le coffre sélectionné".
2. "Format". Recherche : "Rechercher un format".
3. "Inclure les dossiers" n'apparaît que pour les formats qui écrivent les chemins de dossiers. Le texte est : "Les chemins des dossiers seront écrits dans l'export afin de pouvoir les restaurer à l'importation."
4. "Protéger par mot de passe" n'apparaît que pour les formats dont la colonne "Mot de passe" du tableau est "oui". Champ "Mot de passe d'export". Le texte est : "Chiffrer le fichier d'export. Vous aurez besoin de ce mot de passe pour l'importer plus tard." Tant que le mot de passe est vide, le bouton ne peut pas être pressé.
5. Au-dessus du bouton, une ligne indique combien d'éléments iront dans le fichier : "N enregistrements seront exportés". Bouton "Exporter". Progression : "Préparation des enregistrements…", "Préparation N/M : title", "Création du fichier d'export…". Succès : "N enregistrements exportés vers fileName". Erreur : "Échec de l'exportation".

Le nom du fichier commence par `okkey-export-` et la date. L'extension vient du format.

:::warning
Mémorisez le mot de passe d'export séparément du mot de passe principal. Il ouvre le fichier chiffré à l'importation.
:::

## Formats

| Format | Extension | Mot de passe | Dossiers | Pièces jointes |
| --- | --- | --- | --- | --- |
| Okkey (json) | json | oui | oui | non |
| Okkey (csv) | csv | non | oui | non |
| Okkey ZIP (с файлами) | zip | oui | oui | oui |
| 1Password (csv) | csv | non | non | non |
| 1Password (1pux) | 1pux | non | oui | non |
| Bitwarden (json) | json | oui | oui | non |
| Bitwarden (csv) | csv | non | oui | non |
| Bitwarden ZIP (с файлами) | zip | oui | oui | oui |
| Chrome (csv) | csv | non | non | non |
| Microsoft Edge (csv) | csv | non | non | non |
| Firefox (csv) | csv | non | non | non |
| Safari (csv) | csv | non | non | non |
| LastPass (csv) | csv | non | oui | non |
| NordPass (csv) | csv | non | oui | non |
| RoboForm (csv) | csv | non | oui | non |
| KeePass 2 (xml) | xml | non | oui | non |
| Kaspersky Password Manager (txt) | txt | non | non | non |
| Kaspersky / My Kaspersky (csv) | csv | non | non | non |
| Yandex Browser (csv) | csv | non | non | non |
| Passwork (json) | json | non | oui | non |
| Custom CSV | csv | non | oui | non |

Yandex Browser (zip) ne peut qu'être importé. Il n'est pas dans la liste d'export. Les noms ZIP Okkey et Bitwarden contiennent aussi "с файлами" dans l'interface en anglais.

## Comment vérifier

1. Ouvrez "Exporter" sur Free et sélectionnez un coffre personnel avec quelques éléments.
2. Format Okkey (csv) : il n'y a pas d'interrupteur "Protéger par mot de passe", et "Inclure les dossiers" est présent. "Exporter" télécharge un fichier, et le toast indique le nombre d'enregistrements et le nom du fichier.
3. Format Okkey (json) : "Protéger par mot de passe" apparaît. Avec un mot de passe vide, le bouton ne peut pas être pressé. Avec un mot de passe, le fichier se télécharge, et l'[importation](./import.md) de ce fichier demande "Mot de passe d'export".
4. La liste ne contient pas "Yandex Browser (zip)".

## Étapes suivantes

- [Importation](./import.md)
- [Dossiers](../items/folders.md)
- [Éléments](../items/index.md)

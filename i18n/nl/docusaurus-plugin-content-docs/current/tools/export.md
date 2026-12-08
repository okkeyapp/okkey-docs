---
title: Exporteren
sidebar_position: 4
plans: [free, enterprise]
---

# Exporteren

Exporteren bouwt het bestand in uw browser, vanuit een al geopende kluis. De sectietekst luidt: "Exporteer uw gegevens naar een bestand voor back-up of overdracht naar een andere dienst."

Exporteren is beschikbaar op Free en op Enterprise. Het bestand bevat items in de geselecteerde kluis die u kunt zien. Verwijderde items worden niet meegenomen.

## Zo exporteert u

1. "Selecteer een kluis om records uit te exporteren". Zoeken: "Kluis zoeken". Zonder exportmachtiging voor die kluis: "U kunt niet exporteren uit de geselecteerde kluis".
2. "Formaat". Zoeken: "Formaat zoeken".
3. "Mappen opnemen" wordt alleen getoond voor formaten die mappaden schrijven. De tekst is: "Mapstructuren worden in de export geschreven zodat ze bij import kunnen worden hersteld."
4. "Beveiligen met wachtwoord" wordt alleen getoond voor formaten waarvan de kolom "Wachtwoord" in de tabel "ja" is. Veld "Exportwachtwoord". De tekst is: "Versleutel het exportbestand. U hebt dit wachtwoord later nodig om te importeren." Zolang het wachtwoord leeg is, kan de knop niet worden ingedrukt.
5. Boven de knop staat hoeveel items in het bestand gaan: "N records worden geëxporteerd". Knop "Exporteren". Voortgang: "Records voorbereiden…", "Voorbereiden N/M: title", "Exportbestand maken…". Succes: "N records geëxporteerd naar fileName". Fout: "Export mislukt".

De bestandsnaam begint met `okkey-export-` en de datum. De extensie komt van het formaat.

:::warning
Onthoud het exportwachtwoord apart van het hoofdwachtwoord. Het opent het versleutelde bestand bij import.
:::

## Formaten

| Formaat | Extensie | Wachtwoord | Mappen | Bijlagen |
| --- | --- | --- | --- | --- |
| Okkey (json) | json | ja | ja | nee |
| Okkey (csv) | csv | nee | ja | nee |
| Okkey ZIP (с файлами) | zip | ja | ja | ja |
| 1Password (csv) | csv | nee | nee | nee |
| 1Password (1pux) | 1pux | nee | ja | nee |
| Bitwarden (json) | json | ja | ja | nee |
| Bitwarden (csv) | csv | nee | ja | nee |
| Bitwarden ZIP (с файлами) | zip | ja | ja | ja |
| Chrome (csv) | csv | nee | nee | nee |
| Microsoft Edge (csv) | csv | nee | nee | nee |
| Firefox (csv) | csv | nee | nee | nee |
| Safari (csv) | csv | nee | nee | nee |
| LastPass (csv) | csv | nee | ja | nee |
| NordPass (csv) | csv | nee | ja | nee |
| RoboForm (csv) | csv | nee | ja | nee |
| KeePass 2 (xml) | xml | nee | ja | nee |
| Kaspersky Password Manager (txt) | txt | nee | nee | nee |
| Kaspersky / My Kaspersky (csv) | csv | nee | nee | nee |
| Yandex Browser (csv) | csv | nee | nee | nee |
| Passwork (json) | json | nee | ja | nee |
| Custom CSV | csv | nee | ja | nee |

Yandex Browser (zip) kan alleen worden geïmporteerd. Het staat niet in de exportlijst. De Okkey- en Bitwarden-ZIP-namen bevatten in de interface ook in het Engels "с файлами".

## Zo controleert u

1. Open "Exporteren" op Free en selecteer een persoonlijke kluis met een paar items.
2. Formaat Okkey (csv): er is geen schakelaar "Beveiligen met wachtwoord", en "Mappen opnemen" is aanwezig. "Exporteren" downloadt een bestand, en de toast noemt het aantal records en de bestandsnaam.
3. Formaat Okkey (json): "Beveiligen met wachtwoord" verschijnt. Met een leeg wachtwoord kan de knop niet worden ingedrukt. Met een wachtwoord downloadt het bestand, en [importeren](./import.md) van dat bestand vraagt om "Exportwachtwoord".
4. De lijst bevat geen "Yandex Browser (zip)".

## Volgende stappen

- [Importeren](./import.md)
- [Mappen](../items/folders.md)
- [Items](../items/index.md)

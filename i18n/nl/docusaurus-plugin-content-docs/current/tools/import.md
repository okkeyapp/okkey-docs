---
title: Importeren
sidebar_position: 3
plans: [free, enterprise]
---

# Importeren

Importeren verplaatst items uit een bestand naar een geselecteerde kluis. De sectietekst luidt: "Verplaats gegevens van andere diensten naar Okkey in enkele stappen. Standaardformaten en populaire wachtwoordbeheerders worden ondersteund."

Importeren is beschikbaar op Free en op Enterprise.

## Zo importeert u

1. "Selecteer een kluis om records in te importeren". Als u niet naar die kluis kunt schrijven: "U kunt niet schrijven naar de geselecteerde kluis".
2. "Formaat". Zoeken: "Formaat zoeken". Lege zoekopdracht: "Geen formaat gevonden".
3. Invoermethode: "Bestand" of "Tekst". "Bestand uploaden", "Bestand verwijderen". Voor tekst heet het veld "Tekst", tijdelijke tekst "Plak de inhoud van de export". "Tekst" verdwijnt bij formaten die alleen een bestand accepteren. Het importbestand zelf is hoogstens 200 MB.
4. "Mappen importeren" wordt alleen getoond voor formaten die mappen ondersteunen. De schakelaar maakt de mappenstructuur en plaatst items in die mappen. Mappen zijn persoonlijk, zie [Mappen](../items/folders.md).
5. "Importeren". Voortgang: "Bestand analyseren…", daarna "Importeren N/M: title". Succes: "N records geïmporteerd. Overgeslagen: M." Sommige items kunnen worden overgeslagen: "Sommige records zijn niet geïmporteerd (N)." Lege analyse: "Geen records gevonden om te importeren".

Als een Okkey (json)-, Okkey ZIP-, Bitwarden (json)- of Bitwarden ZIP-bestand is beveiligd met een exportwachtwoord, opent het venster "Exportwachtwoord". Knop "Ontgrendelen". Verkeerd wachtwoord: "Ongeldig exportwachtwoord". De andere formaten openen dit venster niet.

Okkey ZIP en Bitwarden ZIP met bijlagen tonen een opmerking. Het archief kan groot zijn, elke bijlage blijft beperkt door de werkruimte-grootte-instelling, en alleen in de instellingen toegestane formaten worden geüpload.

:::note
Bestanden uit een ZIP worden alleen in items opgeslagen wanneer "Bestanden in items toestaan" aan staat. Op self-hosted is de instelling beschikbaar op Free en op Enterprise.
:::

Een onbekende formaat-id wordt bij het analyseren als Custom CSV gelezen. De lijst op het scherm vraagt u een van de formaten hieronder te kiezen.

## Formaten

| Formaat | Bestand | Tekst | Mappen | Exportwachtwoord |
| --- | --- | --- | --- | --- |
| Okkey (json) | json | ja | ja | ja, als het bestand is versleuteld |
| Okkey (csv) | csv | ja | ja | nee |
| Okkey ZIP (с файлами) | zip | nee | ja | ja, als het bestand is versleuteld |
| 1Password (csv) | csv | ja | nee | nee |
| 1Password (1pux) | 1pux, zip | nee | ja | nee |
| Bitwarden (json) | json | ja | ja | ja, als het bestand is versleuteld |
| Bitwarden (csv) | csv | ja | ja | nee |
| Bitwarden ZIP (с файлами) | zip | nee | ja | ja, als het bestand is versleuteld |
| Chrome (csv) | csv | ja | nee | nee |
| Microsoft Edge (csv) | csv | ja | nee | nee |
| Firefox (csv) | csv | ja | nee | nee |
| Safari (csv) | csv | ja | nee | nee |
| LastPass (csv) | csv | ja | nee | nee |
| NordPass (csv) | csv | ja | nee | nee |
| RoboForm (csv) | csv | ja | nee | nee |
| KeePass 2 (xml) | xml | ja | nee | nee |
| Kaspersky Password Manager (txt) | txt | ja | nee | nee |
| Kaspersky / My Kaspersky (csv) | csv | ja | nee | nee |
| Yandex Browser (csv) | csv | ja | nee | nee |
| Yandex Browser (zip) | zip | nee | nee | nee |
| Passwork (json) | json | ja | nee | nee |
| Custom CSV | csv | ja | nee | nee |

De namen "Okkey ZIP (с файлами)" en "Bitwarden ZIP (с файлами)" staan zo ook in de Engelse interface. De kolom "Mappen" toont of het scherm de schakelaar "Mappen importeren" heeft.

## Zo controleert u

1. Open "Importeren" op Free. De lijst "Formaat" bevat de rijen uit de tabel, inclusief "1Password (csv)" en "1Password (1pux)".
2. Selecteer Chrome (csv). Er zijn twee tabbladen, "Bestand" en "Tekst". Er is geen schakelaar "Mappen importeren".
3. Selecteer Okkey ZIP (с файлами). Alleen "Bestand" blijft, mappen zijn beschikbaar, en de bijlage-opmerking staat onder het veld.
4. Importeer een korte csv in de persoonlijke kluis. De toast zegt "N records geïmporteerd. Overgeslagen: M." De items verschijnen in de geselecteerde kluis.

## Volgende stappen

- [Exporteren](./export.md)
- [Mappen](../items/folders.md)
- [Iteminstellingen](../workspace/index.md#items)

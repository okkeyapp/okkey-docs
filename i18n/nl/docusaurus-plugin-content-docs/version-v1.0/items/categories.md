---
title: Categorieën en sjablonen
sidebar_position: 2
plans: [free, enterprise]
---

# Categorieën en sjablonen

De categorie bepaalt met welke velden een nieuw item begint, zodat u een login of een kaart niet vanaf nul hoeft samen te stellen. Het venster voor een nieuw item groepeert categorieën zo:

1. "Favoriete categorieën" - als de favorietenlijst niet leeg is.
2. "Sjablonen" - als u eigen sjablonen hebt opgeslagen. Het blok staat vóór de autorisatiegroep.
3. "Autorisatie".
4. "Financiën".
5. "Persoonsgegevens".

"Beveiligde bestanden" verschijnen wanneer "Bestanden in items toestaan" voor de werkruimte aan staat. Die instelling is beschikbaar op Free en op Enterprise. Hoe u die aanzet, staat in [iteminstellingen](../workspace/index.md#items).

## Favorieten en volgorde

Standaardfavorieten, in deze volgorde: "Login / Wachtwoord", "Beveiligde notitie", "Creditcard", "Persoonsgegevens", "Paspoort", "Beveiligde bestanden".

"Volgorde wijzigen" (op een smal scherm "Sorteren") zet slepen aan. "Klaar" verlaat de modus. De ster voegt een categorie of sjabloon toe aan favorieten of verwijdert die.

## Groep Autorisatie

De volgorde in de groep is de volgorde in de catalogus.

### Login / Wachtwoord

Login- en websitevelden:

| Veld | Type | Verplicht | Kan worden verwijderd | Label wijzigbaar |
| --- | --- | --- | --- | --- |
| "login" | tekst | ja | nee | nee |
| "wachtwoord" | wachtwoord, geheim | ja | nee | nee |
| "website-URL" | URL | ja | niet de eerste | ja |

Een URL is standaard "Op de hele site toepassen". Meer URL's voegt u toe met "Voeg URL toe". TOTP zit niet in de preset; die voegt u apart toe ("TOTP toevoegen") wanneer nodig.

In bewerkingsmodus voegt de knop "Inloggen met" een sectie toe om in te loggen via een ander account, bijvoorbeeld Google. In de sectie kiest u een login in "Items zoeken", de lijst toont alleen logins. "Account toevoegen" voegt nog een login toe, er kunnen er meerdere zijn. Als er minstens één account is geselecteerd, mogen login en wachtwoord leeg blijven. In weergavemodus heeft de gekoppelde login "Item openen".

### API-referenties

| Veld | Type | Verplicht | Verwijderbaar |
| --- | --- | --- | --- |
| "naam" | tekst | ja | nee |
| "inloggegevens" | geheim, één regel | ja | nee |
| "type" | selectie | nee | ja |
| "bestandsnaam" | tekst | nee | ja |
| "geldig vanaf" | datum | nee | ja |
| "geldig tot" | datum | nee | ja |
| "hostnaam" | tekst | nee | ja |

Opties voor "type": "Inloggegevens JSON", "JSON Web Token", "Token aan toonder", "Overig".

### Database

Eén sectie. Elk veld kan worden verwijderd en hernoemd.

| Veld | Type |
| --- | --- |
| "type" | selectie |
| "server" | tekst |
| "poort" | tekst |
| "database" | tekst |
| "gebruikersnaam" | tekst |
| "wachtwoord" | geheim, soort "Wachtwoord" |
| "SID" | tekst |
| "alias" | tekst |
| "verbindingsparameters" | tekst |

Type-opties: PostgreSQL, MySQL, Microsoft SQL Server, Oracle Database, SQLite, MongoDB, Redis, Apache Cassandra, Elasticsearch, Snowflake, ClickHouse, "Overig".

### Server

Serversectie: "URL-adres", "login", "wachtwoord" (geheim). Extra sectie "Beheerconsole": "console-URL", "console-login", "consolewachtwoord". Al deze velden zijn verwijderbaar.

### Wi‑Fi-router

Verwijderbare velden: "stationsnaam", "stationswachtwoord", "server / IP-adres", "AirPort-ID", "netwerknaam", "netwerkbeveiligingsprotocol" (selectie), "netwerkwachtwoord", "wachtwoord aangesloten opslag".

Protocol: WEP, WPA, WPA2-Enterprise, WPA2-Personal, WPA3-Enterprise, WPA3-Personal, "Onbeveiligd".

## Groep Financiën

### Creditcard

Eén sectie. Deze kunnen niet worden verwijderd of hernoemd:

| Veld | Type | Verplicht |
| --- | --- | --- |
| "kaartnummer" | kaart | ja |
| "vervaldatum" | kaartverloop | ja |
| "CVC/CVV" | pin | ja |
| "kaarthouder" | tekst | nee |

Menu van het CVC-veld: "CVC/CVV weergeven" / "CVC/CVV verbergen".

### Bankrekening

Rekeningsectie, velden kunnen worden verwijderd en hernoemd: "banknaam", "naam rekeninghouder", "rekeningnummer", "SWIFT-code", "IBAN-nummer".

Extra sectie "Bankgegevens": "bankadres" (tekst), "banktelefoon" (telefoon). Ook verwijderbaar.

### Cryptoportemonnee

Toegangssectie, geheimen op één regel, verwijderbaar: "toegangswachtwoord / pincode", "wachtzin".

Extra sectie "Portemonnee": "portemonnee-adres".

## Groep Persoonsgegevens

Volgorde in de groep is apart ingesteld: "Persoonsgegevens", "Paspoort", "Klantenkaart", "Voertuig", "Reisboeking", "Beveiligde bestanden", "Beveiligde notitie".

### Persoonsgegevens

Sectie persoonsgegevens. Presetvelden kunnen niet worden verwijderd of hernoemd. Formuliervalidatie vereist "voornaam" en "achternaam". De rest: "tweede naam", "geslacht", "geboortedatum", "telefoon", "e-mail", "bijnaam", "adres".

"geslacht" is een selectie: "Man", "Vrouw".

Sectie "Werk": "bedrijf", "afdeling", "functie", "zakelijke telefoon", "zakelijke e-mail".

Het veld "initialen" is uit het sjabloon verwijderd. Als het op een oud item blijft staan, kan de lijst het nog tonen in de rijbeschrijving.

### Paspoort

Paspoortsectie, presetvelden: "type", "afgevend land", "nummer", "volledige naam", "geslacht", "nationaliteit", "afgevende autoriteit", "geboortedatum", "geboorteplaats", "datum van afgifte", "vervaldatum".

### Klantenkaart

Eén sectie. Velden kunnen worden verwijderd en hernoemd: "loyaliteitsprogramma", "kaartnummer", "barcode / QR", "vervaldatum" (datum), "notities" (tekst over meerdere regels).

### Voertuig

Voertuigsectie, velden kunnen worden verwijderd en hernoemd: "merk / model", "kenteken", "VIN", "keuring / APK" (datum), "notities" (tekst over meerdere regels).

Extra sectie "Verzekering": "polisnummer", "verzekeraar", "geldig tot" (datum). Ook verwijderbaar.

### Reisboeking

Eén sectie. Velden kunnen worden verwijderd en hernoemd: "vervoerstype" (selectie), "vervoerder", "vlucht- / reisnummer", "vertrekdatum / -tijd" (tekst), "van", "naar", "boekingsreferentie (PNR)", "passagiers", "zitplaatsen", "notities" (tekst over meerdere regels).

Opties voor "vervoerstype": "Vlucht", "Trein", "Bus", "Veerboot", "Overig".

### Beveiligde bestanden

Eén bestandsveld. De categorie blijft verborgen tot "Bestanden in items toestaan" aan staat. De instelling zelf is beschikbaar op Free en op Enterprise.

### Beveiligde notitie

Eén veld "notitie".

## Sjablonen

Een sjabloon bewaart de categorie en de veldenset zodat het volgende soortgelijke item niet opnieuw hoeft te worden opgebouwd.

"Opslaan als sjabloon" vraagt om een naam en kan het sjabloon meteen aan favorieten toevoegen. Na opslaan verschijnt het in het blok "Sjablonen".

Een al opgeslagen sjabloon wordt bijgewerkt in het venster "Sjabloon bijwerken". Na opslaan heeft de categorielijst de nieuwe versie van dat sjabloon.

## Volgende stappen

- [Velden en secties](./fields.md)
- [Itemacties](./actions.md)
- [Iteminstellingen](../workspace/index.md#items)

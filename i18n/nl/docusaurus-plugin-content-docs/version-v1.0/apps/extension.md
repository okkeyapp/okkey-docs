---
title: Browserextensie
sidebar_position: 2
plans: [free, enterprise]
---

# Browserextensie

De extensie vult login en wachtwoord in op een site terwijl de kluis is ontgrendeld. Ze heet "Okkey" en werkt in Chromium (Chrome, Edge, Opera, Yandex) en in Firefox.

Ze staat nog niet in de Chrome Web Store of Firefox Add-ons.

"Server wijzigen" zit in de extensie. Taal schakelt u hier en in de webapp.

## Aanmelden

1. Voer in het extensievenster het adres van uw Okkey in.
2. Aanmelden opent de webapp en geeft de sessie terug aan de extensie.
3. Een nieuw apparaat wacht op bevestiging op een apparaat dat u al vertrouwt.
4. "Ontgrendelen" vraagt om het hoofdwachtwoord. Als een pincode voor dit apparaat aan staat, wordt eerst de 6-cijferige pincode gevraagd.

"Uitloggen" en "Server wijzigen" wissen de extensiesessie en bewaren alleen het laatste serveradres.

Aanmeldschermen hebben een schakelaar "Taal". In het accountmenu is het item "Taal: …".

## Extensievenster

Na ontgrendelen zijn zoeken, "Vergrendelen" en "Item aanmaken" beschikbaar. Een item bewerken opent de webapp: "Bewerken in web".

Het menu heeft de werkruimtewisselaar, kluizen, mappen en uitloggen. De knop "Mapinstellingen" opent het venster "Mappen": aanmaken, bewerken, volgorde en nesting. Zie [Mappen](../items/folders.md).

"Archiveren" en "Verwijderen" draaien binnen de extensie. Na archiveren toont de extensie "Verplaatst naar archief". Na verwijderen toont die "Verwijderd".

## Apparaatinstellingen

"Apparaatinstellingen" in het extensiemenu. De instellingen gelden in deze browser. De secties komen overeen met de webapp: "Personalisatie", "Beveiliging", "Ontgrendelen". De waarden komen overeen met de [apparatenpagina](../account/devices.md).

### Personalisatie

| Instelling | Waarden |
| --- | --- |
| "Thema" | "Licht", "Donker", "Systeem". |
| "Accentkleur" | Accentpalet. |
| "Accenttint" | "Tint neutrale vlakken met de geselecteerde accentkleur." |

### Beveiliging

| Instelling | Wat die doet | Waarden |
| --- | --- | --- |
| "Time-out bij inactiviteit" | Na een pauze vergrendelt de kluis. | 60, 300, 900, 1800, 3600 of 14400 seconden. |
| "Kluis vergrendelen wanneer het apparaat vergrendelt" | De kluis vergrendelt wanneer het apparaat in slaap valt. | Een schakelaar. |
| "Klembord wissen" | Een gekopieerd wachtwoord wordt van het klembord gewist. | "Nooit", 10, 30, 60, 120 of 300 seconden. |

### Ontgrendelen

| Instelling | Wat die doet |
| --- | --- |
| "Biometrisch ontgrendelen" | Opent de kluis met de apparaatbiometrie. Heeft een passkey of authenticator nodig die de PRF-extensie ondersteunt. Als het apparaat of de browser PRF niet ondersteunt, kan biometrie niet worden aangezet: "Dit apparaat of deze browser ondersteunt geen biometrisch ontgrendelen met de vereiste authenticator-extensie. Gebruik in plaats daarvan een pincode of het hoofdwachtwoord". Pincode en hoofdwachtwoord werken nog steeds. Knop "Biometrie instellen", daarna "Biometrie opnieuw configureren". |
| "Pincode" | 6 cijfers. Venster "Pincode instellen": invoer, "Pincode bevestigen", "Opslaan". De code wordt alleen op dit apparaat bewaard. |

Na deze update is eerder ingestelde biometrie uitgeschakeld. Stel die opnieuw in.

Wanneer de vergrendelde popup opent (en na "Vergrendelen"), vraagt de extensie één keer om biometrie: "Wachten op biometrie…". Als u de bevestiging annuleert of biometrie mislukt, blijft de kluis vergrendeld; "Pincode" en "Hoofdwachtwoord" zijn beschikbaar. Opnieuw met "Biometrie gebruiken".

## Een login opslaan

Op een site biedt de extensie aan om de getypte login op te slaan.

| Venster | Knop |
| --- | --- |
| "Deze inloggegevens opslaan?" | "Opslaan". Het venster biedt aan om gebruikersnaam en wachtwoord voor deze site op te slaan. |
| "Wijzig mijn gegevens" | "Bijwerken", wanneer er al een item voor de site bestaat. |

Als de kluis is vergrendeld, vraagt de extensie "Ontgrendel de kluis om deze inloggegevens op te slaan". Knop "Ontgrendelen".

## Generator

De drie generatoren komen overeen met [Hulpmiddelen](../tools/generator.md): "Wachtwoord", "Wachtzin", "Gebruikersnaam". Ze werken in het extensievenster en op de websitepagina, op een login- of wachtwoordveld. Op de websitepagina heet de gebruikersnaamgenerator "Gebruikersnaamgenerator".

## Automatisch invullen

Op een pagina vult de extensie login, wachtwoord en eenmalige code in voor de categorie "Login / Wachtwoord". Het veld "Website-URL" heeft drie modi:

- "Op de hele site toepassen"
- "Alleen op deze URL invullen"
- "Niet automatisch invullen"

Als de kluis is vergrendeld, heeft de pagina "Ontgrendelen". Login of wachtwoord kopiëren op een site die niet bij de adressen van het item hoort, vraagt om bevestiging: "Onbekende URL".

## Volgende stappen

- [Hulpmiddelen](../tools/index.md)
- [Mappen](../items/folders.md)
- [Apparaten](../account/devices.md)
- [Itemacties](../items/actions.md)

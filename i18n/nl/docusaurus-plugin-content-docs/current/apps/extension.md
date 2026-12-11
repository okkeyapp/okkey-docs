---
title: Browserextensie
sidebar_position: 2
plans: [free, enterprise]
---

# Browserextensie

De extensie vult login en wachtwoord in op een site terwijl de kluis is ontgrendeld. Ze heet "Okkey" en werkt in Chromium (Chrome, Edge, Opera, Yandex) en in Firefox.

## Installatie vanuit de Chrome Web Store

De aanbevolen manier - de extensie installeren vanuit de [Chrome Web Store](https://chromewebstore.google.com/detail/okkey/nfpenbabhggobikelncliiidopdfomnj).

1. Open de [extensiepagina in de Chrome Web Store](https://chromewebstore.google.com/detail/okkey/nfpenbabhggobikelncliiidopdfomnj).
2. Klik op "Toevoegen aan Chrome".
3. Bevestig de installatie.
4. Zet de extensie vast op de werkbalk van de browser.
5. Koppel de extensie aan uw Okkey-server zoals hieronder beschreven onder Aanmelden.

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
| "HTTP basic authentication" | Wanneer een site het eigen venster van de browser voor gebruikersnaam en wachtwoord toont, kan Okkey een passende login aanbieden. Alleen in de extensie, niet in de web-app. | Standaard uit. |

#### HTTP basic authentication

"HTTP basic authentication" - wanneer een site het eigen venster van de browser voor gebruikersnaam en wachtwoord toont (geen formulier op de pagina), kan Okkey een passende login aanbieden. Deze instelling bestaat alleen in de extensie, niet in de web-app. Ze staat standaard uit: de extensie grijpt niet in, en de browser toont zijn eigen dialoog.

Als ze aan staat, opent "Sign in with a saved login?" met het adres van de site en het passende item alleen als er een passende opgeslagen login voor de site is (hetzelfde schema, dezelfde host en poort). Zonder passende login toont de browser zijn gebruikelijke dialoog. Het wachtwoord wordt pas verstuurd na "Use this login". "Niet nu", het sluiten van het venster of geen antwoord gedurende ongeveer anderhalve minuut laat de eigen dialoog van de browser staan; het geheim wordt niet ingevuld. De overeenkomst is het schema, de host en de poort: http komt niet overeen met https, en een andere poort komt niet overeen. Bij http verschijnt eerst "Unencrypted connection"; zonder een tweede bevestiging ("Send password anyway") wordt het geheim niet verstuurd. Er is geen optie "always for this site".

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

Op een pagina vult de extensie waarden uit een passend item in zolang de kluis is ontgrendeld. Voor de categorie "Login / Wachtwoord" zijn dat de login en het wachtwoord op het aanmeldformulier en de eenmalige code op de codestap, ook als het aanmelden meerdere stappen heeft of de eenmalige code over meerdere vakjes is verdeeld. Op formulieren voor registratie en wachtwoord wijzigen biedt de extensie "Persoonsgegevens" en de wachtwoordgenerator aan. Na het invullen van een aanmeldformulier verstuurt de extensie het zelf. Verborgen velden en velden op de pagina van een andere site worden niet ingevuld.

Dezelfde suggesties werken ook voor andere categorieën, waaronder "Creditcard", "Persoonsgegevens", "Paspoort", "Bankrekening", "Database", "Klantenkaart", "Voertuig" en "Reisboeking". De lijst biedt alleen items van de passende categorie: logins en wachtwoorden worden niet in deze velden ingevuld. "Klantenkaart", "Voertuig" en "Reisboeking" hebben geen veld "Website-URL", dus ze worden aangeboden op elke pagina waar de extensie dit soort formulier herkent. Het veld "notities" wordt niet ingevuld. Na het invullen van deze drie categorieën wordt het formulier niet verstuurd.

Het veld "Website-URL" heeft drie modi:

- "Op de hele site toepassen"
- "Alleen op deze URL invullen"
- "Niet automatisch invullen"

Als de kluis is vergrendeld, heeft de pagina "Ontgrendelen". Login of wachtwoord kopiëren op een site die niet bij de adressen van het item hoort, vraagt om bevestiging: "Onbekende URL".

## Volgende stappen

- [Hulpmiddelen](../tools/index.md)
- [Mappen](../items/folders.md)
- [Apparaten](../account/devices.md)
- [Itemacties](../items/actions.md)

---
title: Boeking wijzigen
sidebar_position: 6
plans: [free, enterprise]
---

# Boeking wijzigen

De sectie "Boeking wijzigen" in Instellingen hangt af van of een Okkey-medewerker Enterprise heeft verbonden en of er een geldig licentiebestand is.

Op een installatie die alleen Free is, is de bloktitel "Huidig plan:". Daaronder: "U hebt toegang tot alle basisfuncties van Okkey." Erboven staat de kaart "Enterprise". De tekst is "Alle beschikbare functies voor teams en bedrijven". De kaartregels zijn "Onbeperkt aantal leden", "Onbeperkt aantal gedeelde kluizen", "Onbeperkte opslagruimte", "Aangepaste rollen", "Aangepaste Profielen" en "En andere...". Wat echt van Free verschilt, staat op [Abonnementen](../plans.md).

Nadat een Okkey-medewerker Enterprise heeft verbonden, maar vóór een geldig licentiebestand (of als het bestand niet wordt geaccepteerd), ziet de eigenaar één titel "Enterprise license" en de status "No signed license yet. Enterprise modules stay off until a verified license token is installed." of "Signed license is invalid - Enterprise modules stay off until a valid token is installed." Daarna de instance-fingerprint, de tip "Copy the fingerprint and paste it on the license portal to issue a token. Then upload the license file below.", en de knoppen "Copy fingerprint" en "Upload license file". Enterprise-functies blijven uit, en Free-limieten gelden. Op dit scherm is er geen kaart "Verzend Supportaanvraag".

Als de licentie is verlopen, toont hetzelfde blok de titel "Enterprise license" en de status "Signed license has expired - Enterprise create and edit are soft-locked. Existing data stays readable and deletable." U kunt Enterprise-functies niet maken of wijzigen; u kunt nog wel bekijken en verwijderen. "Monitoring" blijft in de zijbalk.

Na upload van een geldig bestand is de titel "Huidig abonnement: Enterprise". Daaronder: "U hebt toegang tot alle Okkey-functies voor teams en bedrijven". De status is "Signed license is active." Enterprise-functies staan aan.

De sectie is zichtbaar wanneer de rol de rij "Facturering" toestaat. Ingebouwde "Eigenaar" en "Beheerder" hebben die. "Gebruiker" kan werkruimte-instellingen niet openen. De verzoekknop werkt wanneer de rol wijzigingen op die rij toestaat.

## Verzoek aan het Okkey-team

1. Klik op "Verzend Supportaanvraag". Het venster "Licentieaanvraag" opent. De tekst is "Het Okkey-team neemt contact met u op over een zelf-gehoste licentie."
2. Vul "Antwoord e-maildres" en "Aantal werkruimteleden" in. Het aantal is een geheel getal, minstens 1. "Verzenden" blijft uitgeschakeld totdat de e-mail "@" bevat en het aantal is ingesteld. "Annuleren" sluit het venster.
3. Klik op "Verzenden". Zolang het verzoek nog moet worden verzonden, is de kaartstatus "Een verbindingsverzoek indienen". Na verzending: "Verbindingsverzoek ingediend" en de datum. De knop wordt "Opnieuw versturen".

Als mail inactief is, stuurt "Verzenden" geen bericht vanaf de server. Het mailprogramma opent met een voorbereid bericht naar `OKKEY_SALES_EMAIL`. De kaart toont het verzoek toch als ingediend. Hoe u mail aanzet, staat op [E-mail](../install/email.md).

Okkey accepteert hoogstens 3 verzoeken voor één werkruimte in rollerende 24 uur. Wanneer de limiet is bereikt, sluit het venster meteen en toont de kaart "Limiet van 3 licentieaanvragen in 24 uur bereikt. U kunt om {'{when}'} (over ongeveer {'{hours}'} uur) opnieuw verzenden." De knop blijft tot dan uitgeschakeld.

Een ongeldig e-mailadres in het venster toont "Voer een geldig e-mailadres in." Als verzenden mislukt: "Kan het verzoek niet verzenden. Probeer het later opnieuw."

## Licentiebestand

Nadat een Okkey-medewerker Enterprise heeft verbonden, ziet alleen de werkruimteeigenaar het paneel "Enterprise license": de instance-fingerprint, de tip "Copy the fingerprint and paste it on the license portal to issue a token. Then upload the license file below.", de knop "Copy fingerprint", en "Upload license file". Beheerders en gewone leden krijgen dit blok niet. Het paneel is beschikbaar vóór upload van een bestand en wanneer het bestand ongeldig of verlopen is. Zonder bestand, of als het bestand niet wordt geaccepteerd, blijven Enterprise-functies uit en gelden Free-limieten. Als de licentie is verlopen, kunt u Enterprise-functies niet maken of wijzigen; u kunt nog wel bekijken en verwijderen. Enterprise-functies gaan alleen aan met een geldig bestand.

Panelstatusteksten: geen bestand - "No signed license yet. Enterprise modules stay off until a verified license token is installed."; ongeldig bestand - "Signed license is invalid - Enterprise modules stay off until a valid token is installed."; verlopen - "Signed license has expired - Enterprise create and edit are soft-locked. Existing data stays readable and deletable."; actief - "Signed license is active."

Het bestand wordt op uw server gecontroleerd; dagelijks werk heeft geen internettoegang tot het licentieportaal nodig. Succes: "License accepted." Mislukking: "License rejected ({'{reason}'})." Wanneer de licentie bijna verloopt, is de tekst: "License expires in {'{days}'} day(s). Renew with a new offline license file."

Vernieuwing is een nieuw bestand, opnieuw geüpload door de eigenaar. Hoe u het bestand krijgt en welk openbaar adres u nodig hebt, staat op [Enterprise](../install/enterprise.md).

## Hoe te controleren

1. Log in als eigenaar op een installatie die alleen Free is. Instellingen, Boeking wijzigen toont "Huidig plan:" en de kaart "Enterprise" met "Verzend Supportaanvraag".
2. Log in als lid met de rol "Gebruiker". Er is geen item "Instellingen".
3. Stuur een verzoek met een werkend e-mailadres en een ledental. De kaart toont de verzendtijd en "Opnieuw versturen".
4. Nadat een Okkey-medewerker Enterprise heeft verbonden, maar vóór een geldig bestand, log in als eigenaar: Boeking wijzigen toont "Enterprise license", de status zonder bestand of met ongeldig bestand, de fingerprint, de tip van het licentieportaal, "Copy fingerprint" en "Upload license file". Enterprise-functies staan nog uit, en Free-limieten gelden. Een beheerder die geen eigenaar is, ziet het fingerprint- en uploadblok niet.
5. Wanneer de licentie is verlopen: de verlopen status; u kunt Enterprise-functies niet maken of wijzigen; u kunt nog wel bekijken en verwijderen.
6. Na upload van een geldig bestand: "Signed license is active." en "Huidig abonnement: Enterprise"; Enterprise-functies staan aan.

## Volgende stappen

- [Abonnementen](../plans.md)
- [Leden](./members.md)
- [Rollen](./roles.md)

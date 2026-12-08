---
title: Boeking wijzigen
sidebar_position: 6
plans: [free, enterprise]
---

# Boeking wijzigen

De sectie "Boeking wijzigen" in Instellingen hangt af van of een Okkey-medewerker Enterprise heeft verbonden en of er een geldig licentiebestand is.

Op een installatie die alleen Free is, is de bloktitel "Huidig plan:". Daaronder: "U hebt toegang tot alle basisfuncties van Okkey." Erboven staat de kaart "Enterprise". De tekst is "Alle beschikbare functies voor teams en bedrijven". De kaartregels zijn "Onbeperkt aantal leden", "Onbeperkt aantal gedeelde kluizen", "Onbeperkte opslagruimte", "Aangepaste rollen", "Aangepaste Profielen" en "En andere...". Wat echt van Free verschilt, staat op [Abonnementen](../plans.md).

Nadat een Okkey-medewerker Enterprise heeft verbonden, maar vóór een geldig licentiebestand (of als het bestand niet wordt geaccepteerd), ziet de eigenaar één titel "Enterprise-licentie" en de status "Nog geen ondertekende licentie. Enterprise-modules blijven uitgeschakeld totdat een geverifieerd licentietoken is geïnstalleerd." of "De ondertekende licentie is ongeldig — Enterprise-modules blijven uitgeschakeld totdat een geldig token is geïnstalleerd." Daarna de instance-fingerprint, de tip "Kopieer de vingerafdruk en plak deze op het licentieportaal om een token uit te geven. Upload daarna hieronder het licentiebestand.", en de knoppen "Vingerafdruk kopiëren" en "Licentiebestand uploaden". Enterprise-functies blijven uit, en Free-limieten gelden. Op dit scherm is er geen kaart "Verzend Supportaanvraag".

Als de licentie is verlopen, toont hetzelfde blok de titel "Enterprise-licentie" en de status "De ondertekende licentie is verlopen — aanmaken en bewerken van Enterprise-functies zijn zacht vergrendeld. Bestaande gegevens blijven leesbaar en verwijderbaar." U kunt Enterprise-functies niet maken of wijzigen; u kunt nog wel bekijken en verwijderen. "Monitoring" blijft in de zijbalk.

Na upload van een geldig bestand is de titel "Huidig abonnement: Enterprise". Daaronder: "U hebt toegang tot alle Okkey-functies voor teams en bedrijven". De status is "De ondertekende licentie is actief." Enterprise-functies staan aan.

De sectie is zichtbaar wanneer de rol de rij "Facturering" toestaat. Ingebouwde "Eigenaar" en "Beheerder" hebben die. "Gebruiker" kan werkruimte-instellingen niet openen. De verzoekknop werkt wanneer de rol wijzigingen op die rij toestaat.

## Verzoek aan het Okkey-team

1. Klik op "Verzend Supportaanvraag". Het venster "Licentieaanvraag" opent. De tekst is "Het Okkey-team neemt contact met u op over een zelf-gehoste licentie."
2. Vul "Antwoord e-maildres" en "Aantal werkruimteleden" in. Het aantal is een geheel getal, minstens 1. "Verzenden" blijft uitgeschakeld totdat de e-mail "@" bevat en het aantal is ingesteld. "Annuleren" sluit het venster.
3. Klik op "Verzenden". Zolang het verzoek nog moet worden verzonden, is de kaartstatus "Een verbindingsverzoek indienen". Na verzending: "Verbindingsverzoek ingediend" en de datum. De knop wordt "Opnieuw versturen".

Als mail inactief is, stuurt "Verzenden" geen bericht vanaf de server. Het mailprogramma opent met een voorbereid bericht naar `OKKEY_SALES_EMAIL`. De kaart toont het verzoek toch als ingediend. Hoe u mail aanzet, staat op [E-mail](../install/email.md).

Okkey accepteert hoogstens 3 verzoeken voor één werkruimte in rollerende 24 uur. Wanneer de limiet is bereikt, sluit het venster meteen en toont de kaart "Limiet van 3 licentieaanvragen in 24 uur bereikt. U kunt om {'{when}'} (over ongeveer {'{hours}'} uur) opnieuw verzenden." De knop blijft tot dan uitgeschakeld.

Een ongeldig e-mailadres in het venster toont "Voer een geldig e-mailadres in." Als verzenden mislukt: "Kan het verzoek niet verzenden. Probeer het later opnieuw."

## Licentiebestand

Nadat een Okkey-medewerker Enterprise heeft verbonden, ziet alleen de werkruimteeigenaar het paneel "Enterprise-licentie": de instance-fingerprint, de tip "Kopieer de vingerafdruk en plak deze op het licentieportaal om een token uit te geven. Upload daarna hieronder het licentiebestand.", de knop "Vingerafdruk kopiëren", en "Licentiebestand uploaden". Beheerders en gewone leden krijgen dit blok niet. Het paneel is beschikbaar vóór upload van een bestand en wanneer het bestand ongeldig of verlopen is. Zonder bestand, of als het bestand niet wordt geaccepteerd, blijven Enterprise-functies uit en gelden Free-limieten. Als de licentie is verlopen, kunt u Enterprise-functies niet maken of wijzigen; u kunt nog wel bekijken en verwijderen. Enterprise-functies gaan alleen aan met een geldig bestand.

Panelstatusteksten: geen bestand - "Nog geen ondertekende licentie. Enterprise-modules blijven uitgeschakeld totdat een geverifieerd licentietoken is geïnstalleerd."; ongeldig bestand - "De ondertekende licentie is ongeldig — Enterprise-modules blijven uitgeschakeld totdat een geldig token is geïnstalleerd."; verlopen - "De ondertekende licentie is verlopen — aanmaken en bewerken van Enterprise-functies zijn zacht vergrendeld. Bestaande gegevens blijven leesbaar en verwijderbaar."; actief - "De ondertekende licentie is actief."

Het bestand wordt op uw server gecontroleerd; dagelijks werk heeft geen internettoegang tot het licentieportaal nodig. Succes: "Licentie geaccepteerd." Mislukking: "Licentie geweigerd ({'{reason}'})." Wanneer de licentie bijna verloopt, is de tekst: "De licentie verloopt over {'{days}'} dag(en). Vernieuw met een nieuw offline licentiebestand."

Vernieuwing is een nieuw bestand, opnieuw geüpload door de eigenaar. Hoe u het bestand krijgt en welk openbaar adres u nodig hebt, staat op [Enterprise](../install/enterprise.md).

## Hoe te controleren

1. Log in als eigenaar op een installatie die alleen Free is. Instellingen, Boeking wijzigen toont "Huidig plan:" en de kaart "Enterprise" met "Verzend Supportaanvraag".
2. Log in als lid met de rol "Gebruiker". Er is geen item "Instellingen".
3. Stuur een verzoek met een werkend e-mailadres en een ledental. De kaart toont de verzendtijd en "Opnieuw versturen".
4. Nadat een Okkey-medewerker Enterprise heeft verbonden, maar vóór een geldig bestand, log in als eigenaar: Boeking wijzigen toont "Enterprise-licentie", de status zonder bestand of met ongeldig bestand, de fingerprint, de tip van het licentieportaal, "Vingerafdruk kopiëren" en "Licentiebestand uploaden". Enterprise-functies staan nog uit, en Free-limieten gelden. Een beheerder die geen eigenaar is, ziet het fingerprint- en uploadblok niet.
5. Wanneer de licentie is verlopen: de verlopen status; u kunt Enterprise-functies niet maken of wijzigen; u kunt nog wel bekijken en verwijderen.
6. Na upload van een geldig bestand: "De ondertekende licentie is actief." en "Huidig abonnement: Enterprise"; Enterprise-functies staan aan.

## Volgende stappen

- [Abonnementen](../plans.md)
- [Leden](./members.md)
- [Rollen](./roles.md)

---
title: Rollen
sidebar_position: 3
plans: [free, enterprise]
---

# Rollen

Een rol geeft toegang tot secties van de werkruimte-instellingen. Toegang tot items wordt ingesteld in [profielen](./profiles.md).

De sectietekst is: "Rollen regelen de toegang tot secties met werkruimte-instellingen en hun functionele gebieden."

Ingebouwde rollen kunnen niet worden gewijzigd of verwijderd. De ondertitel van de lijst is "Ingebouwde rollen kunnen niet worden gewijzigd of verwijderd".

| Rol | Lijsttekst | Toegang |
| --- | --- | --- |
| "Eigenaar" | "Heeft unieke machtigingen" | Volledige toegang tot instellingen. De eigenaar kan niet worden uitgenodigd, een andere rol krijgen, of uit leden worden verwijderd. |
| "Beheerder" | "Heeft volledige rechten" | Dezelfde instellingensecties als de eigenaar. |
| "Gebruiker" | "Geen toegang tot werkruimte-instellingen" | Werkruimte-instellingen zijn gesloten. Items worden nog steeds bepaald door het kluisprofiel. |

Rijen in de rechtentabel: "Algemeen", "E-mail", "Items", "capsules", "Rollen", "Profielen", "Leden", "Kluizen", "Facturering". "E-mail" zit tussen "Algemeen" en "Items" en opent de sectie [E-mail](../install/email.md). "Eigenaar" en "Beheerder" hebben die aan. "Gebruiker" niet. "Facturering en facturen" staat niet in het instellingenmenu. De rij "Facturering" hoort bij dezelfde matrix. Er is geen apart menu-item voor deze rij: dezelfde machtiging "Facturering" regelt de toegang tot "Boeking wijzigen".

Toegangsniveau: "Alles" geldt voor elk object, "Eigen maken" alleen voor objecten die dit lid heeft aangemaakt, "Geen" betekent geen toestemming. Aanmaken wordt apart aangezet: het is niet het niveau "Alles" of "Eigen maken". Als u bekijken uitzet, gaan de andere acties voor die sectie ook uit.

## Aangepaste rollen

"Aangepaste rollen" bestaan op Enterprise. "Aanmaken" opent "Gebruikersrol aanmaken".

Op Free heeft het blok "Aangepaste rollen" in plaats van de editor de ondertitel "Volledig aanpasbare rollen" en deze notitie:

"Deze functie is niet beschikbaar in u abonnement. Aanpassen Abonnement om aangepaste rollen te ontgrendelen."

De link "Aanpassen Abonnement" opent de sectie "Boeking wijzigen".

De editor stelt "Naam" en "Beschrijving" in. Een nieuwe rol start zonder rechten. Een aangepaste rol verwijderen verplaatst de leden en hun uitnodigingen naar de rol "Gebruiker". Een ingebouwde rol kan niet worden verwijderd.

## Hoe te controleren

1. Op Free ziet u de drie ingebouwde rollen en de notitie over aangepaste rollen. Er is geen knop "Aanmaken".
2. Log in als lid met de rol "Gebruiker". "Instellingen" is voor hen gesloten.
3. Op Enterprise maakt u een rol zonder rechten en wijst die toe met een uitnodiging. Het lid kan instellingen niet openen totdat bekijken voor de sectie is aangezet.
4. Verwijder die rol. Leden die die hadden, staan nu op de rol "Gebruiker".

## Volgende stappen

- [Profielen](./profiles.md)
- [Leden](./members.md)
- [Abonnementen](../plans.md)

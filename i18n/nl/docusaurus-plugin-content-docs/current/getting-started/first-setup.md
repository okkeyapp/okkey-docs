---
title: Eerste installatie
sidebar_position: 1
plans: [free, enterprise]
---

# Eerste installatie

Bij self-hosted installaties opent u `/setup` totdat de installatie is afgerond. De schermtitel is "Eerste installatie".

De eenmalige setupcode wordt door het installatieprogramma getoond. Als u die niet hebt, bekijk dan de API-logboeken. Voer de code op één regel in het veld "Setupcode" in en kies "Doorgaan".

Na 10 foute pogingen wordt de code geblokkeerd. Start de API-service opnieuw om hem te deblokkeren. Bij een normale installatie werkt dezelfde installatiecode na de herstart weer: de hash ervan blijft bewaard in het bestand `.env`. Een nieuwe code verschijnt alleen in de API-logboeken als die hash ontbreekt in `.env`.

## Setupstappen

1. "E-mail". Kies een providersjabloon of voer SMTP met de hand in. "Test-e-mail verzenden" controleert de server en activeert mail. U kunt mail overslaan met "Voorlopig overslaan". Later: "Instellingen", "E-mail". Zie [E-mail](../install/email.md).
2. "Server". Veld "Openbare app-URL" - de openbare basis-URL die in e-maillinks wordt gebruikt. Hetzelfde adres is nodig voor uitnodigingen en de licentie.
3. "Werkruimte". Naam van de werkruimte, optioneel een logo of kleur, "E-mail van de eigenaar", "Voornaam", "Achternaam (optioneel)". Optioneel "Leden uitnodigen (optioneel)" - adressen worden als tags ingevoerd. Knop "Doorgaan".
4. "Hoofdwachtwoord". Velden "Hoofdwachtwoord" en "Hoofdwachtwoord herhalen". Het wachtwoord heeft minstens 12 tekens, en de twee wachtwoorden moeten overeenkomen. Knop "Registreren".
5. "Herstelsleutel". U kunt de sleutel "Kopiëren" of "PDF downloaden". Daarna "Setup voltooien".

:::warning
Bewaar de herstelsleutel vóór "Setup voltooien". Daarna toont het scherm die niet opnieuw, en de server kan de sleutel niet herstellen.
:::

Als de registratie van het apparaat mislukt, toont het scherm een fout en de knop "Opnieuw proberen". Antwoorden uit eerdere stappen blijven beschikbaar zolang het tabblad open blijft.

Na "Setup voltooien" opent "Kluis is vergrendeld". Veld "Hoofdwachtwoord", knop "Ontgrendelen". De lijst met items opent niet vanzelf - ontgrendel eerst de kluis.

Deze stap maakt een werkruimte aan met de naam die u koos, en een "persoonlijke kluis". Een tweede werkruimte kan niet worden aangemaakt. Het abonnement van deze installatie is Free. Een Okkey-medewerker zet Enterprise aan. Zie [Abonnementen](../plans.md). Nieuwe mensen komen alleen binnen via een uitnodiging.

Opnieuw inloggen op dit apparaat opent hetzelfde scherm "Kluis is vergrendeld". Het accountmenu heeft "Mijn instellingen", "Apparaatinstellingen" en "Uitloggen". De taal wisselt in de kop. "RMS-server wijzigen" staat in de extensie.

Zodra er een account bestaat en mail actief is, gebruikt aanmelden met hetzelfde adres een eenmalige code. Totdat mail een testbericht heeft doorstaan, opent het hoofdwachtwoord na het e-mailadres. De bevestigingscode staat in de worker-logs. Zie [E-mail](../install/email.md).

## Tips

In de zijbalk, tussen "Documentatie" en het accountmenu, staat een blok "Tips". De pijlen "Vorige tip" en "Volgende tip" gaan door onvoltooide stappen. "Tips sluiten" verbergt het blok voor deze gebruiker in deze browser.

De tips zijn:

- "Pincode instellen" - opent "Ontgrendelen". Zie [Ontgrendelen](../account/unlock.md).
- "Tweefactorauthenticatie inschakelen" - opent "2FA-authenticatie". Zie [Tweefactorauthenticatie](../account/two-factor.md).
- "Kluis vergrendelen wanneer het apparaat vergrendelt" - opent "Beveiliging". Zie [Ontgrendelen](../account/unlock.md).
- "Server-e-mail configureren" - alleen eigenaar, alleen self-host, en alleen zolang mail inactief is; opent "E-mail". Zie [E-mail](../install/email.md).

Een voltooide tip verdwijnt. Pincode en kluisvergrendeling zijn apparaatinstellingen, dus de tips kunnen in een andere browser opnieuw verschijnen.

## Volgende stappen

- [Instellingen](../account/index.md)
- [Kluizen](../workspace/vaults.md)
- [Items](../items/index.md)
- [Browserextensie](../apps/extension.md)

---
title: Eerste installatie
sidebar_position: 1
plans: [free, enterprise]
---

# Eerste installatie

Zolang Okkey geen gebruikers heeft, wordt het eerste account zonder e-mail aangemaakt. Mail is voor deze stap niet vereist.

Zodra er een account bestaat en mail actief is, gebruikt aanmelden met hetzelfde adres een eenmalige code. Totdat mail een testbericht heeft doorstaan, opent het hoofdwachtwoord na het e-mailadres. De bevestigingscode staat in de worker-logs. Zie [E-mail](../install/email.md).

## Schermen

1. "Welkom bij Okkey". Veld "E-mail", knop "Inloggen".
2. Als er al gebruikers bestaan en mail actief is: "Bevestigingscode", 6 cijfers. Als mail inactief is: het hoofdwachtwoord en de knop "Inloggen". De bevestigingscode staat in de worker-logs.
3. "Registreren bij Okkey". Velden: "Voornaam", "Achternaam", "Hoofdwachtwoord", "Hoofdwachtwoord herhalen". Het wachtwoord heeft minstens 12 tekens, en de twee wachtwoorden moeten overeenkomen. Knop "Registreren".
4. "Bewaar uw herstelsleutel". U kunt de sleutel "Kopiëren" of "PDF downloaden".
5. "Kluis is vergrendeld". Veld "Hoofdwachtwoord", knop "Ontgrendelen". De kluis opent na ontgrendelen.

:::warning
Bewaar de herstelsleutel vóór "Volgende". Daarna toont het scherm die niet opnieuw, en de server kan de sleutel niet herstellen.
:::

Registratie maakt een werkruimte genaamd "Persoonlijk" en een "persoonlijke kluis" aan. Een tweede werkruimte kan niet worden aangemaakt. Het abonnement van deze installatie is Free. Een Okkey-medewerker zet Enterprise aan. Zie [Abonnementen](../plans.md).
Opnieuw inloggen op dit apparaat opent hetzelfde scherm "Kluis is vergrendeld". Het accountmenu heeft "Mijn instellingen", "Apparaatinstellingen" en "Uitloggen". De taal wisselt in de kop. "RMS-server wijzigen" staat in de extensie.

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

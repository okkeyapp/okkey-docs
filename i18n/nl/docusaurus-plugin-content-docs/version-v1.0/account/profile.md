---
title: Profiel
sidebar_position: 2
plans: [free, enterprise]
---

import HashRedirect from '@site/src/components/HashRedirect';

# Profiel

"Mijn instellingen" op Free en op Enterprise. Dit zijn uw naam, e-mail, taal, regio en hoofdwachtwoord. Het vensteradres is `?popup=settings`. Het item "Hoofdwachtwoord" is `?popup=settings|vault`.

<HashRedirect map={{"sign-in-methods": "account/#sign-in-methods", "two-factor-authentication": "account/two-factor", "recovery": "account/recovery", "trusted-devices": "account/recovery#trusted-devices", "trusted-contacts": "account/recovery#trusted-contacts"}} />

## Algemeen {#general}

De paginakop is "Algemene instellingen". Het blok "Accountbeveiliging" staat bovenaan.

| Instelling | Hoe te wijzigen |
| --- | --- |
| "Voornaam", "Achternaam" | De velden slaan vanzelf op. Toast: "Opgeslagen". |
| E-mail | "E-mailadres wijzigen" opent "E-mailadres wijzigen". |
| "Taal" | Deutsch, English, Español, Français, Nederlands, Português (Brasil), Русский. Dezelfde schakelaar "Taal" staat in de webheader. |
| "Woonregio" | Een lijst met de zoekopdracht "Regio zoeken...". |

### E-mailadres wijzigen

1. Klik op "E-mailadres wijzigen". Het venster toont "Huidig e-mailadres" en het veld "Nieuw e-mailadres".
2. Klik op "Volgende". Een 6-cijferige code gaat naar het nieuwe adres. De tekst is "Voer de 6-cijferige code in die is verzonden naar".
3. Klik op "Bevestigen". "Terug naar e-mail" keert terug naar het e-mailveld.

Een verkeerde code: "Ongeldige code. Probeer het opnieuw." Een verlopen code: "De code is verlopen. Ga terug en vraag een nieuwe code aan." Een adres dat al in gebruik is: "Dit e-mailadres is al in gebruik." Hetzelfde adres: "Dit is het huidige e-mailadres van uw account."

Thema en accent voor deze browser stelt u in bij [apparaatpersonalisatie](./devices.md#personalization).

## Hoofdwachtwoord {#master-password}

Het hoofdwachtwoord opent de kluis. De server slaat het niet op. De pagina toont "Laatste wijziging van het hoofdwachtwoord" en de knop "Hoofdwachtwoord wijzigen".

"Hoofdwachtwoord wijzigen" vraagt om "Huidig hoofdwachtwoord", "Nieuw hoofdwachtwoord" en "Nieuw hoofdwachtwoord bevestigen". De knop is "Wijzigen". Het nieuwe wachtwoord heeft minstens 12 tekens. Anders: "Het hoofdwachtwoord moet minstens 12 tekens bevatten". Een verkeerd huidig wachtwoord: "Het huidige hoofdwachtwoord is onjuist". Een mismatch: "Nieuwe wachtwoorden komen niet overeen".

"Hoofdwachtwoord vereisen" markeert zones waar toegang opnieuw moet worden bevestigd. Tot de zone is bevestigd, is het scherm "Toegang bevestigen".

- Secties: "Capsules", "Monitoring" (als dat item in het menu staat), "Hulpmiddelen", "Kluisinstellingen".
- Pop-ups: "Mijn instellingen", "Items", "Capsules", "Kluizen", "Mappen".
- Acties: "Verwijderen".

Inactiviteitstijd, vergrendelen bij slaap, klembord, biometrie en pincode stelt u in bij [Ontgrendelen](./unlock.md). Ze blijven op dit apparaat.

## Hoe te controleren

1. Open "Mijn instellingen", "Algemeen". U ziet "Voornaam", "Achternaam", "E-mailadres wijzigen", "Taal" en "Woonregio".
2. Wijzig de voornaam. "Opgeslagen" verschijnt, en de naam staat er na herladen nog.
3. "Hoofdwachtwoord wijzigen" met een nieuw wachtwoord korter dan 12 tekens toont de minimale-lengtetekst. Een wachtwoord van 12 tekens of meer gaat door.
4. Schakel onder "Hoofdwachtwoord vereisen" "Verwijderen" in. Een item verwijderen opent "Toegang bevestigen".

## Volgende stappen

- [Tweefactorauthenticatie](./two-factor.md)
- [Herstel](./recovery.md)
- [Ontgrendelen](./unlock.md)
- [Eerste setup](../getting-started/first-setup.md)

---
title: Ontgrendelen
sidebar_position: 6
plans: [free, enterprise]
---

# Ontgrendelen

De kluis vergrendelt op dit apparaat. Ze opent met het hoofdwachtwoord. Op ditzelfde apparaat kunt u een pincode en biometrie inschakelen. Andere apparaten hebben nog steeds het hoofdwachtwoord nodig. De instellingen hieronder gelden op Free en op Enterprise.

## Het scherm "Kluis is vergrendeld"

De kop is "Kluis is vergrendeld", en de tekst is "Voer uw hoofdwachtwoord in om te ontgrendelen". Het veld is "Hoofdwachtwoord", de knop is "Ontgrendelen", de link is "Hoofdwachtwoord vergeten?", en er is "Uitloggen".

Als biometrie aan staat, begint het scherm daarmee: "Wachten op biometrie…". Als dat mislukt: "Biometrie mislukt. Gebruik een andere ontgrendelingsmethode". Als er geen biometrie is en een pincode aan staat, opent het scherm op "Pincode". Vanaf het hoofdwachtwoord schakelt "Pincode gebruiken" naar de pincode, en "Hoofdwachtwoord gebruiken" schakelt terug.

Een verkeerd wachtwoord: "Onjuist hoofdwachtwoord". Een verkeerde pincode: "Foute pincode-code". Te veel pincodepogingen: "Te veel pogingen. Probeer het later opnieuw of gebruik u hoofdwachtwoord." Te veel wachtwoordpogingen: "Te veel aanmeldpogingen, probeer later opnieuw".

Het hoofdwachtwoord opent de kluis niet zonder verbinding met de server: "Voor het ontgrendelen van het masterwachtwoord is een verbinding met uw Okkey-server vereist." Pincode en biometrie werken nog steeds offline als u ze hebt ingeschakeld.

In de webapp leeft de kluissleutel alleen in het paginageheugen. Na het herladen van de pagina (F5) of opnieuw openen is de webkluis vergrendeld en toont "Kluis is vergrendeld". Ontgrendel met een pincode (indien ingeschakeld), biometrie (indien ingeschakeld) of het hoofdwachtwoord (vereist een verbinding met de server). In de browserextensie blijft de kluis ontgrendeld zolang de browser open is: het sluiten en opnieuw openen van de popup vergrendelt die niet. De kluis vergrendelt wanneer u de browser sluit.

Zolang het wachtwoord korter is dan 12 tekens, kan een hint na het inloggen zeggen dat u het mag blijven gebruiken. "Hoofdwachtwoord wijzigen" gaat naar de wijziging, en "Afwijzen" verbergt de hint.

## Beveiliging {#security}

Het item "Beveiliging" in "Apparaatinstellingen". Het adres is `?popup=settings|deviceSecurity`. Het bijschrift zegt dat de voorkeuren alleen voor de huidige browser gelden.

| Instelling | Wat het doet | Waarden |
| --- | --- | --- |
| "Time-out bij inactiviteit" | Na een pauze vergrendelt de kluis. Tot u zelf een duur kiest, is de pauze 15 minuten. | 1, 5, 15 en 30 minuten, 1 uur en 4 uur. |
| "Kluis vergrendelen wanneer het apparaat vergrendelt" | De kluis vergrendelt wanneer het apparaat in slaap gaat. | Standaard aan. |
| "Klembord wissen" | Een gekopieerd wachtwoord wordt van het klembord gewist. | "Nooit" (standaard), 10 en 30 seconden, 1, 2 en 5 minuten. "Nooit" laat het wachtwoord op het klembord. |

Het scherm "Toegang bevestigen" voor zones uit het [hoofdwachtwoord](./profile.md#master-password) probeert biometrie, dan de pincode, dan het hoofdwachtwoord, als die zijn ingeschakeld.

## Ontgrendelen op dit apparaat {#unlock}

Het item "Ontgrendelen". Het adres is `?popup=settings|deviceUnlock`.

| Instelling | Wat het doet |
| --- | --- |
| "Biometrisch ontgrendelen" | Opent de kluis met de apparaatbiometrie. Vereist een passkey of authenticator die de PRF-extensie ondersteunt. Als het systeem geen biometrie biedt, is de schakelaar niet beschikbaar. Als het apparaat of de browser PRF niet ondersteunt, kan biometrie niet worden ingeschakeld: "Dit apparaat of deze browser ondersteunt geen biometrisch ontgrendelen met de vereiste authenticator-extensie. Gebruik in plaats daarvan een pincode of het hoofdwachtwoord". "Biometrie instellen" schakelt het in, en "Biometrie opnieuw configureren" stelt het opnieuw in. |
| "Pincode" | Het venster "Pincode instellen": 6 cijfers en "Pincode bevestigen". De code wordt alleen op dit apparaat opgeslagen. De knoppen zijn "Volgende", "Terug" en "Opslaan". |

Biometrie vereist een beveiligde context, HTTPS of localhost. Als het apparaat die niet heeft: "Geen biometrie op dit apparaat (Touch ID, Face ID of Windows Hello)".

De sleutel die de kluis met biometrie opent, wordt elke keer van de authenticator afgeleid en niet op het apparaat opgeslagen.

Na deze update is eerder ingestelde biometrie uitgeschakeld. Stel die opnieuw in.

Biometrisch ontgrendelen werkt ook in de popup van de browserextensie. Als u de bevestiging annuleert, blijft de kluis vergrendeld; pincode en hoofdwachtwoord blijven beschikbaar.

## Herstelsleutel vereist {#recovery-key-required}

Als de herstelsleutel niet is aangemaakt, of nooit is bewaard, opent de kluis niet voor werk tot de sleutel is bewaard. Het scherm is "Bewaar uw herstelsleutel". De tekst is "Maak een herstelsleutel aan voordat u de kluis kunt gebruiken." De knop is "Herstelsleutel aanmaken".

De sleutel wordt dan één keer getoond: "Kopiëren" of "PDF downloaden", daarna "Doorgaan". "Doorgaan" werkt nadat u de sleutel hebt gekopieerd of gedownload. De waarschuwing is "We kunnen deze sleutel niet voor u herstellen. Nadat u doorgaat, wordt deze niet meer weergegeven." Als de sleutelstatus niet kon worden gelezen: "Kan de status van de herstelsleutel niet controleren. Probeer het opnieuw." en "Opnieuw proberen".

## Hoe te controleren

1. Vergrendel de kluis door inactiviteit of open het vergrendelscherm. "Kluis is vergrendeld" laat u binnen met het hoofdwachtwoord.
2. Zet in "Beveiliging" "Time-out bij inactiviteit" op "1 minuten" en wacht. De kluis vergrendelt vanzelf.
3. Stel in "Ontgrendelen" een 6-cijferige pincode in. Het volgende scherm "Kluis is vergrendeld" opent op de pincode. "Hoofdwachtwoord gebruiken" brengt het wachtwoordveld terug.
4. Ontgrendel de kluis in de webapp. Herlaad de pagina (F5). "Kluis is vergrendeld" verschijnt. Ontgrendel met de pincode als een pincode is ingeschakeld.
5. Open de kluis zonder een herstelsleutel te bewaren. "Herstelsleutel aanmaken" verschijnt. "Doorgaan" blijft niet beschikbaar tot de sleutel is gekopieerd of gedownload.

## Volgende stappen

- [Profiel](./profile.md)
- [Herstel](./recovery.md)
- [Apparaten](./devices.md)

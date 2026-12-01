---
title: Herstel
sidebar_position: 4
plans: [free, enterprise]
---

# Herstel {#recovery}

Het menu-item is "Herstel", en de kop is "Toegang herstellen". Het adres is `?popup=settings|recovery`. Stel een methode vooraf in. Als het hoofdwachtwoord is vergeten, kan de server het niet raden.

De herstelsleutel is op Free en op Enterprise. "Vertrouwde apparaten" en "Vertrouwde contacten" zijn op Enterprise. Op Free gaan de schakelaars niet aan, en de tekst eronder is "Deze herstelmethode vereist een betaald abonnement." De noot zegt "Aanvullende herstelmethoden (Vertrouwde apparaten en Vertrouwde contacten) zijn beschikbaar in betaalde abonnementen." De link "Wijzig uw abonnement" opent [Abonnement wijzigen](../workspace/plan.md).

## Herstelsleutel

Het bijschrift is "Deze sleutel helpt de toegang tot uw account te herstellen als u uw hoofdwachtwoord vergeet". Schakel de schakelaar "Herstelsleutel" in. De kluis moet ontgrendeld zijn, anders: "Ontgrendel uw kluis om de herstelsleutel te beheren."

De sleutel wordt alleen getoond wanneer u die zojuist hebt aangemaakt of opnieuw gegenereerd. "Kopiëren" en "PDF downloaden". De PDF-titel is "Okkey-herstelsleutel". De tekst zegt de sleutel offline te bewaren: iedereen met de sleutel kan toegang herstellen. Na kopiëren of downloaden toont "Sleutel gekopieerd of gedownload:" een markering. Tot die tijd staat er "nee".

De sleutel kan na aanmaken niet worden uitgeschakeld. "Opnieuw genereren" geeft een nieuwe en waarschuwt "Na het opnieuw genereren van de sleutel werkt de oude sleutel niet meer." De toast is "Herstelsleutel opnieuw gegenereerd". Om een al bewaarde sleutel te kopiëren, genereert u die opnieuw: "Genereer de sleutel opnieuw om deze opnieuw te kopiëren of te downloaden. De vorige sleutel werkt niet meer."

Dezelfde sleutel wordt bij registratie aangeboden: "Bewaar uw herstelsleutel". Als de sleutel niet is bewaard, opent het scherm met "Herstelsleutel aanmaken" voordat u de kluis kunt gebruiken. Zie [Ontgrendelen](./unlock.md#recovery-key-required).

### Inloggen met de sleutel

Op "Kluis is vergrendeld" opent "Hoofdwachtwoord vergeten?" "Hoofdwachtwoord vergeten?". De methode "Herstelsleutel" heeft een veld met de hint `XXXX-XXXX-XXXX-…`, "Nieuw hoofdwachtwoord", "Nieuw hoofdwachtwoord herhalen", en de knop "Toegang herstellen". Het nieuwe wachtwoord heeft minstens 12 tekens.

Na de wachtwoordwijziging zegt "Sla u nieuwe herstelsleutel op" dat de vorige sleutel niet meer geldig is. "Kopiëren" of "PDF downloaden", daarna "Doorgaan". De waarschuwing zegt dat de sleutel maar één keer wordt getoond, en dat u die na "Doorgaan" niet opnieuw kunt downloaden.

Als herstel draait in een browser die de kluis nog niet had, wordt die browser het vertrouwde apparaat, en worden de vorige vertrouwde apparaten ingetrokken. Ze moeten opnieuw worden bevestigd.

Een verkeerde sleutel: "Kan niet herstellen met deze herstelsleutel. Controleer de sleutel en probeer het opnieuw." Te veel pogingen: "Te veel aanmeldpogingen, probeer later opnieuw".

Een herstelverzoek via een vertrouwd apparaat of vertrouwde contacten is 1 uur geldig.

## Vertrouwde apparaten {#trusted-devices}

Alleen Enterprise. Het bijschrift is "Helpt uw account te herstellen via uw andere vertrouwde apparaten als u daarop bent ingelogd". Om het in te schakelen hebt u minstens twee vertrouwde apparaten nodig, en een daarvan is het huidige. Anders: "Voeg nog een vertrouwd apparaat toe voordat u deze herstelmethode inschakelt" en "Voeg eerst minstens 2 vertrouwde apparaten toe, inclusief dit apparaat."

Op "Hoofdwachtwoord vergeten?" is de methode "Vertrouwde apparaten", met de hint "Gebruik een ander apparaat dat dit account al vertrouwt".

1. Klik op "Herstel aanvragen vanaf vertrouwd apparaat". De tekst zegt een verzoek te starten en het daarna goed te keuren op een ander vertrouwd apparaat waar de kluis is ontgrendeld.
2. Op dat apparaat is het venster "Verzoek tot accountherstel". Bevestig alleen als u het apparaat herkent. De knoppen zijn "Bevestigen" en "Afwijzen". "Meer acties" bevat "Blok-apparaat".
3. Na "Goedgekeurd. Stel een nieuw hoofdwachtwoord in om te voltooien." stelt u het wachtwoord in en klikt u op "Toegang herstellen".

Een afgewezen verzoek: "Verzoek tot terugvordering afgewezen". Een verlopen: "Herstelverzoek is verlopen", met "Opnieuw beginnen". Als het apparaat permanent is geblokkeerd: "Dit apparaat is geblokkeerd", en inloggen vanaf deze browser is niet meer mogelijk.

## Vertrouwde contacten {#trusted-contacts}

Alleen Enterprise. Het bijschrift is "Voeg minstens 3 vertrouwde contacten toe die kunnen helpen bij het herstellen van toegang". Een contact moet al een Okkey-gebruiker zijn. Anders: "Het contact moet een bestaande Okkey-gebruiker zijn." U kunt uw eigen account niet uitnodigen: "U kunt uw eigen account niet uitnodigen."

"Toevoegen", het veld "E-mailadres van contact invoeren", "Uitnodiging versturen (N)". Zolang er minder dan drie zijn bevestigd: "N extra bevestigde contactpersonen nodig" en "Voeg eerst minstens 3 bevestigde contacten toe." Als er genoeg zijn, is de status "Klaar". Verwijderen vraagt "Vertrouwd contact verwijderen?".

De uitgenodigde persoon ziet "Uitnodiging als vertrouwd contact" en de knoppen "Accepteren" of "Weigeren". De lijst "Ik ben een vertrouwd contact" toont accounts die u kunt helpen. U kunt daarvandaan vertrekken: "Vertrouwde contacten verlaten?".

Op "Hoofdwachtwoord vergeten?" is de methode "Vertrouwde contacten", met de hint "Vraag u bevestigde vertrouwde contactpersonen om hulp".

1. Klik op "Hulp vragen aan vertrouwde contactpersonen".
2. Een contact met ontgrendelde kluis bevestigt hulp in "Een contactpersoon helpen om de toegang te herstellen". De knop is "Bevestig hulp bij herstel". De tekst vraagt alleen een persoon te bevestigen die u herkent. Voortgang: "Hulp bevestigd: N / M".
3. Als er genoeg hulp is, stelt u een nieuw hoofdwachtwoord in en klikt u op "Toegang herstellen".
4. Het verzoek kan worden ingetrokken met "Verzoek intrekken".

## Hoe te controleren

1. Schakel op Free in Herstel "Herstelsleutel" in, download de PDF en herlaad. De schakelaar blijft aan, "Kopiëren" is weg, en "Opnieuw genereren" is er.
2. Open op "Kluis is vergrendeld" "Hoofdwachtwoord vergeten?", voer de sleutel en een nieuw wachtwoord van minstens 12 tekens in. "Sla u nieuwe herstelsleutel op" verschijnt.
3. Op Free schakelt "Vertrouwde apparaten" niet in, en de tekst noemt een betaald abonnement.
4. Op Enterprise, met twee vertrouwde apparaten, schakelt de schakelaar "Vertrouwde apparaten" in. Met drie bevestigde contacten is de contactstatus "Klaar".

## Volgende stappen

- [Apparaten](./devices.md)
- [Ontgrendelen](./unlock.md)
- [Abonnementen](../plans.md)
- [Abonnement wijzigen](../workspace/plan.md)

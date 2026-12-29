---
title: Enterprise
sidebar_position: 6
plans: [free, enterprise]
---

# Enterprise

Enterprise is self-hosted Okkey met een grotere set functies. U installeert het zelf met de [installatiestappen](./free.md). Een Okkey-medewerker zet het abonnement daarna aan.

Dit is een beta. Er is nog geen onafhankelijke beveiligingsaudit geweest.

## Wat het abonnement toevoegt

De cijfers en de volledige lijst staan op [Abonnementen](../plans.md). Kort gezegd verschilt Enterprise van Free zo:

| Functie | Enterprise |
| --- | --- |
| Extra leden | volgens de licentie |
| Gedeelde kluizen | geen limiet |
| Aangepaste rollen en profielen | ja |
| Vertrouwde apparaten en vertrouwde contacten | ja |
| Geavanceerde capsule-instellingen: verloopdatum, wachtwoord en pogingenlimiet, alleen leden, goedkeuring van de eigenaar | ja |

Capsules, bestanden in items, ingebouwde rollen en profielen, de herstelsleutel, de generator, importeren en exporteren zijn ook op Free. Self-hosted heeft op Free al geen opslagplafond.

De kaart in Boeking wijzigen vermeldt "Onbeperkte opslagruimte" onder de regels. Vergelijk functies met de tabel op [Abonnementen](../plans.md).

## Hoe aanvragen

1. Open "Instellingen", "Boeking wijzigen". "Verzend Supportaanvraag" opent "Licentieaanvraag". Het venster zegt: "Het Okkey-team neemt contact met u op over een zelf-gehoste licentie."
2. Vul "Antwoord e-maildres" en "Aantal werkruimteleden" in. Kies "Verzenden".

Het bericht gaat naar `OKKEY_SALES_EMAIL` uit `.env`. Dat adres stelt u in tijdens de [installatie](./free.md). Okkey accepteert hoogstens 3 verzoeken van één werkruimte in rollerende 24 uur. De foutteksten staan op [Boeking wijzigen](../workspace/plan.md).

## Licentiebestand

Een Okkey-medewerker zet Enterprise aan. Die geeft een licentiebestand voor uw server uit: de werkruimteeigenaar kopieert de instance-fingerprint in "Instellingen", "Boeking wijzigen" en stuurt die naar het Okkey-team.

Alleen de werkruimteeigenaar uploadt het bestand, in dezelfde sectie "Boeking wijzigen". De controle draait op uw server; dagelijks werk heeft geen constante verbinding met het licentieportaal nodig.

"URL van openbare app" (ingesteld op de stap "Server" van de eerste-run-wizard of in "Instellingen", "E-mail", dezelfde waarde als `PUBLIC_APP_URL`) moet overeenkomen met het adres waarvoor de licentie is uitgegeven. Een licentie wordt niet uitgegeven of geaccepteerd voor `localhost`.

Verlenging is een nieuwe licentie, die de eigenaar opnieuw installeert. 30, 7 en 1 dag voordat het abonnement eindigt, ziet de eigenaar van de werkruimte in de webapp de banner "Enterprise-updates" met de einddatum van de updates. De herinneringsmails na 30, 7 en 1 dag gaan naar de eigenaar via dezelfde geverifieerde mail die is geconfigureerd in de installatiewizard en in Instellingen, E-mail - hetzelfde pad als eenmalige codes en uitnodigingen. Zolang mail inactief is, blijft alleen de in-app-herinnering.

Enterprise-functies gaan aan nadat de eigenaar een geldige licentie heeft geïnstalleerd die niet is verlopen. Zonder bestand, of als het bestand niet wordt geaccepteerd, gelden Free-limieten en blijven die functies uit. Nadat een Okkey-medewerker het abonnement al heeft verbonden, ziet de eigenaar de titel "Enterprise-licentie" in Boeking wijzigen, de instance-fingerprint, en kan een bestand uploaden ook als er nog geen licentie is. Meer detail onder [Wanneer de licentie eindigt](#when-the-license-ends).

Schermdetails staan op [Boeking wijzigen](../workspace/plan.md).

## Updates

Okkey-images worden op dezelfde manier bijgewerkt als op Free. De stappen staan op [Upgrade](../admin/upgrade.md). Werk Enterprise bij met de aparte [onlinefeed](../admin/upgrade.md#update-feeds), [Compose](../admin/upgrade.md#steps) of een offlinepakket. Voor een gesloten netwerk, zie [geïsoleerde modus](../admin/upgrade.md#isolated-mode).

Iedereen die is ingelogd, ziet de versie onderaan de zijbalk. "Systeemupdate" opent daarvandaan. De rij "Enterprise" is aanwezig wanneer de module is geïnstalleerd: het venster toont de versie en een korte SHA wanneer de installatie er een meldt. Details voor het venster en de core- en Enterprise-feeds staan op [Upgrade](../admin/upgrade.md#the-window-in-the-app).

## Wanneer de licentie eindigt {#when-the-license-ends}

Om Enterprise in te schakelen hebt u een geldige licentie nodig die niet is verlopen. De licentie voor uw eigen server betaalt u één keer. De datum waarop Enterprise-updates eindigen, staat in de webapp: "Instellingen", "Abonnement wijzigen". Bij al uitgegeven licenties is deze datum de einddatum van de licentie, en u hebt geen nieuwe licentie nodig.

Na het inschakelen blijft Enterprise voor altijd beschikbaar. Enterprise-updates komen tot de einddatum van de licentie, daarna niet meer. Alle Enterprise-functies blijven behouden. De enige beperking is het aantal leden dat in de licentie staat.

Updates van de Okkey-kern zijn altijd beschikbaar, ongeacht het abonnement op Enterprise-updates.

U kunt een licentie opnieuw uploaden onder "Abonnement wijzigen", op dezelfde manier als de eerste keer.

Dezelfde tekst staat op [Abonnementen](../plans.md#when-the-enterprise-license-ends).

## Hoe te controleren

1. Op een installatie die alleen Free is, toont Boeking wijzigen de kaart "Enterprise" en "Verzend Supportaanvraag".
2. Nadat een Okkey-medewerker Enterprise heeft verbonden, maar vóór een geldig licentiebestand (of als het bestand niet wordt geaccepteerd), ziet de eigenaar de titel "Enterprise-licentie" in Boeking wijzigen en de status "Nog geen ondertekende licentie. Enterprise-modules blijven uitgeschakeld totdat een geverifieerd licentietoken is geïnstalleerd." of "De ondertekende licentie is ongeldig - Enterprise-modules blijven uitgeschakeld totdat een geldig token is geïnstalleerd." Daarna de instance-fingerprint, de tip "Kopieer de vingerafdruk en plak deze op het licentieportaal om een token uit te geven. Upload daarna hieronder het licentiebestand.", en de knoppen "Vingerafdruk kopiëren" en "Licentiebestand uploaden". Enterprise-functies staan nog uit, Free-limieten gelden.
3. Als het abonnement is geëindigd: de Enterprise-functies en het betaalde aantal leden blijven zonder tijdslimiet behouden; gegevens en leden blijven ongewijzigd. Enterprise-updates komen niet meer binnen, updates van de Okkey-kern wel.
4. Na het installeren van een licentie: Abonnement wijzigen toont "De ondertekende licentie is actief. Enterprise-functies van deze build blijven onbeperkt werken." en de titel "Huidig abonnement: Enterprise".

## Volgende stappen

- [Abonnementen](../plans.md)
- [Boeking wijzigen](../workspace/plan.md)
- [Installatiestappen](./free.md)
- [Upgrade](../admin/upgrade.md)
- [Monitoring](../monitoring.md)

---
title: Velden en secties
sidebar_position: 3
plans: [free, enterprise]
---

# Velden en secties

Een item is een naam, tags, secties en velden. Geheime velden blijven verborgen tot u ze toont, zodat ze niet open op de kaart liggen.

Op de kaart: "Itemnaam" (tijdelijke tekst "Naam"), "Tags", "Pictogram uploaden" (JPG of PNG, anders "Kies een JPG- of PNG-afbeelding."). Opslaan: label "Opslaan in", kluis-tijdelijke tekst "Kluis selecteren", map "Geen map". Knoppen "Opslaan" en "Annuleren". Aangepaste velden en secties: "Veld toevoegen", "Sectie met veld toevoegen".

Presetsecties komen eerst. Aangepaste secties kunnen samen met hun velden opnieuw worden gerangschikt. Een aangepaste sectietitel gebruikt de tijdelijke tekst "Titel toevoegen". Een sectie verwijderen is "Wis sectie", wanneer de sectie dat toestaat. Een veld verwijderen is "Veld verwijderen". Verplichte presetvelden (login, wachtwoord, de eerste URL, API-naam, API-geheimen, kaartnummer, verloop, CVC, persoonlijke voor- en achternaam) worden zo niet verwijderd.

Het veld "Bestand" en de categorie "Beveiligde bestanden" verschijnen wanneer "Bestanden in items toestaan" aan staat. Die instelling is beschikbaar op Free en op Enterprise.

## Typen die u kunt toevoegen

Labels van typen die u kunt toevoegen:

| Type |
| --- |
| "Tekst" |
| "E-mail" |
| "Telefoon" |
| "Adres" |
| "Datum" |
| "Website-URL" |
| "Selectie" |
| "Tekst over meerdere regels" |
| "Geheim" |
| "TOTP" |
| "Herstelcodes" |
| "Bestand" |

"Wachtwoord" en CVC staan al op de presets "Login / Wachtwoord" en "Creditcard".

"Klantenkaart", "Voertuig" en "Reisboeking" zijn opgebouwd uit "Tekst", "Datum", "Selectie" en "Tekst over meerdere regels". "Klantenkaart", "Voertuig" en "Reisboeking" hebben geen veld "Website-URL". De modi "Op de hele site toepassen", "Alleen op deze URL invullen" en "Niet automatisch invullen" gelden niet voor hen: de extensie biedt deze items aan op elke pagina waar ze een formulier van die categorie herkent.

Een adres splits zich in "Straat", "Huis / gebouw", "Appartement", "Plaats/stad/wijk", "Provincie/staat", "Postcode", "Land". Landen zoeken: "Landen zoeken", leeg - "Geen landen gevonden".

Bestand: "Bestand uploaden", "Bestand wissen". Grootte limiet en extensies komen uit de werkruimte-instellingen. De hint toont het maximum.

Een datum opent een kalender.

TOTP toont de code en de resterende tijd. In het veldmenu: "Voer een nieuw TOTP-geheim in".

Herstelcodes: "Toon codes" / "Codes verbergen". In weergavemodus kunnen gebruikte codes worden afgevinkt.

Een geheim is standaard verborgen. "Waarde weergeven" toont het wanneer het veld geen eigen menu heeft.

## Veldtandwiel

Het tandwiel opent extra instellingen voor het veld. Het menu hangt af van het type.

| Veld | Items |
| --- | --- |
| Vast loginwachtwoord | "Wachtwoord tonen" / "Wachtwoord verbergen", "Generator". |
| Configureerbaar geheim | Soort: "Wachtwoord", "Geheim op één regel", "Geheim met meerdere regels". Daarna tonen en "Generator". Voor een wachtwoord zijn de toonlabels "Wachtwoord tonen"; voor een geheim "Geheim tonen". |
| TOTP | "Voer een nieuw TOTP-geheim in". |
| URL in de login-websitesectie | "Op de hele site toepassen", "Alleen op deze URL invullen", "Niet automatisch invullen". Dit gebruikt de [extensie](../apps/extension.md). |
| Telefoon | "Masker inschakelen" / "Masker Uitschakelen". Het masker verbergt het nummer tot het wordt uitgeschakeld. |
| CVC/PIN | "CVC/CVV weergeven" / "CVC/CVV verbergen". |
| Selectie | "Naar bewerkingsmodus" / "Bewerk-modus afsluiten". In bewerkingsmodus zijn de opties "Een waarde per regel". Lege lijst: "Geen items". |
| Tekst over meerdere regels | "Klikken om te kopiëren inschakelen" / "Klikken om te kopiëren uitschakelen". Met kopiëren uit kopieert één klik niet de hele tekst. |

De generator in het veld: lengte 4-128, sets "A-Z", "a-z", "0-9", "!@#$%^&*", "Kracht: ", "Tijd voor een pauze:", "Opnieuw genereren", "Invoegen", "Annuleren".

Een veld op de kaart kopiëren is "Kopiëren". Geheimen zitten niet in de lijstzoekopdracht.

Een nieuw item verlaten zonder op te slaan vraagt "Verlaten zonder op te slaan?" - "Alle ingevoerde gegevens gaan verloren." Knop "Doorgaan".

:::tip
URL-automatische-invulmodi staan in het tandwielmenu van het veld. Ze bepalen of de extensie het wachtwoord op de hele site of alleen op dit adres invult.
:::

## Volgende stappen

- [Categorieën en sjablonen](./categories.md)
- [Itemacties](./actions.md)
- [Browserextensie](../apps/extension.md)
- [Iteminstellingen](../workspace/index.md#items)

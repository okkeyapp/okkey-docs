---
title: Capsules
sidebar_position: 7
plans: [free, enterprise]
---

# Capsules

Een capsule deelt tekst, een bestand of een item via een link. De inhoud wordt op uw apparaat versleuteld. De ontvangerspagina zegt: "Gegevens worden alleen op uw apparaat gedecodeerd, de server ziet ze nooit". De server bewaart ciphertext en toegangsregels.

Zijbalkitem "Capsules". De lijsttekst zegt dat capsules versleutelde records zijn voor veilig delen via e-mail of chat.

Een capsule bestaat op Free en op Enterprise. Op self-hosted is een bestand in een capsule ook op Free. Geavanceerde toegangsinstellingen (een verloop, een ontvangerslijst, een wachtwoord, goedkeuring van de eigenaar en uw eigen weergavelimiet) bestaan op Enterprise. Een weergavelimiet die in de werkruimte-instellingen is gezet, geldt ook op Free.

Werkruimtebeleidsregels stelt u in bij [capsule-instellingen](./workspace/index.md#capsules). Als een lid geen capsules mag aanmaken, is aanmaken voor die persoon gesloten.

## Lijst

Knop "Capsule aanmaken". Zoeken: "Zoeken op naam…". Lege lijst: "Nog geen capsules".

Kolommen: "Naam", "Type", "Aangemaakt", "Bijgewerkt", "Actief", "Weergaven", "Beschermd met wachtwoord". Type: "Tekst", "Bestand", "Item". "Actief" en "Beschermd met wachtwoord" gebruiken "Ja" en "Nee".

Een rij kan worden geselecteerd. Het menu heeft "Deactiveren", "Activeren", "Verwijderen" en "Link kopiëren". Na aanmaken is de toast "capsule aangemaakt, link gekopieerd".

Verwijderen vraagt "capsule verwijderen?". De tekst is: "De capsule wordt definitief verwijderd. De link ervan werkt niet meer." Knop "Verwijderen". De capsule gaat niet naar de itemprullenbak.

## Nieuwe capsule

Venster "Nieuwe capsule" of "capsule bewerken". Veld "Naam".

Inhoud:

- "Tekst". Veld "Geheime tekst", tijdelijke tekst "Voer de tekst in die u wilt delen".
- "Bestand". "Bestand uploaden" en "Bestand verwijderen". Op self-hosted is dit type beschikbaar op Free. Grootte en extensies zijn hetzelfde als in [iteminstellingen](./workspace/index.md#items). Als een beleid het type uitzet, zegt de kaart: "Dit capsuletype is uitgeschakeld in de werkruimte-instellingen. U kunt alleen de capsule verwijderen."
- "Item". "Items zoeken", tijdelijke tekst "Zoeken". Een gewone query zoekt op titel, de in de lijst getoonde beschrijving en URL. Tags matchen alleen een query van de vorm `#tag`, en alleen bij exacte match zonder hoofdlettergevoeligheid. Open velden in het hoofddeel van het item worden ook doorzocht. Geheime velden niet. Daarna het veldbereik: "Alles", "Alles behalve" of "Geselecteerd".

"Geavanceerde instellingen" toont hoeveel blokken aan staan.

Op Free ontbreekt dit blok zolang "Weergaven beperken" in de werkruimte-instellingen 0 is. Als het getal boven nul ligt, opent het blok en bevat het alleen "Weergaven": het getal uit het beleid, dat niet kan worden gewijzigd, "Daarna:" op "Deactiveren", en het blok kan niet worden uitgeschakeld. De tooltip van de schakelaar is "Niet beschikbaar in u huidige abonnement".

Op Enterprise heeft het blok vijf instellingen. Als een werkruimtebeleid een blok al heeft aangezet, kan dat op de kaart niet worden uitgeschakeld.

| Blok | Wat die instelt |
| --- | --- |
| "Weergaven" | "Weergavelimiet:" en "Daarna:": "Deactiveren" of "capsule verwijderen". |
| "Tijd" | "Activeren:", "Deactiveren om:", "Verwijderen om:". Voorinstellingen: "Direct", "Nooit", "Over 15 minuten", "Over 1 uur", "Over 6 uur", "Over 12 uur", "Over 24 uur", "Na activering", of uw eigen datum. Deactivering eerder dan activering kan niet worden opgeslagen: "De deactiveringstijd mag niet eerder zijn dan de activeringstijd". |
| "Toegang" | "Gebruikers selecteren". Een vreemd e-mailadres voegt u toe met "… toevoegen". Een slecht adres: "Ongeldig e-mailadres". |
| "Wachtwoord" | "Stel het wachtwoord in:" en "Limiet voor mislukte pogingen:". Tijdens bewerken houdt een leeg veld ("Laat leeg om ongewijzigd te laten") het vorige wachtwoord. |
| "Goedkeuring" | "Goedkeuring van de eigenaar vereisen voordat het wordt weergegeven". |

"Deze instellingen als standaard gebruiken" onthoudt de blokken voor de volgende capsules.

:::tip
Op Free wordt een capsule zonder weergavebeleid aangemaakt zonder "Geavanceerde instellingen". Een verloop, een wachtwoord, een ontvangerslijst en goedkeuring verschijnen op Enterprise.
:::

## Ontvangerslink

De capsulepagina opent zonder aanmelden bij de kluis. Titel: "Okkey-beveiligingscapsule". De ontvanger ziet het wachtwoord ("Deze capsule is beveiligd met een wachtwoord", knop "Ontgrendelen"), het wachten op goedkeuring, de weergavelimiet of het verloop. Dat is wat de kaart heeft aangezet.

Kopieer de link met "Link kopiëren" en plak de hele link. Die bevat een fragment `#key=`. Als dat deel wordt afgeknipt, zegt de pagina dat de link geen ontsleutelingssleutel heeft.

Als het beleid "Alleen leden" is, ziet de ontvanger "Log in bij Okkey om deze capsule te bekijken" en de knop "Inloggen".

Verkeerd wachtwoord: "Onjuist wachtwoord". Pogingen op: "\"Poginglimiet overschreden". Weergavelimiet: "De weergavelimiet van deze capsule is bereikt". Een verloop of een uitgeschakelde capsule: "Deze capsule is niet beschikbaar, niet actief of is verlopen".

"Goedkeuring" toont de eigenaar het venster "Toegang tot capsule goedkeuren". Het verzoek toont "Apparaat", "Platform", "Land", "Plaats" en "Tijd". Land en plaats kunnen "Onbekend" zijn. Knoppen: "Goedkeuren", "Toegang weigeren". "Aan lokale adresboek toevoegen" blokkeert dat e-mailadres of die IP voor deze capsule. Tijdens het wachten ziet de ontvanger "Wachten op goedkeuring van de eigenaar…". Een weigering: "De eigenaar heeft de toegang tot deze capsule geweigerd".

## Zo controleert u

1. Maak op Free een "Tekst"-capsule zonder weergavebeleid. Er is geen blok "Geavanceerde instellingen". De toast zegt dat de link is gekopieerd. Open de link in een andere browser: de tekst is zichtbaar zonder aanmelden.
2. Zet in "Instellingen", "Capsules", "Weergaven beperken" op 1. Een nieuwe capsule toont "Weergaven" aan, het getal 1, "Daarna:" op "Deactiveren", en de schakelaar kan niet worden uitgeschakeld. Een tweede weergave van de link zegt dat de limiet is bereikt.
3. Zet het type "Bestand" uit in "Capsuletypes toestaan". In een nieuwe capsule is dat type niet beschikbaar.
4. Zet op Enterprise "Wachtwoord" aan en open de link. De pagina vraagt om "Wachtwoord voor capsule" voordat de tekst wordt getoond.

## Volgende stappen

- [Capsule-instellingen](./workspace/index.md#capsules)
- [Abonnementen](./plans.md)
- [Items](./items/index.md)

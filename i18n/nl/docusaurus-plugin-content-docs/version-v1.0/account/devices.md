---
title: Apparaten
sidebar_position: 5
plans: [free, enterprise]
---

import HashRedirect from '@site/src/components/HashRedirect';

# Apparaten

"Mijn apparaten" is de lijst met vertrouwde apparaten op het account. Die wordt gesynchroniseerd. "Apparaatinstellingen" gelden alleen in deze browser. Het lijstadres is `?popup=settings|devices`.

<HashRedirect map={{"security": "account/unlock#security", "unlock": "account/unlock#unlock"}} />

## Mijn apparaten {#my-devices}

De sectietekst zegt dat dit apparaten zijn die de kluis kunnen openen. Op Enterprise kunnen ze ook toegang herstellen als het hoofdwachtwoord kwijt is. Zie [Herstel](./recovery.md#trusted-devices).

Een "Nieuw apparaat" moet worden bevestigd. Tot dat zo is, opent het de kluis niet. Opnieuw inloggen vanaf hetzelfde apparaat terwijl goedkeuring nog openstaat, vervangt het vorige verzoek en voegt geen dubbele rij toe.

Op een vertrouwd apparaat met ontgrendelde kluis opent vanzelf een venster "Nieuw apparaat". De tekst is: "Iemand heeft vanaf een onbekend apparaat ingelogd op uw account. Als u dit niet was, tik dan op “Niet nu”." De kaart toont de apparaatnaam, het systeem, de datum, "IP", "Land" en "Plaats". Een leeg land of een lege plaats zegt "Onbekende locatie". De knop is "Apparaat vertrouwen". De toast is "Apparaat vertrouwd". "Niet nu" wijst het verzoek af. De toast op het vertrouwde apparaat is "Dit apparaat is geweigerd". Op het nieuwe apparaat is de kop "Dit apparaat is geweigerd", en "Opnieuw goedkeuring aanvragen" is beschikbaar.

Naast "Niet nu" staat het menu "Blokkeeropties": "1 uur blokkeren", "1 dag blokkeren", "Permanent blokkeren". De toast is "Apparaat geblokkeerd". De lijst "Geblokkeerde apparaten" toont de deadline of "Permanent geblokkeerd". Vandaar: "Deblokkeren" en "Vertrouwen". Hetzelfde verzoek staat in "Mijn apparaten" als het venster werd gesloten, of als de kluis op het vertrouwde apparaat nog vergrendeld is.

Een apparaat kan worden hernoemd via "Apparaatacties": "Hernoemen", het venster "Apparaat hernoemen", "Opslaan". "Intrekken" verwijdert het vertrouwen. Het huidige apparaat, gemarkeerd "Huidig apparaat", kan niet worden ingetrokken: "U kunt het apparaat dat u nu gebruikt niet intrekken."

### Wachten op goedkeuring

Op het nieuwe apparaat is de kop "Dit apparaat bevestigen". De tekst is: "Om uw kluis te ontgrendelen, keurt u deze login goed vanaf een van uw vertrouwde apparaten hieronder." Het accountprofiel wordt daarboven getoond. Daarna "Wachten op goedkeuring…" en de kop "Goedkeuren vanaf". Daaronder staat de lijst met apparaten die u al vertrouwt: naam en systeem. Als de lijst leeg is: "Er zijn nog geen vertrouwde apparaten beschikbaar. Open Okkey op een apparaat dat u al vertrouwt."

De knop is "Goedkeuren met passkey". Terwijl om de sleutel wordt gevraagd: "Wachten op de passkey…". Als deze passkey het apparaat in deze browser niet kan bevestigen, vraagt het scherm u te bevestigen vanaf een vertrouwd apparaat of toegang te herstellen met de herstelsleutel. Als er geen passkey is ingesteld voor een nieuw apparaat: "Er is geen passkey ingesteld om een nieuw apparaat goed te keuren. Ontgrendel Okkey op een apparaat dat u al vertrouwt en sta een passkey toe om apparaten goed te keuren." Geannuleerd: "Passkey-bevestiging is geannuleerd." Te veel pogingen: "Te veel pogingen. Wacht enkele minuten en probeer het opnieuw." Een bevestiging die al is gebruikt: "Die passkey-bevestiging is al gebruikt. Probeer het opnieuw." Elke andere fout: "Goedkeuring via passkey is mislukt. Probeer het opnieuw, of gebruik een vertrouwd apparaat of uw herstelsleutel."

Daarnaast staat de link "Herstellen met herstelsleutel".

Als deze login opnieuw moet worden goedgekeurd, verandert de tekst in: "Deze login moet opnieuw worden goedgekeurd. Vraag iemand op een vertrouwd apparaat om goed te keuren." Als de browser de sleutel die hij gebruikt om het apparaat te ondertekenen niet meer heeft, is de tekst: "Deze browser heeft geen apparaatontekeningssleutel meer. Herstel toegang met uw herstelsleutel - een ander vertrouwd apparaat is vereist om een sleutelwijziging goed te keuren."

Als de login is geweigerd, is de kop "Dit apparaat is geweigerd". De tekst is: "Een vertrouwd apparaat heeft deze login geweigerd. U kunt opnieuw goedkeuring aanvragen." De knop is "Opnieuw goedkeuring aanvragen". Als het apparaat is geblokkeerd, is de kop "Dit apparaat is geblokkeerd". De tekst is: "Een vertrouwd apparaat heeft deze login geblokkeerd. U kunt geen nieuwe goedkeuring aanvragen tot de blokkering eindigt." De deadline is "Geblokkeerd tot: {'{date}'}". Een permanente blokkering zegt "Dit apparaat is permanent geblokkeerd."

Na "Apparaat vertrouwen" gaat het nieuwe apparaat naar "Kluis is vergrendeld".

## Personalisatie {#personalization}

Thema en kleur van deze browser. Het adres is `?popup=settings|devicePersonalization`. Het groepsbijschrift zegt dat de voorkeuren alleen voor de huidige browser gelden.

| Instelling | Waarden |
| --- | --- |
| "Thema" | "Licht", "Donker", "Systeem". |
| "Accentkleur" | Het accentpalet. |
| "Accenttint" | "Tint neutrale vlakken met de geselecteerde accentkleur." |

De tegelkleur van de werkruimte wordt apart ingesteld, in de [algemene werkruimte-instellingen](../workspace/index.md#general).

## Hoe te controleren

1. Log in in een nieuwe browser. "Dit apparaat bevestigen" opent, met de lijst "Goedkeuren vanaf". Op een vertrouwd apparaat met ontgrendelde kluis opent "Nieuw apparaat" vanzelf.
2. "Apparaat vertrouwen" stuurt de nieuwe browser naar "Kluis is vergrendeld". "Niet nu" wijst het verzoek af: het vertrouwde apparaat toont de toast "Dit apparaat is geweigerd", en het nieuwe apparaat toont dezelfde kop en "Opnieuw goedkeuring aanvragen".
3. "Hernoemen" wijzigt de naam. "Intrekken" verwijdert een apparaat uit de lijst, behalve het huidige.
4. "Personalisatie": "Donker" wijzigt het thema alleen in deze browser.

## Volgende stappen

- [Ontgrendelen](./unlock.md)
- [Herstel](./recovery.md)
- [Profiel](./profile.md)

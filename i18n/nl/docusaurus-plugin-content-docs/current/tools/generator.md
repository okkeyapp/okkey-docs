---
title: Generator
sidebar_position: 2
plans: [free, enterprise]
---

# Generator

Drie tabbladen: "Wachtwoord", "Wachtzin", "Gebruikersnaam". Ze werken hetzelfde in de web-app en in de extensie. Het extensievenster staat in de [browserextensie](../apps/extension.md).

Het wachtwoord wordt in de browser gemaakt. Generatorinstellingen worden in deze browser onthouden en niet in de kluis geschreven. De generator is op Free en op Enterprise.

De vernieuwknop heet voor schermlezers "Opnieuw genereren". Kopiëren gebruikt de tooltip "Kopiëren", en "Gegenereerde waarde kopiëren" voor schermlezers.

## Wachtwoord {#password}

Lengte 4-128, standaard 16. Het schuifregelaarlabel is "Tekens: N". Standaardsets: "A-Z" aan, "a-z" aan, "0-9" aan, "!@#$%^&*" uit. Als u alle vier sets uitzet, blijft "a-z" aan.

Naast de waarde: "Kracht: " en "Tijd voor een pauze:". Sterkte: "Zwak", "Redelijk", "Goed", "Sterk", "Uitstekend". Kraaktijd: "Direct", "Uren", "Dagen", "Maanden", "Jaren", "Decennia", "Eeuwen", "Nooit". Dit is een entropieschatting, geen belofte hoe lang raden zou duren.

Dezelfde generator opent vanuit een item: "Generator" op een wachtwoordveld, daarna "Invoegen" of "Annuleren". Op de itemkaart heet de vernieuwknop "Opnieuw genereren".

## Wachtzin {#passphrase}

Woorden komen uit de grote EFF-lijst. Standaard zijn 3 woorden, scheidingsteken `-`, zonder hoofdletters en zonder cijfer. Woordbereik: 3-20. Het schuifregelaarlabel is "Woorden: N".

"Hoofdletters" zet de eerste letter van elk woord in hoofdletters. "Cijfer opnemen" voegt één cijfer 0-9 toe aan een willekeurig woord. "Woordscheidingsteken" is één teken. Als u meer typt, blijft het eerste teken. Een lege waarde wordt vervangen door `-`.

## Gebruikersnaam {#username}

Eén woord uit dezelfde lijst. "Hoofdletters". "Cijfer opnemen" voegt 4 cijfers van 0000 tot 9999 toe. Beide schakelaars staan standaard uit.

## Hoe te controleren

1. Open "Hulpmiddelen", "Generator". Het tabblad "Wachtwoord" is actief, de lengte is 16, en symbolen staan uit.
2. Zet "a-z", "A-Z" en "0-9" uit. "a-z" gaat weer aan, en het wachtwoord blijft niet leeg.
3. Op "Wachtzin" zet u 3 woorden en een scheidingsteken langer dan één teken. De waarde houdt het eerste teken.
4. Sluit het tabblad en open de generator opnieuw. De lengte en sets zijn hetzelfde, en er is geen nieuw item in de kluis geschreven.

## Volgende stappen

- [Items](../items/index.md)
- [Importeren](./import.md)
- [Iteminstellingen](../workspace/index.md#items)

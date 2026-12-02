---
title: Werkruimte-instellingen
sidebar_position: 1
plans: [free, enterprise]
---

import HashRedirect from '@site/src/components/HashRedirect';

# Werkruimte-instellingen

Het zijbalkitem "Instellingen" stelt de werkruimteregels in: de naam, bewaartermijn van de prullenbak, bestanden, capsules, wie instellingen kan zien, en wie items kan zien.

Op self-hosted heeft een eigenaar één werkruimte. Dat geldt op Free en op Enterprise. De eigenaar maakt die werkruimte tijdens de eerste serversetup. Een nieuwe persoon verschijnt alleen via uitnodiging en sluit zich meteen aan bij de werkruimte van de eigenaar. Een tweede werkruimte kan niet worden aangemaakt, en er is geen werkruimtewisselaar. Een verwijderd lid verliest de toegang tot de server. Een persoonlijke kluis in de werkruimte is geen aparte werkruimte.

De pagina opent op "Algemeen". Het instellingenmenu heeft aparte items: "E-mail", "Items", "capsules", "Rollen", "Profielen", "Leden", "Kluizen" en "Boeking wijzigen". "E-mail" is alleen self-hosted en zit direct na "Algemeen". "Facturering en facturen" staat niet in het menu.

Een rol opent instellingensecties. Een profiel opent items, velden en acties in een kluis.

:::tip
Een rol en een profiel doen ander werk. Een rol dekt werkruimte-instellingen. Een profiel dekt items in een kluis.
:::

<HashRedirect map={{"roles": "workspace/roles", "profiles": "workspace/profiles", "members": "workspace/members", "how-to-invite": "workspace/members#how-to-invite", "member-card": "workspace/members#member-card", "vaults": "workspace/vaults#vault-settings", "personal-vault": "workspace/vaults#personal-vault-settings", "shared-vaults": "workspace/vaults#shared-vault-settings"}} />

## Instellingensecties {#settings-sections}

| Sectie | Pagina |
| --- | --- |
| "Algemeen" | [Algemeen](#general) |
| "E-mail" | [E-mail](../install/email.md) |
| "Items" | [Items](#items) |
| "capsules" | [Capsules](#capsules) |
| "Rollen" | [Rollen](./roles.md) |
| "Profielen" | [Profielen](./profiles.md) |
| "Leden" | [Leden](./members.md) |
| "Kluizen" | [Kluizen](./vaults.md) |
| "Boeking wijzigen" | [Boeking wijzigen](./plan.md) |

Wie een sectie ziet, wordt bepaald door de rol. Ingebouwde rollen: "Eigenaar", "Beheerder", "Gebruiker". "Gebruiker" heeft geen toegang tot werkruimte-instellingen.

## Algemeen {#general}

Naam, logo en tegelkleur van de werkruimte.

| Instelling | Hoe te wijzigen |
| --- | --- |
| "Naam van werkruimte" | De naam die leden zien. Die wordt opgeslagen wanneer u het veld verlaat. |
| "Logo Uploaden", "Verwijder logo" | Het logobestand wordt in de persoonlijke kluis opgeslagen. Zonder persoonlijke kluis is uploaden niet beschikbaar: "Logo uploaden is niet beschikbaar: persoonlijke kluis niet gevonden." Zolang er geen logo is, staan "of" en "Kleur veranderen" naast de uploadknop. Wanneer een logo is geüpload, wordt de kleurbesturing vervangen door "Verwijder logo", en opnieuw uploaden heet nog steeds "Logo Uploaden". |
| "Kleur veranderen", "Aangepaste kleur" | Een van tien vooraf ingestelde kleuren, of uw eigen kleur uit 3 of 6 hex-cijfers. |

Het verwijderen van de werkruimte wordt in deze sectie op Free niet getoond.

## Items {#items}

Bewaartermijn van de prullenbak en de regels voor bestanden in items. Meer in [Items](../items/index.md).

| Instelling | Wat het doet | Hoe in te stellen |
| --- | --- | --- |
| "Bewaartermijn voor verwijderde items" | Na deze periode worden verwijderde items van de server verwijderd. Standaard is 30 dagen. | Een lijst: "1 dag", "3 dagen ", "7 dagen", "14 dagen", "30 dagen". |
| "Bestanden in items toestaan" | Staat het veld "Bestand" en de categorie "Beveiligde bestanden" toe. Standaard aan. | Een schakelaar. Op self-hosted is de instelling op Free en op Enterprise. |
| "Toegestane bestandsindelingen voor uploaden" | Een lijst met extensies. Standaard is `jpg`, `png`, `pdf`, `zip`, `rar`. | Getoond zolang de bestandsschakelaar aan staat. Een lege lijst beperkt extensies niet. |
| "Maximale Bestandsgrootte" | De groottelimiet van één bestand in een item. Standaard is 2. | Een getal van 1 tot 1024. De veldtekst is "Maximale bestandsgrootte in een item van 1 tot 1024 MB". |

Dezelfde limieten gelden voor bestanden uit een ZIP tijdens [importeren](../tools/import.md). Self-hosted heeft geen plafond op de totale grootte van de kluis.

## Capsules {#capsules}

Wie in de werkruimte capsules mag maken, en welke limieten verplicht zijn. Hoe een capsule er voor de ontvanger uitziet, staat in [Capsules](../capsules.md).

Capsules zelf, inclusief een bestand, bestaan op Free en op Enterprise. Op Free heeft deze pagina drie instellingen. De andere beleidsschakelaars bestaan op Enterprise.

| Instelling | Wat het doet | Abonnement |
| --- | --- | --- |
| "capsules toestaan" | Wie capsules maakt: "Niemand", "Iedereen", "Geselecteerd", "Iedereen behalve Kit.". "Geselecteerd" en "Iedereen behalve Kit." tonen "Selecteer leden type". Standaard is "Iedereen". | Free en Enterprise |
| "Capsuletypes toestaan" | Welke soorten kunnen worden gemaakt: "Tekst", "Bestand", "Item". "Alles" betekent alle drie. Een lege selectie blokkeert aanmaken. | Free en Enterprise |
| "Weergaven beperken" | Een weergavetelling. 0 verwijdert de limiet. Een getal boven nul zet het blok "Weergaven" op de kaart aan, en het kan daar niet worden uitgeschakeld. Op Free is de actie na de limiet vast: "Deactiveren". | Free en Enterprise |
| "Tijdgebonden deactivering vereisen" | Een deactiveringstijd is vereist. De optie "Nooit" verdwijnt. | Enterprise |
| "Toegangsinstellingen vereisen" | Het blok "Toegang" staat altijd aan. | Enterprise |
| "Gebruikerstoegang" | "Iedereen" of "Alleen leden". | Enterprise |
| "Wachtwoord vereisen:" | Het capsulewachtwoord staat altijd aan. | Enterprise |
| "Limiet voor wachtwoordpogingen" | Het aantal mislukte pogingen. 0 verwijdert de opgelegde limiet. | Enterprise |
| "Goedkeuring vereist" | Het tonen van de capsule wacht op de beslissing van de eigenaar, en dit kan op de kaart niet worden uitgeschakeld. | Enterprise |

Op Free kunnen geavanceerde instellingen op de capsule zelf niet worden aangezet. Als hier al een weergavelimiet is ingesteld, toont de kaart alleen een vergrendeld blok "Weergaven".

## Hoe te controleren

1. Open "Instellingen". "Algemeen" is eerst, daarna op self-hosted "E-mail", daarna "Items" en "capsules".
2. In "Items" is de schakelaar "Bestanden in items toestaan" beschikbaar op Free. Een leeg formatenveld snijdt extensies niet af, en het bestandsgroottegetal blijft tussen 1 en 1024.
3. In "capsules" op Free ziet u "capsules toestaan", "Capsuletypes toestaan" en "Weergaven beperken". De schakelaars voor wachtwoord, verloopdatum en goedkeuring ontbreken.
4. Zet "Weergaven beperken" boven nul en open "Capsule aanmaken". Het blok "Weergaven" staat aan en kan niet worden uitgeschakeld.

## Volgende stappen

- [Leden](./members.md)
- [Kluizen](./vaults.md)
- [Capsules](../capsules.md)
- [Abonnementen](../plans.md)

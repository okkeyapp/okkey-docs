---
title: Over Okkey
sidebar_position: 1
slug: /
plans: [free, enterprise]
---

# Over Okkey

Okkey is een wachtwoordmanager die u zelf installeert. Items worden op uw apparaat versleuteld. De server bewaart ciphertext en kan de kluizen niet lezen.

Deze pagina's gaan over self-hosted Okkey. U installeert het zelf en krijgt het Free-abonnement. Een Okkey-medewerker zet Enterprise aan. Zie [Abonnementen](./plans.md).

:::note
Dit is de documentatielijn v1.0. Deze dekt momenteel release [1.0.0-beta.5](https://github.com/okkeyapp/okkey/releases/tag/v1.0.0-beta.5). Latere 1.0.x-beta's en patches werken dezezelfde pagina's bij.
:::

Clients: web, mobiele app, desktop en een browserextensie. De broncode staat in [okkeyapp/okkey](https://github.com/okkeyapp/okkey).

## Hoe het product is opgebouwd

- **Gebruiker** - een account.
- **Apparaat** - een vertrouwd aanmeldapparaat. Een nieuw apparaat moet expliciet worden bevestigd.
- **Werkruimte** - een groep kluizen en leden. Op self-hosted heeft een eigenaar één werkruimte: uitgenodigde personen sluiten zich daarbij aan, en er zijn geen aparte persoonlijke werkruimtes.
- **Kluis** - een container met items met een eigen sleutel.
- **Item** - een login, een kaart, een notitie en andere categorieën.
- **Map** - uw eigen groepering van items. Alleen de map-eigenaar ziet die.
- **Capsule** - een versleutelde deelactie van tekst, een bestand of een item via een link.

De zijbalk heeft "Alle items", "Capsules", "Monitoring", "Hulpmiddelen", "Instellingen" en de secties "Kluizen" en "Mappen".

Free omvat capsules, inclusief een bestand, bestanden in items, ingebouwde rollen en profielen, de herstelsleutel, één gedeelde kluis, 10 extra leden, de generator, importeren en exporteren, en Monitoring. Op Enterprise hebben gedeelde kluizen geen limiet en kunt u extra leden volgens de licentie toevoegen. Vertrouwde apparaten en contacten, aangepaste rollen en profielen, en geavanceerde capsule-instellingen komen erbij. De vergelijking staat op [Abonnementen](./plans.md).

## Belangrijkste eigenschappen

| Eigenschap | Wat het betekent |
| --- | --- |
| [Q-Day ready](./security/qday.md) | Nieuwe items gebruiken hybride versleuteling: een klassiek schema en een post-kwantumschema. |
| [Bescherming](./security/keys.md) | De kluissleutel wordt samengesteld uit drie delen. De server bewaart de hele sleutel niet en ziet de platte tekst van items niet. |
| [Zero-knowledge](./security/zero-knowledge.md) | Versleuteling en ontsleuteling draaien op uw apparaat. |
| [Open source, inclusief versleuteling](./security/open-source.md) | De versleuteling is gepubliceerd in de openbare Okkey-repository. |

## Abonnementsbadges

Elke pagina toont welke abonnementen bevatten wat die pagina beschrijft. De vergelijking staat op [Abonnementen](./plans.md).

## Volgende stappen

- [Abonnementen](./plans.md)
- [Self-hosted-installatie](./install/index.md)
- [Beheer](./admin/index.md)
- [Functies](./security/index.md)
- [Eerste installatie](./getting-started/first-setup.md)
- [Account](./account/index.md)

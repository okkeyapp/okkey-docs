---
title: Bescherming
sidebar_position: 3
plans: [free, enterprise]
---

# Bescherming

Items worden op uw apparaat versleuteld. De server controleert de aanmelding, synchroniseert wijzigingen en bewaart ciphertext. De platte tekst van items en de hele kluissleutel bereiken de server niet.

## Gesplitste sleutel

De toegangssleutel wordt samengesteld uit drie delen:

| Deel | Waar het leeft |
| --- | --- |
| Serverdeel | Op de server. Dit deel alleen kan de kluis niet openen. |
| Apparaatdeel | De sleutel die het opent blijft op het apparaat. Sinds 1.0.0-beta.3 bewaart de server dit deel alleen in verzegelde vorm. |
| Wachtwoorddeel | Afgeleid van het hoofdwachtwoord. Het wachtwoord zelf wordt niet op de server opgeslagen. |

Om de kluis te openen haalt de client het serverdeel op, leest het apparaatdeel, leidt het wachtwoorddeel af en ontsleutelt pas daarna de kluissleutels.

Sinds 1.0.0-beta.3 staat een lek van de serverdatabase of een serverback-up niemand toe om het hoofdwachtwoord offline te brute-forcen. Zie [Lek van de serverdatabase](./server-db-leak.md).

## Kluissleutels en items

Elke kluis heeft een eigen sleutel. Items in de kluis worden met die sleutel versleuteld. Bestanden worden apart versleuteld en al versleuteld opgeslagen.

Wanneer de toegang verandert, wordt de kluissleutel geroteerd.

## Wat de toegang verder beperkt

- Een nieuw apparaat opent de kluis niet totdat u het bevestigt op een apparaat dat u al vertrouwt.
- Op self-hosted wordt het eerste account (eigenaar) aangemaakt in de eerste-installatiewizard op `/setup`, met de eenmalige setupcode van het installatieprogramma. Zie [Eerste installatie](../getting-started/first-setup.md). Aanmelden per e-mail gebruikt een eenmalige code.
- Tweede factor: "Authenticator-app" en "Back-upcodes".
- De kluis opent met het hoofdwachtwoord. Op dit apparaat kunt u een 6-cijferige pincode en biometrie inschakelen. Die worden niet naar andere apparaten gekopieerd.
- Voor sommige zones kunt u opnieuw bevestiging vragen: de secties "Capsules", "Monitoring" (op Enterprise), "Hulpmiddelen" en "Kluisinstellingen"; de vensters "Mijn instellingen", "Items", "Capsules", "Kluizen" en "Mappen"; en de actie "Verwijderen".
- Een profiel bepaalt welke items een lid ziet. Een rol bepaalt welke werkruimte-instellingen het kan openen.

Wachtwoordcontroles in monitoring draaien op het apparaat. Alleen een SHA-1-prefix wordt naar de lekdienst gestuurd. Het apparaat stuurt het wachtwoord zelf niet. Monitoring is op Enterprise. Zie [Monitoring](../monitoring.md).

## Volgende stappen

- [Lek van de serverdatabase](./server-db-leak.md)
- [Zero-knowledge](./zero-knowledge.md)
- [Q-Day ready](./qday.md)
- [Profiel](../account/profile.md)
- [Monitoring](../monitoring.md)

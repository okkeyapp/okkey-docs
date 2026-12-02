---
title: Lek van de serverdatabase
sidebar_position: 6
plans: [free, enterprise]
---

# Als de serverdatabase of een back-up lekt

:::note
sinds 1.0.0-beta.3
:::

De kluissleutel wordt op uw apparaat samengesteld uit drie delen. Hij wordt nooit als geheel opgeslagen.

- Het serverdeel wordt op de server opgeslagen. Dat deel alleen kan de kluis niet openen.
- Het apparaatdeel wordt op de server alleen in verzegelde vorm opgeslagen. Het kan worden geopend met een sleutel die op het apparaat blijft.
- Het wachtwoorddeel wordt afgeleid van het hoofdwachtwoord op het apparaat. Het wachtwoord zelf en dit deel verlaten het apparaat niet.

Dus staat een lek van de serverdatabase of een serverback-up niemand toe om het hoofdwachtwoord offline te brute-forcen. De dump heeft item-ciphertext en het serverdeel, maar zonder het apparaatdeel kan de kluissleutel niet opnieuw worden opgebouwd, en een geraden wachtwoord kan niet tegen de dump worden gecontroleerd.

Dit betekent niet dat de kluis in elke situatie beschermd is.

- Als een aanvaller de server volledig beheerst en de webclient vervangt, kan die het hoofdwachtwoord of de sleutel verkrijgen wanneer u de kluis in de browser ontgrendelt.
- Dit ontwerp beschermt niet tegen malware op uw apparaat.

Dit is een beta. Er is geen onafhankelijke beveiligingsaudit gedaan.

## Volgende stappen

- [Bescherming](./keys.md)
- [Zero-knowledge](./zero-knowledge.md)
- [Q-Day ready](./qday.md)
- [Open source](./open-source.md)

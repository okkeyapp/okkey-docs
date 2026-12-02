---
title: Q-Day ready
sidebar_position: 2
plans: [free, enterprise]
---

# Q-Day ready

Nieuwe items worden versleuteld met een hybride van een klassiek schema en een post-kwantumschema. Een zwakker profiel wordt niet gebruikt voor nieuwe items. Het Enterprise-abonnement verandert deze versleuteling niet.

Het item blijft beschermd, zelfs als een van de schema's in de loop van de tijd verzwakt.

## Wat de gegevens versleutelt

- Het hoofdwachtwoord wordt via Argon2id een sleutel.
- Iteminhoud, bijlagen en capsules worden versleuteld met XChaCha20-Poly1305.
- De hybride bescherming gebruikt X25519 en ML-KEM-768.
- Belangrijke acties voor kluistoegang worden ondertekend met Ed25519 samen met een post-kwantumbinding.

Versleuteling draait op uw apparaat.

## Volgende stappen

- [Bescherming](./keys.md)
- [Zero-knowledge](./zero-knowledge.md)
- [Installatiestappen](../install/free.md)

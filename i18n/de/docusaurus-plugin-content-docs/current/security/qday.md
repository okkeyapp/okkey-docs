---
title: Q-Day ready
sidebar_position: 2
plans: [free, enterprise]
---

# Q-Day ready

Neue Einträge werden mit einem Hybrid aus einem klassischen und einem postquantenen Verfahren verschlüsselt. Ein schwächeres Profil wird für neue Einträge nicht verwendet. Der Tarif Enterprise ändert diese Verschlüsselung nicht.

Der Eintrag bleibt geschützt, auch wenn eines der Verfahren mit der Zeit schwächer wird.

## Was die Daten verschlüsselt

- Das Master-Passwort wird über Argon2id zu einem Schlüssel.
- Eintragsinhalte, Anhänge und Kapseln werden mit XChaCha20-Poly1305 verschlüsselt.
- Der Hybridschutz nutzt X25519 und ML-KEM-768.
- Wichtige Aktionen für den Tresorzugriff werden mit Ed25519 zusammen mit einer postquantenen Bindung signiert.

Die Verschlüsselung läuft auf Ihrem Gerät.

## Nächste Schritte

- [Schutz](./keys.md)
- [Zero-knowledge](./zero-knowledge.md)
- [Installationsschritte](../install/free.md)

---
title: Zero-knowledge
sidebar_position: 4
plans: [free, enterprise]
---

# Zero-knowledge

De server ziet geen ontsleutelde items, het hoofdwachtwoord of de hele kluissleutel. Versleuteling en ontsleuteling draaien op uw apparaat. Ook een serverbeheerder kan kluisinhoud niet lezen.

Hoe kluisgegevens bewegen:

1. Het apparaat versleutelt het item.
2. De server bewaart de ciphertext.
3. Het apparaat ontsleutelt het item wanneer u de kluis opent.

## Wat op de server wordt opgeslagen

- Accounts, apparaten en kluisdetails.
- Sessies en de mailwachtrij.
- Versleutelde bestanden.

Sinds 1.0.0-beta.3 wordt het apparaatdeel op de server alleen in verzegelde vorm opgeslagen. Een lek van de serverdatabase of een serverback-up staat niemand toe om het hoofdwachtwoord offline te brute-forcen. Zie [Lek van de serverdatabase](./server-db-leak.md).

De server maakt de aanmeldcode en stuurt die per e-mail wanneer mail actief is. Als mail op deze server niet is geconfigureerd, staat de bevestigingscode in de worker-logs. Voer `docker compose logs worker` uit. Of log in met uw hoofdwachtwoord. Zie [E-mail](../install/email.md). De aanmeldcode is gescheiden van de kluisinhoud.

Voor capsules worden land en stad van een verzoek op de server zelf opgelost wanneer die functie aan staat. Het adres van de aanvrager wordt niet naar een derde partij gestuurd. Op een normale installatie staat deze functie uit.

Een controle op gelekte wachtwoorden stuurt alleen het begin van een hash. Het volledige wachtwoord maakt geen deel uit van het verzoek.

Het Enterprise-abonnement verandert de versleuteling niet.

## Volgende stappen

- [Bescherming](./keys.md)
- [Lek van de serverdatabase](./server-db-leak.md)
- [Open source](./open-source.md)
- [Monitoring](../monitoring.md)
- [Capsules](../capsules.md)

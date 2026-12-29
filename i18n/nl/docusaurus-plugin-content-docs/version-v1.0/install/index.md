---
title: Self-hosted-installatie
sidebar_position: 1
plans: [free, enterprise]
---

# Self-hosted-installatie

Self-hosted zet Okkey op uw machine. Versleuteling blijft op uw apparaat, zodat kluisinhoud niet vanaf de server kan worden gelezen.

Dit is een beta. Er is nog geen onafhankelijke beveiligingsaudit geweest.

Een installatie die u zelf doet, draait op Free. Een Okkey-medewerker zet Enterprise aan. Wat elk abonnement bevat, staat op [Abonnementen](../plans.md).

Alleen Docker Compose wordt ondersteund. Kubernetes en Helm zijn gepland en horen niet bij v1.0.0.

## Welke kiezen

| Optie | Wanneer die past |
| --- | --- |
| Free | U installeert Okkey zelf. Capsules, bestanden in items, één gedeelde kluis en 10 extra leden zijn inbegrepen. |
| Enterprise | U hebt aangepaste rollen en profielen nodig, gedeelde kluizen zonder limiet en leden volgens de licentie, geavanceerde capsules en geavanceerd herstel. Neem contact op met het Okkey-team. Zie [Enterprise](./enterprise.md). |

Beide opties draaien op uw machine. De vergelijking staat op [Abonnementen](../plans.md).

## Waar te beginnen

1. Controleer de [vereisten](./requirements.md).
2. Installeer Okkey met de [installatiestappen](./free.md).
3. Als de site vanaf andere machines op naam moet openen, stel een [domein en TLS](./domain-tls.md) in.
4. Voor mail en uitnodigingen stelt u [e-mail](./email.md) in.
5. Maak het eerste account in de [eerste installatie](../getting-started/first-setup.md).

Gegevenskopieën, upgrades en terugkeer naar een eerdere kopie staan in [Beheer](../admin/index.md).

## Hoe te controleren

Na installatie opent de web-app op het adres dat de installer afdrukt. Op dezelfde machine antwoordt `http://127.0.0.1:4000/health` met `"status": "ok"`. De opdrachten staan op [Installatiestappen](./free.md).

## Volgende stappen

- [Vereisten](./requirements.md)
- [Installatiestappen](./free.md)
- [Domein en TLS](./domain-tls.md)
- [E-mail](./email.md)
- [Enterprise](./enterprise.md)
- [Als de installatie stopt](./troubleshooting.md)
- [Beheer](../admin/index.md)
- [Abonnementen](../plans.md)

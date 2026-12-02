---
title: Vereisten
sidebar_position: 2
plans: [free, enterprise]
---

# Serververeisten

Alleen Docker Compose wordt ondersteund. Kubernetes en Helm zijn gepland en horen niet bij v1.0.0. U hoeft de repository voor een normale installatie niet te klonen.

Free en Enterprise delen deze vereisten. Een Okkey-medewerker zet Enterprise na de installatie aan. Zie [Enterprise](./enterprise.md).

## Programma's

| Programma | Waarom |
| --- | --- |
| Docker Engine 28.0 of nieuwer | Publiceert de API-poort alleen op `127.0.0.1`. Op een oudere Engine konden andere machines op hetzelfde netwerk dat adres nog bereiken. |
| Docker Compose-plugin | `docker compose version` moet slagen. |
| `curl` en `bash` | Het installatiescript downloaden en uitvoeren. |
| [cosign](https://docs.sigstore.dev/cosign/system_config/installation/) | Controleert de handtekeningen van de images `api`, `web` en `worker`. Zonder cosign stopt de installatie. |

## Resources

De installer stelt geen CPU-aantal of schijfgrootte in. De vereisten voor de eerste stabiele release, voor één machine en een klein team, noemen:

- 2 vCPU;
- 4 GB RAM;
- 20 GB SSD voor de database en bestanden, zonder kopieën.

Dit is een basislijn. Meer mensen en meer bestanden hebben meer ruimte nodig.

Geteste afhankelijkheidsversies in deze levering: Postgres 16, Redis 7 en S3-compatibele bestandsopslag (Compose gebruikt MinIO).

## Wat start

| Onderdeel | Doel |
| --- | --- |
| Web | De browserinterface. Standaardpoort `8080` (`WEB_PORT`). |
| API | Accepteert verzoeken en werkt de database bij bij start. Standaardpoort `4000` (`API_PORT`), alleen op `127.0.0.1`. |
| Achtergrondtaken | Verstuurt mail en verwijdert verlopen items en capsules. |
| Postgres | Gebruikers, apparaten en metadata. |
| Redis | Sessies en de mailwachtrij. |
| Bestandsopslag | Versleutelde bijlagen. |

Een andere machine kan de API-poort niet rechtstreeks openen. Netwerktoegang heeft een [domein en TLS](./domain-tls.md) nodig.

## Hoe te controleren

Op de machine die Okkey zal draaien:

```bash
docker --version
docker compose version
command -v curl
command -v bash
command -v cosign
```

De Docker-regel moet versie 28 of hoger tonen. Elk van de andere opdrachten moet ook iets afdrukken.

## Volgende stappen

- [Installatiestappen](./free.md)
- [Domein en TLS](./domain-tls.md)
- [Als de installatie stopt](./troubleshooting.md)

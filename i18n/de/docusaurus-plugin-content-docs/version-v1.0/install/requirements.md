---
title: Anforderungen
sidebar_position: 2
plans: [free, enterprise]
---

# Serveranforderungen

Nur Docker Compose wird unterstützt. Kubernetes und Helm sind geplant und gehören nicht zu v1.0.0. Sie müssen das Repository für eine normale Installation nicht klonen.

Free und Enterprise teilen diese Anforderungen. Ein Okkey-Mitarbeiter schaltet Enterprise nach der Installation ein. Siehe [Enterprise](./enterprise.md).

## Programme

| Programm | Warum |
| --- | --- |
| Docker Engine 28.0 oder neuer | Veröffentlicht den API-Port nur auf `127.0.0.1`. Auf einer älteren Engine könnten andere Maschinen im selben Netzwerk diese Adresse trotzdem erreichen. |
| Docker Compose-Plugin | `docker compose version` muss gelingen. |
| `curl` und `bash` | Installationsskript herunterladen und ausführen. |
| [cosign](https://docs.sigstore.dev/cosign/system_config/installation/) | Prüft die Signaturen der Images `api`, `web` und `worker`. Ohne cosign stoppt die Installation. |

## Ressourcen

Der Installer setzt keine CPU-Anzahl und keine Festplattengröße. Die Anforderungen für die erste stabile Version, für eine Maschine und ein kleines Team, nennen:

- 2 vCPU;
- 4 GB RAM;
- 20 GB SSD für Datenbank und Dateien, ohne Kopien.

Das ist eine Basislinie. Mehr Personen und mehr Dateien brauchen mehr Platz.

In dieser Lieferung getestete Abhängigkeitsversionen: Postgres 16, Redis 7 und S3-kompatibler Dateispeicher (Compose nutzt MinIO).

## Was startet

| Teil | Zweck |
| --- | --- |
| Web | Die Browseroberfläche. Standardport `8080` (`WEB_PORT`). |
| API | Nimmt Anfragen entgegen und aktualisiert die Datenbank beim Start. Standardport `4000` (`API_PORT`), nur auf `127.0.0.1`. |
| Hintergrundjobs | Sendet Mail und löscht abgelaufene Einträge und Kapseln. |
| Postgres | Benutzer, Geräte und Metadaten. |
| Redis | Sitzungen und die Mail-Warteschlange. |
| Dateispeicher | Verschlüsselte Anhänge. |

Eine andere Maschine kann den API-Port nicht direkt öffnen. Netzwerkzugriff braucht eine [Domain und TLS](./domain-tls.md).

## So prüfen Sie

Auf der Maschine, die Okkey ausführen soll:

```bash
docker --version
docker compose version
command -v curl
command -v bash
command -v cosign
```

Die Docker-Zeile muss Version 28 oder höher zeigen. Jeder der anderen Befehle muss ebenfalls etwas ausgeben.

## Nächste Schritte

- [Installationsschritte](./free.md)
- [Domain und TLS](./domain-tls.md)
- [Wenn die Installation stoppt](./troubleshooting.md)

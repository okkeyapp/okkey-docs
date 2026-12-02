---
title: Self-hosted-Installation
sidebar_position: 1
plans: [free, enterprise]
---

# Self-hosted-Installation

Self-hosted stellt Okkey auf Ihrer Maschine bereit. Die Verschlüsselung bleibt auf Ihrem Gerät, sodass Tresorinhalte vom Server nicht gelesen werden können.

Dies ist eine Beta. Es gab noch kein unabhängiges Sicherheitsaudit.

Eine Installation, die Sie selbst vornehmen, läuft auf Free. Ein Okkey-Mitarbeiter schaltet Enterprise ein. Was jeder Tarif enthält, steht unter [Tarife](../plans.md).

Nur Docker Compose wird unterstützt. Kubernetes und Helm sind geplant und gehören nicht zu v1.0.0.

## Welche Option passen

| Option | Wann sie passt |
| --- | --- |
| Free | Sie installieren Okkey selbst. Kapseln, Dateien in Einträgen, ein geteilter Tresor und 10 zusätzliche Mitglieder sind enthalten. |
| Enterprise | Sie brauchen Monitoring, benutzerdefinierte Rollen und Profile, geteilte Tresore und Mitglieder ohne Limit, erweiterte Kapseln und erweiterte Wiederherstellung. Kontaktieren Sie das Okkey-Team. Siehe [Enterprise](./enterprise.md). |

Beide Optionen laufen auf Ihrer Maschine. Der Vergleich steht unter [Tarife](../plans.md).

## Wo Sie starten

1. Prüfen Sie die [Anforderungen](./requirements.md).
2. Installieren Sie Okkey mit den [Installationsschritten](./free.md).
3. Wenn die Site von anderen Maschinen per Namen erreichbar sein soll, richten Sie eine [Domain und TLS](./domain-tls.md) ein.
4. Für Mail und Einladungen richten Sie [E-Mail](./email.md) ein.
5. Erstellen Sie das erste Konto in der [ersten Einrichtung](../getting-started/first-setup.md).

Datenkopien, Aktualisierungen und die Rückkehr zu einer früheren Kopie stehen unter [Administration](../admin/index.md).

## So prüfen Sie

Nach der Installation öffnet sich die Web-App unter der Adresse, die der Installer ausgibt. Auf derselben Maschine antwortet `http://127.0.0.1:4000/health` mit `"status": "ok"`. Die Befehle stehen unter [Installationsschritte](./free.md).

## Nächste Schritte

- [Anforderungen](./requirements.md)
- [Installationsschritte](./free.md)
- [Domain und TLS](./domain-tls.md)
- [E-Mail](./email.md)
- [Enterprise](./enterprise.md)
- [Wenn die Installation stoppt](./troubleshooting.md)
- [Administration](../admin/index.md)
- [Tarife](../plans.md)

---
title: Monitoring
sidebar_position: 9
plans: [enterprise]
---

# Monitoring

"Monitoring" steht in der Seitenleiste auf Enterprise. Free hat keinen solchen Eintrag. Die Seite betrachtet Einträge, auf die Sie im aktuellen Arbeitsbereich zugreifen können, und zeigt schwache, wiederverwendete und andere riskante Passwörter. Die Berechnung läuft auf Ihrem Gerät. Das Kartenabzeichen ist "Beta".

Der Seitentext sagt, dass der Score aus Einträgen berechnet wird, auf die Sie zugreifen können, dass die Analyse lokal läuft und keine Statistiken über Ihre Daten erfasst.

Wenn es keine Passwörter gibt, lautet die Überschrift "Noch nichts zu analysieren" und die Schaltfläche "Zu den Einträgen". Wenn keine Probleme gefunden werden, lautet die Überschrift "Alles sieht gut aus".

"Anzeigen" öffnet die Eintragsliste mit einem bereits gewählten Filter. Tresor-Bereich: "Alle Tresore", "Persönlich", "Geteilt".

## Karten

| Karte | Was sie abdeckt |
| --- | --- |
| "Gesamtscore" | Das Gesamtniveau über Einträge, auf die Sie im Arbeitsbereich zugreifen können. Niveaubeschriftungen: "Ausgezeichnet", "Gut", "Mittel", "Schwach". |
| "Passwortstärke" | Anteile von "stark", "mittel" und "schwach". Der Zähler heißt "Passwörter". |
| "Wiederverwendete Passwörter" | Dasselbe Passwort über mehrere Konten. |
| "Schwache Passwörter" | Passwörter, die leichter zu erraten sind. |
| "Kompromittierte Passwörter" | Passwörter aus bekannten Leaks. Die Prüfung nutzt Have I Been Pwned: nur ein SHA-1-Hash-Präfix wird an den Server gesendet. Das Gerät sendet nicht das vollständige Passwort. |
| "Veraltete Passwörter" | Das Passwort wurde seit mehr als einem Jahr nicht geändert. |
| "2FA verfügbar, aber nicht eingerichtet" | Einige Konten können einen zweiten Faktor nutzen, und der Eintrag hat keinen. |
| "Passkeys verfügbar, aber nicht eingerichtet" | Der Dienst im Eintrag unterstützt einen Passkey, und der Eintrag hat keinen. |

Die Domainliste für 2FA und Passkeys ist als offener "Okkey domain-capabilities catalog" beschriftet.

"Anzeigen" setzt einen Listenfilter. Diese Einträge stehen nicht im gewöhnlichen Filtermenü: sie kommen von der Monitoring-Seite. Siehe [Eintragslisten](./items/lists.md).

## So prüfen Sie

1. Auf Free hat die Seitenleiste kein "Monitoring".
2. Auf Enterprise öffnen Sie "Monitoring". Ohne Passwörter sehen Sie "Noch nichts zu analysieren" und "Zu den Einträgen".
3. Mit Passwörtern sind die Karten aus der Tabelle sichtbar, mit dem Abzeichen "Beta". "Anzeigen" öffnet die Liste mit dem Filter dieser Karte. "Alle Tresore", "Persönlich" und "Geteilt" ändern den Tresorsatz.

## Nächste Schritte

- [Eintragslisten](./items/lists.md)
- [Tarife](./plans.md)
- [Schutz](./security/keys.md)

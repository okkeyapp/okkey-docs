---
title: Rollen
sidebar_position: 3
plans: [free, enterprise]
---

# Rollen

Eine Rolle gewährt Zugriff auf Abschnitte der Arbeitsbereichseinstellungen. Der Zugriff auf Einträge wird in [Profilen](./profiles.md) festgelegt.

Der Abschnittstext lautet: "Rollen steuern den Zugriff auf Abschnitte der Arbeitsbereichseinstellungen und deren Funktionsbereiche."

Eingebaute Rollen können nicht geändert oder gelöscht werden. Der Listenuntertitel lautet "Integrierte Rollen können nicht geändert oder gelöscht werden".

| Rolle | Listentext | Zugriff |
| --- | --- | --- |
| "Eigentümer" | "Hat einzigartige Berechtigungen" | Voller Zugriff auf Einstellungen. Der Eigentümer kann nicht eingeladen, einer anderen Rolle zugewiesen oder aus den Mitgliedern entfernt werden. |
| "Admin" | "Hat volle Berechtigungen" | Dieselben Einstellungsabschnitte wie der Eigentümer. |
| "Benutzer" | "Kein Zugriff auf Arbeitsbereichseinstellungen" | Die Arbeitsbereichseinstellungen sind geschlossen. Einträge werden weiterhin durch das Tresorprofil entschieden. |

Zeilen in der Berechtigungstabelle: "Allgemein", "E-Mail", "Einträge", "Kapseln", "Rollen", "Profile", "Mitglieder", "Tresore", "Abrechnung". "E-Mail" sitzt zwischen "Allgemein" und "Einträge" und öffnet den Abschnitt [E-Mail](../install/email.md). "Eigentümer" und "Admin" haben ihn an. "Benutzer" nicht. "Abrechnung & Rechnungen" steht nicht im Einstellungsmenü. Die Zeile "Abrechnung" gehört zur selben Matrix. Es gibt keinen eigenen Menüeintrag für diese Zeile: dieselbe Berechtigung "Abrechnung" steuert den Zugriff auf "Tarif ändern".

Zugriffsstufe: "Alle" gilt für jedes Objekt, "Eigene" nur für Objekte, die dieses Mitglied erstellt hat, "Keine" bedeutet keine Berechtigung. Erstellen wird separat eingeschaltet: es ist nicht die Stufe "Alle" oder "Eigene". Wenn Sie Ansehen ausschalten, schalten sich die anderen Aktionen für diesen Abschnitt ebenfalls aus.

## Benutzerdefinierte Rollen

"Benutzerdefinierte Rollen" gibt es auf Enterprise. "Erstellen" öffnet "Rolle erstellen".

Auf Free hat der Block "Benutzerdefinierte Rollen" statt des Editors den Untertitel "Vollständig anpassbare Rollen" und diesen Hinweis:

"Diese Funktion ist in Ihrem Tarif nicht verfügbar. Ändern Sie Ihren Tarif, um Benutzerdefinierte Rollen freizuschalten."

Der Link "Tarif ändern" öffnet den Abschnitt "Tarif ändern".

Der Editor setzt "Name" und "Beschreibung". Eine neue Rolle startet ohne Berechtigungen. Das Löschen einer benutzerdefinierten Rolle verschiebt ihre Mitglieder und deren Einladungen auf die Rolle "Benutzer". Eine eingebaute Rolle kann nicht gelöscht werden.

## So prüfen Sie

1. Auf Free sehen Sie die drei eingebauten Rollen und den Hinweis zu benutzerdefinierten Rollen. Es gibt keine Schaltfläche "Erstellen".
2. Melden Sie sich als Mitglied mit der Rolle "Benutzer" an. "Einstellungen" ist für sie geschlossen.
3. Auf Enterprise erstellen Sie eine Rolle ohne Berechtigungen und weisen sie mit einer Einladung zu. Das Mitglied kann Einstellungen nicht öffnen, bis Ansehen für den Abschnitt eingeschaltet ist.
4. Löschen Sie diese Rolle. Mitglieder, die sie hatten, sind jetzt auf der Rolle "Benutzer".

## Nächste Schritte

- [Profile](./profiles.md)
- [Mitglieder](./members.md)
- [Tarife](../plans.md)

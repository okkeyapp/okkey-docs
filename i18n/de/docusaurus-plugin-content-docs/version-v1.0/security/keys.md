---
title: Schutz
sidebar_position: 3
plans: [free, enterprise]
---

# Schutz

Einträge werden auf Ihrem Gerät verschlüsselt. Der Server prüft die Anmeldung, synchronisiert Änderungen und speichert Ciphertext. Klartext der Einträge und der ganze Tresorschlüssel erreichen den Server nicht.

## Geteilter Schlüssel

Der Zugriffsschlüssel wird aus drei Anteilen zusammengesetzt:

| Anteil | Wo er lebt |
| --- | --- |
| Serveranteil | Auf dem Server. Dieser Anteil allein kann den Tresor nicht öffnen. |
| Geräteanteil | Der Schlüssel, der ihn öffnet, bleibt auf dem Gerät. Seit 1.0.0-beta.3 speichert der Server diesen Anteil nur in versiegelter Form. |
| Passwortanteil | Abgeleitet vom Master-Passwort. Das Passwort selbst wird nicht auf dem Server gespeichert. |

Um den Tresor zu öffnen, holt der Client den Serveranteil, liest den Geräteanteil, leitet den Passwortanteil ab und entschlüsselt erst dann die Tresorschlüssel.

Seit 1.0.0-beta.3 erlaubt ein Leak der Serverdatenbank oder eines Server-Backups niemandem, das Master-Passwort offline zu brute-forcen. Siehe [Leak der Serverdatenbank](./server-db-leak.md).

## Tresorschlüssel und Einträge

Jeder Tresor hat seinen eigenen Schlüssel. Einträge im Tresor werden mit diesem Schlüssel verschlüsselt. Dateien werden separat verschlüsselt und bereits verschlüsselt gespeichert.

Wenn sich der Zugriff ändert, wird der Tresorschlüssel rotiert.

## Was den Zugriff sonst begrenzt

- Ein neues Gerät öffnet den Tresor nicht, bis Sie es auf einem Gerät bestätigen, dem Sie bereits vertrauen.
- Auf self-hosted wird das erste Konto (Eigentümer) im Ersteinrichtungs-Assistenten unter `/setup` mit dem einmaligen Setup-Code aus dem Installer angelegt. Siehe [Erste Einrichtung](../getting-started/first-setup.md). Die Anmeldung per E-Mail nutzt einen Einmalcode.
- Zweiter Faktor: "Authenticator-App" und "Backup-Codes".
- Der Tresor öffnet sich mit dem Master-Passwort. Auf diesem Gerät können Sie eine 6-stellige PIN und Biometrie einschalten. Sie werden nicht auf andere Geräte kopiert.
- Für einige Zonen können Sie erneut eine Bestätigung verlangen: die Abschnitte "Kapseln", "Monitoring" (auf Enterprise), "Werkzeuge" und "Tresor-Einstellungen"; die Fenster "Meine Einstellungen", "Einträge", "Kapseln", "Tresore" und "Ordner"; und die Aktion "Löschen".
- Ein Profil entscheidet, welche Einträge ein Mitglied sieht. Eine Rolle entscheidet, welche Arbeitsbereichseinstellungen es öffnen kann.

Passwortprüfungen im Monitoring laufen auf dem Gerät. Nur ein SHA-1-Präfix wird an den Breach-Dienst gesendet. Das Gerät sendet das Passwort selbst nicht. Monitoring ist auf Enterprise. Siehe [Monitoring](../monitoring.md).

## Nächste Schritte

- [Leak der Serverdatenbank](./server-db-leak.md)
- [Zero-knowledge](./zero-knowledge.md)
- [Q-Day ready](./qday.md)
- [Profil](../account/profile.md)
- [Monitoring](../monitoring.md)

---
title: Tarife
sidebar_position: 4
plans: [free, enterprise]
---

# Tarife

Self-hosted Okkey hat zwei Tarife: Free und Enterprise. Sie installieren Okkey selbst, und diese Installation läuft auf Free. Ein Okkey-Mitarbeiter schaltet Enterprise ein. Für Enterprise schreiben Sie dem Okkey-Team über [Tarif ändern](./workspace/plan.md).

Auf self-hosted hat ein Eigentümer einen Arbeitsbereich. Das gilt auf Free und auf Enterprise. Eingeladene treten demselben Arbeitsbereich bei. Sie erhalten keinen eigenen persönlichen Arbeitsbereich. Wird jemand entfernt, kann er sich nicht mehr an diesem Server anmelden.

## Was enthalten ist

Die Zahlen unten stammen aus der self-hosted Tarifmatrix. Der persönliche Tresor zählt nicht zum Limit für geteilte Tresore. Der Eigentümer zählt nicht zum Mitgliederlimit.

| Fähigkeit | Free | Enterprise |
| --- | --- | --- |
| Kapseln, inklusive einer Datei | ja | ja |
| Dateien in Einträgen | ja | ja |
| Kapsel-Ansichtslimit aus den Arbeitsbereichseinstellungen | ja | ja |
| Erweiterte Kapseleinstellungen: Ablauf, Passwort und Versuchszahl, nur Mitglieder, Genehmigung des Eigentümers | nein | ja |
| Eingebaute Rollen ("Eigentümer", "Admin", "Benutzer") und Profile ("Einfach", "Erweitert") | ja | ja |
| Benutzerdefinierte Rollen und Profile | nein | ja |
| Wiederherstellungsschlüssel | ja | ja |
| Vertrauenswürdige Geräte und vertrauenswürdige Kontakte | nein | ja |
| Geteilte Tresore | 1 | kein Limit |
| Zusätzliche Mitglieder | 10 | laut Lizenz |
| Generator, Import und Export | ja | ja |
| Monitoring | ja | ja |
| Speicherobergrenze | nein | nein |

Die Enterprise-Karte in Tarif ändern listet auch "Unbegrenzter Speicher". Self-hosted hat auf Free bereits keine Speicherobergrenze. Nutzen Sie die Tabelle oben für den Inhalt jedes Tarifs.

## Wenn die Enterprise-Lizenz endet {#when-the-enterprise-license-ends}

Um Enterprise einzuschalten, benötigen Sie eine gültige, noch nicht abgelaufene Lizenz. Die Lizenz für den eigenen Server wird einmal bezahlt. Das Datum, an dem die Enterprise-Updates enden, steht in der Web-App unter "Einstellungen", "Tarif ändern". Bei bereits ausgestellten Lizenzen ist dieses Datum das Enddatum der Lizenz, eine neue Lizenz ist nicht nötig.

Nach dem Einschalten bleibt Enterprise dauerhaft erhalten. Enterprise-Updates kommen bis zum Enddatum der Lizenz, danach nicht mehr. Alle Enterprise-Funktionen bleiben erhalten. Die einzige Einschränkung ist die in der Lizenz angegebene Anzahl an Mitgliedern.

Updates des Okkey-Kerns sind immer verfügbar, unabhängig vom Abonnement für Enterprise-Updates.

Sie können eine Lizenz unter "Tarif ändern" erneut hochladen, genauso wie beim ersten Mal.

30, 7 und 1 Tag vor dem Ende des Abonnements sieht der Eigentümer des Arbeitsbereichs in der Web-App das Banner "Enterprise-Updates" mit dem Datum, an dem die Updates enden. Die Erinnerungs-E-Mails 30, 7 und 1 Tag vorher gehen an den Eigentümer über dieselbe verifizierte Mail, die im Setup-Assistenten und unter Einstellungen, E-Mail eingerichtet ist - derselbe Weg wie Einmalcodes und Einladungen. Der Eigentümer verlängert mit einer neuen Lizenz - siehe [Tarif ändern](./workspace/plan.md) und [Enterprise](./install/enterprise.md).

## So prüfen Sie

1. Unter Einstellungen, Tresore können Sie einen geteilten Tresor erstellen. Ein zweiter wird nicht gespeichert.
2. Unter Mitglieder geht eine Einladung durch, solange zusätzliche Mitglieder und offene Einladungen innerhalb von 10 bleiben.
3. Rollen und Profile zeigen die eingebauten Zeilen. Der Block für benutzerdefinierte Rollen und Profile sagt, dass die Funktion im aktuellen Tarif nicht verfügbar ist.
4. Unter Meine Einstellungen, Wiederherstellung gibt es "Wiederherstellungsschlüssel". "Vertrauenswürdige Geräte" und "Vertrauenswürdige Kontakte" lassen sich auf Free nicht einschalten.

## Nächste Schritte

- [Tarif ändern](./workspace/plan.md)
- [Mitglieder](./workspace/members.md)
- [Tresore](./workspace/vaults.md)
- [Kapseln](./capsules.md)
- [Monitoring](./monitoring.md)
- [Wiederherstellung](./account/recovery.md)
- [Enterprise](./install/enterprise.md)
- [Aktualisierung](./admin/upgrade.md)

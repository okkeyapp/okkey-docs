---
title: Enterprise
sidebar_position: 6
plans: [free, enterprise]
---

# Enterprise

Enterprise ist self-hosted Okkey mit einem größeren Funktionsumfang. Sie installieren es selbst mit den [Installationsschritten](./free.md). Ein Okkey-Mitarbeiter schaltet den Tarif danach ein.

Dies ist eine Beta. Es gab noch kein unabhängiges Sicherheitsaudit.

## Was der Tarif hinzufügt

Die Zahlen und die vollständige Liste stehen unter [Tarife](../plans.md). Kurz unterscheidet sich Enterprise von Free so:

| Funktion | Enterprise |
| --- | --- |
| Zusätzliche Mitglieder | laut Lizenz |
| Geteilte Tresore | kein Limit |
| Benutzerdefinierte Rollen und Profile | ja |
| Vertrauenswürdige Geräte und vertrauenswürdige Kontakte | ja |
| Erweiterte Kapseleinstellungen: Ablauf, Passwort und Versuchslimit, nur Mitglieder, Genehmigung des Eigentümers | ja |

Kapseln, Dateien in Einträgen, eingebaute Rollen und Profile, der Wiederherstellungsschlüssel, Generator, Import und Export sind auch auf Free. Self-hosted hat auf Free bereits keine Speicherobergrenze.

Die Karte in Tarif ändern listet unter ihren Zeilen "Unbegrenzter Speicher". Vergleichen Sie Funktionen mit der Tabelle unter [Tarife](../plans.md).

## So beantragen Sie es

1. Öffnen Sie "Einstellungen", "Tarif ändern". "Anfrage senden" öffnet "Lizenzanfrage". Das Fenster sagt: "Das Okkey-Team wird sich wegen einer selbst gehosteten Lizenz melden."
2. Füllen Sie "Antwort-E-Mail" und "Anzahl der Arbeitsbereichsmitglieder" aus. Wählen Sie "Senden".

Die Nachricht geht an `OKKEY_SALES_EMAIL` aus `.env`. Diese Adresse setzen Sie bei der [Installation](./free.md). Okkey akzeptiert höchstens 3 Anfragen von einem Arbeitsbereich in rollierenden 24 Stunden. Die Fehlertexte stehen unter [Tarif ändern](../workspace/plan.md).

## Lizenzdatei

Ein Okkey-Mitarbeiter schaltet Enterprise ein. Er stellt eine Lizenzdatei für Ihren Server aus: der Eigentümer des Arbeitsbereichs kopiert den Instanz-Fingerprint unter "Einstellungen", "Tarif ändern" und sendet ihn an das Okkey-Team.

Nur der Eigentümer des Arbeitsbereichs lädt die Datei hoch, im selben Abschnitt "Tarif ändern". Die Prüfung läuft auf Ihrem Server; der Alltag braucht keine ständige Verbindung zum Lizenzportal.

"Öffentliche App-URL" (gesetzt im Schritt "Server" des Erststart-Assistenten oder unter "Einstellungen", "E-Mail", derselbe Wert wie `PUBLIC_APP_URL`) muss mit der Adresse übereinstimmen, für die die Lizenz ausgestellt wurde. Eine Lizenz wird nicht für `localhost` ausgestellt oder akzeptiert.

Die Verlängerung ist eine neue Lizenz, die der Eigentümer erneut installiert. 30, 7 und 1 Tag vor dem Ende des Abonnements sieht der Eigentümer des Arbeitsbereichs in der Web-App das Banner "Enterprise-Updates" mit dem Datum, an dem die Updates enden. Die Erinnerungs-E-Mails nach 30, 7 und 1 Tag gehen an den Eigentümer über dieselbe verifizierte Mail, die im Setup-Assistenten und unter Einstellungen, E-Mail konfiguriert ist - derselbe Weg wie Einmalcodes und Einladungen. Solange Mail inaktiv ist, bleibt nur die In-App-Erinnerung.

Enterprise-Funktionen schalten sich ein, nachdem der Eigentümer eine gültige, noch nicht abgelaufene Lizenz installiert hat. Ohne Datei, oder wenn die Datei nicht akzeptiert wird, gelten die Free-Limits und diese Funktionen bleiben aus. Nachdem ein Okkey-Mitarbeiter den Tarif bereits verbunden hat, sieht der Eigentümer den Titel "Enterprise-Lizenz" in Tarif ändern, den Instanz-Fingerprint und kann eine Datei hochladen, auch wenn noch keine Lizenz da ist. Mehr Details stehen unter [Wenn die Lizenz endet](#when-the-license-ends).

Bildschirmdetails stehen unter [Tarif ändern](../workspace/plan.md).

## Updates

Okkey-Images werden wie auf Free aktualisiert. Die Schritte stehen unter [Aktualisierung](../admin/upgrade.md). Aktualisieren Sie Enterprise mit dem eigenen [Online-Feed](../admin/upgrade.md#update-feeds), mit [Compose](../admin/upgrade.md#steps) oder mit einem Offline-Paket. Für ein geschlossenes Netz siehe [Isolierter Modus](../admin/upgrade.md#isolated-mode).

Jeder Angemeldete sieht die Version unten in der Seitenleiste. "Systemupdate" öffnet sich darüber. Die Zeile "Enterprise" ist vorhanden, wenn das Modul installiert ist: das Fenster zeigt die Version und einen kurzen SHA, wenn die Installation einen meldet. Details zum Fenster und zu den Core- und Enterprise-Feeds stehen unter [Aktualisierung](../admin/upgrade.md#the-window-in-the-app).

## Wenn die Lizenz endet {#when-the-license-ends}

Um Enterprise einzuschalten, benötigen Sie eine gültige, noch nicht abgelaufene Lizenz. Die Lizenz für den eigenen Server wird einmal bezahlt. Das Datum, an dem die Enterprise-Updates enden, steht in der Web-App unter "Einstellungen", "Tarif ändern". Bei bereits ausgestellten Lizenzen ist dieses Datum das Enddatum der Lizenz, eine neue Lizenz ist nicht nötig.

Nach dem Einschalten bleibt Enterprise dauerhaft erhalten. Enterprise-Updates kommen bis zum Enddatum der Lizenz, danach nicht mehr. Alle Enterprise-Funktionen bleiben erhalten. Die einzige Einschränkung ist die in der Lizenz angegebene Anzahl an Mitgliedern.

Updates des Okkey-Kerns sind immer verfügbar, unabhängig vom Abonnement für Enterprise-Updates.

Sie können eine Lizenz unter "Tarif ändern" erneut hochladen, genauso wie beim ersten Mal.

Derselbe Text steht unter [Tarife](../plans.md#when-the-enterprise-license-ends).

## So prüfen Sie

1. Auf einer Installation, die nur Free ist, zeigt Tarif ändern die Karte "Enterprise" und "Anfrage senden".
2. Nachdem ein Okkey-Mitarbeiter Enterprise verbunden hat, aber vor einer gültigen Lizenzdatei (oder wenn die Datei nicht akzeptiert wird), sieht der Eigentümer den Titel "Enterprise-Lizenz" in Tarif ändern und den Status "Noch keine signierte Lizenz. Enterprise-Module bleiben ausgeschaltet, bis ein geprüfter Lizenz-Token installiert ist." oder "Die signierte Lizenz ist ungültig - Enterprise-Module bleiben ausgeschaltet, bis ein gültiger Token installiert ist." Dann den Instanz-Fingerprint, den Hinweis "Kopieren Sie den Fingerabdruck und fügen Sie ihn im Lizenzportal ein, um einen Token auszustellen. Laden Sie anschließend die Lizenzdatei unten hoch.", und die Schaltflächen "Fingerabdruck kopieren" und "Lizenzdatei hochladen". Enterprise-Funktionen sind noch aus, Free-Limits gelten.
3. Wenn das Abonnement geendet hat: Die Enterprise-Funktionen und die bezahlte Anzahl an Mitgliedern bleiben ohne zeitliche Begrenzung erhalten; Daten und Mitglieder bleiben unverändert. Enterprise-Updates kommen nicht mehr, Updates des Okkey-Kerns kommen weiterhin.
4. Nach der Installation einer Lizenz: Tarif ändern zeigt "Die signierte Lizenz ist aktiv. Enterprise-Funktionen dieser Version arbeiten unbegrenzt weiter." und den Titel "Aktueller Tarif: Enterprise".

## Nächste Schritte

- [Tarife](../plans.md)
- [Tarif ändern](../workspace/plan.md)
- [Installationsschritte](./free.md)
- [Aktualisierung](../admin/upgrade.md)
- [Monitoring](../monitoring.md)

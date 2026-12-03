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
| Zusätzliche Mitglieder | kein Limit |
| Geteilte Tresore | kein Limit |
| Monitoring | ja |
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

Die Erneuerung ist eine neue Datei, erneut vom Eigentümer hochgeladen. In den letzten 30 Tagen vor Ablauf erscheint eine Erinnerung im Tarifabschnitt. Die Erinnerungs-E-Mails nach 30, 7 und 1 Tag gehen an den Eigentümer über dieselbe verifizierte Mail, die im Setup-Assistenten und unter Einstellungen, E-Mail konfiguriert ist - derselbe Weg wie Einmalcodes und Einladungen. Solange Mail inaktiv ist, bleibt nur die In-App-Erinnerung.

Enterprise-Funktionen schalten sich erst ein, nachdem der Eigentümer eine gültige Lizenzdatei hochgeladen hat. Ohne Datei, oder wenn die Datei nicht akzeptiert wird, gelten die Free-Limits und diese Funktionen bleiben aus. Nachdem ein Okkey-Mitarbeiter den Tarif bereits verbunden hat, sieht der Eigentümer den Titel "Enterprise-Lizenz" in Tarif ändern, den Instanz-Fingerprint und kann eine Datei hochladen, auch wenn noch keine Lizenz da ist; "Monitoring" ist bereits in der Seitenleiste. Wenn die Lizenz abgelaufen ist, können Sie Enterprise-Funktionen nicht erstellen oder ändern; vorhandenes können Sie weiterhin ansehen und löschen; "Monitoring" bleibt in der Seitenleiste. Mehr Details stehen unter [Wenn die Lizenz endet](#when-the-license-ends).

Bildschirmdetails stehen unter [Tarif ändern](../workspace/plan.md).

## Updates

Okkey-Images werden wie auf Free aktualisiert. Die Schritte stehen unter [Aktualisierung](../admin/upgrade.md). Aktualisieren Sie Enterprise mit dem eigenen [Online-Feed](../admin/upgrade.md#update-feeds), mit [Compose](../admin/upgrade.md#steps) oder mit einem Offline-Paket. Für ein geschlossenes Netz siehe [Isolierter Modus](../admin/upgrade.md#isolated-mode).

Jeder Angemeldete sieht die Version unten in der Seitenleiste. "Systemupdate" öffnet sich darüber. Die Zeile "Enterprise" ist vorhanden, wenn das Modul installiert ist: das Fenster zeigt die Version und einen kurzen SHA, wenn die Installation einen meldet. Details zum Fenster und zu den Core- und Enterprise-Feeds stehen unter [Aktualisierung](../admin/upgrade.md#the-window-in-the-app).

## Wenn die Lizenz endet {#when-the-license-ends}

Der Arbeitsbereich wechselt auf den Tarif Free. Ihre Daten bleiben verfügbar. Geteilte Tresore und Mitglieder arbeiten innerhalb der Free-Limits: ein geteilter Tresor und bis zu 10 zusätzliche Mitglieder. Enterprise-Funktionen (erweiterte Kapseleinstellungen, benutzerdefinierte Rollen und Profile, vertrauenswürdige Geräte und Kontakte, Monitoring) erhalten keine Updates mehr. Sie können Enterprise-Funktionen nicht erstellen oder ändern; vorhandenes können Sie weiterhin ansehen und löschen.

Derselbe Text steht unter [Tarife](../plans.md#when-the-enterprise-license-ends).

## So prüfen Sie

1. Auf einer Installation, die nur Free ist, hat die Seitenleiste kein "Monitoring", und Tarif ändern zeigt die Karte "Enterprise" und "Anfrage senden".
2. Nachdem ein Okkey-Mitarbeiter Enterprise verbunden hat, aber vor einer gültigen Lizenzdatei (oder wenn die Datei nicht akzeptiert wird), sieht der Eigentümer den Titel "Enterprise-Lizenz" in Tarif ändern und den Status "Noch keine signierte Lizenz. Enterprise-Module bleiben ausgeschaltet, bis ein geprüfter Lizenz-Token installiert ist." oder "Die signierte Lizenz ist ungültig — Enterprise-Module bleiben ausgeschaltet, bis ein gültiger Token installiert ist." Dann den Instanz-Fingerprint, den Hinweis "Kopieren Sie den Fingerabdruck und fügen Sie ihn im Lizenzportal ein, um einen Token auszustellen. Laden Sie anschließend die Lizenzdatei unten hoch.", und die Schaltflächen "Fingerabdruck kopieren" und "Lizenzdatei hochladen". Enterprise-Funktionen sind noch aus, Free-Limits gelten; die Seitenleiste hat "Monitoring".
3. Wenn die Lizenz abgelaufen ist: derselbe Block mit dem Titel "Enterprise-Lizenz" und dem Status "Die signierte Lizenz ist abgelaufen — Erstellen und Bearbeiten von Enterprise-Funktionen sind weich gesperrt. Bestehende Daten bleiben lesbar und löschbar." Sie können Enterprise-Funktionen nicht erstellen oder ändern; ansehen und löschen geht weiterhin; "Monitoring" bleibt in der Seitenleiste.
4. Nach dem Upload einer gültigen Datei: Tarif ändern zeigt "Die signierte Lizenz ist aktiv." und den Titel "Aktueller Tarif: Enterprise"; die Seitenleiste hat "Monitoring".

## Nächste Schritte

- [Tarife](../plans.md)
- [Tarif ändern](../workspace/plan.md)
- [Installationsschritte](./free.md)
- [Aktualisierung](../admin/upgrade.md)
- [Monitoring](../monitoring.md)

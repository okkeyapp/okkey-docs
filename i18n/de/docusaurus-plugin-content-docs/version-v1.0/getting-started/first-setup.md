---
title: Erste Einrichtung
sidebar_position: 1
plans: [free, enterprise]
---

# Erste Einrichtung

Bei self-hosted-Installationen öffnen Sie `/setup`, bis die Einrichtung abgeschlossen ist. Der Bildschirmtitel lautet "Ersteinrichtung".

Den einmaligen Setup-Code gibt der Installer aus. Wenn Sie ihn nicht haben, sehen Sie in den API-Logs nach. Geben Sie den Code in einer Zeile in das Feld "Setup-Code" ein und wählen Sie "Weiter".

Nach 10 falschen Versuchen wird der Code gesperrt. Starten Sie den API-Dienst neu, um ihn zu entsperren. Bei einer normalen Installation funktioniert derselbe Installer-Code nach dem Neustart wieder: Sein Hash bleibt in der Datei `.env` gespeichert. Ein neuer Code erscheint in den API-Logs nur, wenn dieser Hash in `.env` fehlt.

## Einrichtungsschritte

1. "E-Mail". Wählen Sie eine Anbieter-Vorlage oder geben Sie SMTP von Hand ein. "Test-E-Mail senden" prüft den Server und aktiviert Mail. Mit "Vorerst überspringen" lassen Sie den Mail-Schritt aus. Später: "Einstellungen", "E-Mail". Siehe [E-Mail](../install/email.md).
2. "Server". Feld "Öffentliche App-URL" - die öffentliche Basis-URL für E-Mail-Links. Dieselbe Adresse wird für Einladungen und die Lizenz benötigt.
3. "Arbeitsbereich". Name des Arbeitsbereichs, optional ein Logo oder eine Farbe, "E-Mail des Eigentümers", "Vorname", "Nachname (optional)". Optional "Mitglieder einladen (optional)" - Adressen werden als Tags eingegeben. Schaltfläche "Weiter".
4. "Master-Passwort". Felder "Master-Passwort" und "Master-Passwort wiederholen". Das Passwort hat mindestens 12 Zeichen, und die beiden Passwörter müssen übereinstimmen. Schaltfläche "Registrieren".
5. "Wiederherstellungsschlüssel". Sie können den Schlüssel "Kopieren" oder "PDF herunterladen". Danach "Einrichtung abschließen".

:::warning
Speichern Sie den Wiederherstellungsschlüssel vor "Einrichtung abschließen". Danach zeigt der Bildschirm ihn nicht erneut, und der Server kann den Schlüssel nicht wiederherstellen.
:::

Wenn die Geräteregistrierung fehlschlägt, zeigt der Bildschirm einen Fehler und die Schaltfläche "Erneut versuchen". Die Angaben aus den vorherigen Schritten bleiben erhalten, solange der Tab geöffnet ist.

Nach "Einrichtung abschließen" öffnet sich "Tresor ist gesperrt". Feld "Master-Passwort", Schaltfläche "Entsperren". Die Eintragsliste öffnet sich nicht von selbst - entsperren Sie zuerst den Tresor.

Dieser Schritt erstellt einen Arbeitsbereich mit dem Namen, den Sie gewählt haben, und den Tresor "Persönlicher Tresor". Ein zweiter Arbeitsbereich kann nicht erstellt werden. Der Tarif dieser Installation ist Free. Ein Okkey-Mitarbeiter richtet Enterprise ein. Siehe [Tarife](../plans.md). Neue Personen kommen nur per Einladung hinzu.

Eine erneute Anmeldung auf diesem Gerät öffnet denselben Bildschirm "Tresor ist gesperrt". Das Kontomenü hat "Meine Einstellungen", "Geräteeinstellungen" und "Abmelden". Die Sprache wechselt in der Kopfzeile. "Server wechseln" steht in der Erweiterung.

Sobald ein Konto existiert und Mail aktiv ist, nutzt die Anmeldung mit derselben Adresse einen Einmalcode. Bis Mail eine Testnachricht bestanden hat, öffnet sich das Master-Passwort nach der E-Mail-Adresse. Der Bestätigungscode steht in den Worker-Logs. Siehe [E-Mail](../install/email.md).

## Tipps

In der Seitenleiste, zwischen "Dokumentation" und dem Kontomenü, gibt es den Block "Tipps". Die Pfeile "Vorheriger Tipp" und "Nächster Tipp" gehen durch unerledigte Schritte. "Tipps ausblenden" versteckt den Block für diesen Benutzer in diesem Browser.

Die Tipps sind:

- "PIN einrichten" - öffnet "Entsperren". Siehe [Entsperren](../account/unlock.md).
- "Zwei-Faktor-Authentifizierung aktivieren" - öffnet "2FA-Authentifizierung". Siehe [Zwei-Faktor-Authentifizierung](../account/two-factor.md).
- "Tresor sperren, wenn das Gerät gesperrt wird" - öffnet "Sicherheit". Siehe [Entsperren](../account/unlock.md).
- "Server-E-Mail konfigurieren" - nur Eigentümer, nur self-host, und nur solange Mail inaktiv ist; öffnet "E-Mail". Siehe [E-Mail](../install/email.md).

Ein erledigter Tipp verschwindet. PIN und Tresorsperre sind gerätebezogene Einstellungen, daher können die Tipps in einem anderen Browser wieder erscheinen.

## Nächste Schritte

- [Einstellungen](../account/index.md)
- [Tresore](../workspace/vaults.md)
- [Einträge](../items/index.md)
- [Browsererweiterung](../apps/extension.md)

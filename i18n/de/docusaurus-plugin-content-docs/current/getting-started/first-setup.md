---
title: Erste Einrichtung
sidebar_position: 1
plans: [free, enterprise]
---

# Erste Einrichtung

Solange Okkey keine Benutzer hat, wird das erste Konto ohne E-Mail erstellt. Mail ist für diesen Schritt nicht erforderlich.

Sobald ein Konto existiert und Mail aktiv ist, nutzt die Anmeldung mit derselben Adresse einen Einmalcode. Bis Mail eine Testnachricht bestanden hat, öffnet sich das Master-Passwort nach der E-Mail-Adresse. Der Bestätigungscode steht in den Worker-Logs. Siehe [E-Mail](../install/email.md).

## Bildschirme

1. "Willkommen bei Okkey". Feld "E-Mail", Schaltfläche "Anmelden".
2. Wenn bereits Benutzer existieren und Mail aktiv ist: "Bestätigungscode", 6 Ziffern. Wenn Mail inaktiv ist: das Master-Passwort und die Schaltfläche "Anmelden". Der Bestätigungscode steht in den Worker-Logs.
3. "Bei Okkey registrieren". Felder: "Vorname", "Nachname", "Master-Passwort", "Master-Passwort wiederholen". Das Passwort hat mindestens 12 Zeichen, und die beiden Passwörter müssen übereinstimmen. Schaltfläche "Registrieren".
4. "Wiederherstellungsschlüssel speichern". Sie können den Schlüssel "Kopieren" oder "PDF herunterladen".
5. "Tresor ist gesperrt". Feld "Master-Passwort", Schaltfläche "Entsperren". Der Tresor öffnet sich nach dem Entsperren.

:::warning
Speichern Sie den Wiederherstellungsschlüssel vor "Weiter". Danach zeigt der Bildschirm ihn nicht erneut, und der Server kann den Schlüssel nicht wiederherstellen.
:::

Die Registrierung erstellt einen Arbeitsbereich namens "Persönlich" und einen "Persönlicher Tresor". Ein zweiter Arbeitsbereich kann nicht erstellt werden. Der Tarif dieser Installation ist Free. Ein Okkey-Mitarbeiter richtet Enterprise ein. Siehe [Tarife](../plans.md).
Eine erneute Anmeldung auf diesem Gerät öffnet denselben Bildschirm "Tresor ist gesperrt". Das Kontomenü hat "Meine Einstellungen", "Geräteeinstellungen" und "Abmelden". Die Sprache wechselt in der Kopfzeile. "Server wechseln" steht in der Erweiterung.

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

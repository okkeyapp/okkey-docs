---
title: Browser-Erweiterung
sidebar_position: 2
plans: [free, enterprise]
---

# Browser-Erweiterung

Die Erweiterung füllt Login und Passwort auf einer Website aus, solange der Tresor entsperrt ist. Sie heißt "Okkey" und funktioniert in Chromium (Chrome, Edge, Opera, Yandex) und in Firefox.

## Installation aus dem Chrome Web Store

Der empfohlene Weg - die Erweiterung aus dem [Chrome Web Store](https://chromewebstore.google.com/detail/okkey/nfpenbabhggobikelncliiidopdfomnj) zu installieren.

1. Öffnen Sie die [Erweiterungsseite im Chrome Web Store](https://chromewebstore.google.com/detail/okkey/nfpenbabhggobikelncliiidopdfomnj).
2. Klicken Sie auf "Hinzufügen".
3. Bestätigen Sie die Installation.
4. Heften Sie die Erweiterung an die Browser-Symbolleiste.
5. Verbinden Sie die Erweiterung mit Ihrem Okkey-Server wie unten unter Anmeldung beschrieben.

"Server wechseln" liegt in der Erweiterung. Die Sprache wird hier und in der Web-App umgeschaltet.

## Anmeldung

1. Geben Sie im Erweiterungsfenster die Adresse Ihres Okkey ein.
2. Die Anmeldung öffnet die Web-App und gibt die Sitzung an die Erweiterung zurück.
3. Ein neues Gerät wartet auf die Bestätigung auf einem Gerät, dem Sie bereits vertrauen.
4. "Entsperren" fragt nach dem Master-Passwort. Wenn für dieses Gerät eine PIN aktiv ist, wird zuerst die 6-stellige PIN abgefragt.

"Abmelden" und "Server wechseln" löschen die Erweiterungssitzung und behalten nur die letzte Serveradresse.

Anmeldebildschirme haben einen Schalter "Sprache". Im Kontomenü heißt der Eintrag "Sprache: …".

## Erweiterungsfenster

Nach dem Entsperren sind Suche, "Sperren" und "Eintrag erstellen" verfügbar. Das Bearbeiten eines Eintrags öffnet die Web-App: "Im Web bearbeiten".

Das Menü hat den Arbeitsbereichswechsel, Tresore, Ordner und Abmelden. Die Schaltfläche "Ordnereinstellungen" öffnet das Fenster "Ordner": erstellen, bearbeiten, Reihenfolge und Verschachtelung. Siehe [Ordner](../items/folders.md).

"Archivieren" und "Löschen" laufen innerhalb der Erweiterung. Nach dem Archivieren zeigt die Erweiterung "Ins Archiv verschoben". Nach dem Löschen zeigt sie "Gelöscht".

## Geräteeinstellungen

"Geräteeinstellungen" im Erweiterungsmenü. Die Einstellungen gelten in diesem Browser. Die Abschnitte entsprechen der Web-App: "Personalisierung", "Sicherheit", "Entsperren". Die Werte entsprechen der [Geräteseite](../account/devices.md).

### Personalisierung

| Einstellung | Werte |
| --- | --- |
| "Design" | "Hell", "Dunkel", "System". |
| "Akzentfarbe" | Akzentpalette. |
| "Akzentton" | "Neutrale Flächen mit der gewählten Akzentfarbe einfärben." |

### Sicherheit

| Einstellung | Was sie tut | Werte |
| --- | --- | --- |
| "Zeitüberschreitung bei Inaktivität" | Nach einer Pause sperrt der Tresor. | 60, 300, 900, 1800, 3600 oder 14400 Sekunden. |
| "Tresor sperren, wenn das Gerät gesperrt wird" | Der Tresor sperrt, wenn das Gerät schläft. | Ein Schalter. |
| "Zwischenablage leeren" | Ein kopiertes Passwort wird aus der Zwischenablage entfernt. | "Nie", 10, 30, 60, 120 oder 300 Sekunden. |
| "HTTP basic authentication" | Wenn eine Website das eigene Fenster des Browsers für Benutzername und Passwort zeigt, kann Okkey einen passenden Login anbieten. Nur in der Erweiterung, nicht in der Web-App. | Standardmäßig aus. |

#### HTTP basic authentication

"HTTP basic authentication" - wenn eine Website das eigene Fenster des Browsers für Benutzername und Passwort zeigt (kein Formular auf der Seite), kann Okkey einen passenden Login anbieten. Diese Einstellung gibt es nur in der Erweiterung, nicht in der Web-App. Sie ist standardmäßig aus: die Erweiterung greift nicht ein, und der Browser zeigt seinen eigenen Dialog.

Wenn sie eingeschaltet ist, öffnet "Sign in with a saved login?" mit der Adresse der Website und dem passenden Eintrag nur, wenn es einen passenden gespeicherten Login für die Website gibt (gleiches Schema, Host und Port). Ohne passenden Login zeigt der Browser seinen üblichen Dialog. Das Passwort wird erst nach "Use this login" gesendet. "Nicht jetzt", das Schließen des Fensters oder keine Antwort für etwa anderthalb Minuten lässt den eigenen Dialog des Browsers stehen; das Geheimnis wird nicht eingesetzt. Die Übereinstimmung gilt für Schema, Host und Port: http passt nicht zu https, und ein anderer Port passt nicht. Bei http erscheint zuerst "Unencrypted connection"; ohne eine zweite Bestätigung ("Send password anyway") wird das Geheimnis nicht gesendet. Eine Option "always for this site" gibt es nicht.

### Entsperren

| Einstellung | Was sie tut |
| --- | --- |
| "Biometrisches Entsperren" | Öffnet den Tresor mit der Gerätebiometrie. Braucht einen Passkey oder Authenticator, der die PRF-Erweiterung unterstützt. Wenn Gerät oder Browser PRF nicht unterstützt, kann Biometrie nicht eingeschaltet werden: "Dieses Gerät oder dieser Browser unterstützt kein biometrisches Entsperren mit der erforderlichen Authenticator-Erweiterung. Verwenden Sie stattdessen eine PIN oder das Master-Passwort". PIN und Master-Passwort funktionieren weiterhin. Schaltfläche "Biometrie einrichten", dann "Biometrie neu konfigurieren". |
| "PIN-Code" | 6 Ziffern. Fenster "PIN-Code festlegen": Eingabe, "PIN bestätigen", "Speichern". Der Code wird nur auf diesem Gerät gespeichert. |

Nach diesem Update ist früher eingerichtete Biometrie ausgeschaltet. Richten Sie sie erneut ein.

Wenn das gesperrte Popup öffnet (und nach "Sperren"), fragt die Erweiterung einmal nach Biometrie: "Warten auf Biometrie…". Wenn Sie die Bestätigung abbrechen oder Biometrie fehlschlägt, bleibt der Tresor gesperrt; "PIN-Code" und "Master-Passwort" sind verfügbar. Erneut mit "Biometrie verwenden".

## Login speichern

Auf einer Website bietet die Erweiterung an, den eingegebenen Login zu speichern.

| Fenster | Schaltfläche |
| --- | --- |
| "Diese Anmeldung speichern?" | "Speichern". Das Fenster bietet an, Benutzername und Passwort für diese Website zu speichern. |
| "Konto aktualisieren" | "Aktualisieren", wenn bereits ein Eintrag für die Website existiert. |

Wenn der Tresor gesperrt ist, fragt die Erweiterung "Entsperren Sie den Tresor, um diese Anmeldung zu speichern". Schaltfläche "Entsperren".

## Generator

Die drei Generatoren entsprechen [Werkzeuge](../tools/generator.md): "Passwort", "Passphrase", "Benutzername". Sie funktionieren im Erweiterungsfenster und auf der Website-Seite, in einem Login- oder Passwortfeld. Auf der Website-Seite heißt der Benutzernamen-Generator "Benutzernamen-Generator".

## Autofill

Auf einer Seite füllt die Erweiterung Werte aus einem passenden Eintrag aus, solange der Tresor entsperrt ist. Für die Kategorie "Login / Passwort" sind das Login und Passwort auf dem Anmeldeformular und der Einmalcode auf dem Code-Schritt, auch wenn die Anmeldung mehrere Schritte umfasst oder der Einmalcode auf mehrere Felder verteilt ist. Auf Formularen für Registrierung und Passwortänderung bietet die Erweiterung "Persönliche Daten" und den Passwortgenerator an. Nach dem Ausfüllen eines Anmeldeformulars sendet die Erweiterung es ab. Versteckte Felder und Felder auf der Seite einer anderen Website werden nicht ausgefüllt.

Dieselben Vorschläge funktionieren auch für andere Kategorien, darunter "Kreditkarte", "Persönliche Daten", "Reisepass", "Bankkonto", "Datenbank", "Treuekarte", "Fahrzeug" und "Reisebuchung". Die Liste bietet nur Einträge der passenden Kategorie: Logins und Passwörter werden nicht in diese Felder eingesetzt. "Treuekarte", "Fahrzeug" und "Reisebuchung" haben kein Feld "Website-URL", daher werden sie auf jeder Seite angeboten, auf der die Erweiterung ein Formular dieser Art erkennt. Das Feld "Notizen" wird nicht ausgefüllt. Nach dem Ausfüllen dieser drei Kategorien wird das Formular nicht abgesendet.

Das Feld "Website-URL" hat drei Modi:

- "Auf gesamter Website ausfüllen"
- "Nur auf dieser URL ausfüllen"
- "Kein Autofill"

Wenn der Tresor gesperrt ist, hat die Seite "Entsperren". Das Kopieren von Login oder Passwort auf einer Website, die nicht unter den Adressen des Eintrags ist, fragt nach Bestätigung: "Unbekannte URL".

## Nächste Schritte

- [Werkzeuge](../tools/index.md)
- [Ordner](../items/folders.md)
- [Geräte](../account/devices.md)
- [Eintragsaktionen](../items/actions.md)

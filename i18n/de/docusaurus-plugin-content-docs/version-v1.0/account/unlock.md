---
title: Entsperren
sidebar_position: 6
plans: [free, enterprise]
---

# Entsperren

Der Tresor sperrt sich auf diesem Gerät. Er öffnet sich mit dem Master-Passwort. Auf demselben Gerät können Sie eine PIN und Biometrie einschalten. Andere Geräte brauchen weiterhin das Master-Passwort. Die Einstellungen unten gelten auf Free und auf Enterprise.

## Der Bildschirm "Tresor ist gesperrt"

Die Überschrift lautet "Tresor ist gesperrt", und der Text lautet "Geben Sie Ihr Master-Passwort zum Entsperren ein". Das Feld heißt "Master-Passwort", die Schaltfläche "Entsperren", der Link "Master-Passwort vergessen?", und es gibt "Abmelden".

Wenn Biometrie eingeschaltet ist, beginnt der Bildschirm damit: "Warten auf Biometrie…". Wenn das fehlschlägt: "Biometrie fehlgeschlagen. Nutzen Sie eine andere Entsperrmethode". Wenn es keine Biometrie gibt und eine PIN eingeschaltet ist, öffnet sich der Bildschirm auf "PIN-Code". Vom Master-Passwort wechselt "PIN-Code verwenden" zur PIN, und "Master-Passwort verwenden" wechselt zurück.

Ein falsches Passwort: "Falsches Master-Passwort". Eine falsche PIN: "Falsche PIN". Zu viele PIN-Versuche: "Zu viele Versuche. Versuchen Sie es später erneut oder nutzen Sie Ihr Master-Passwort." Zu viele Passwortversuche: "Zu viele Versuche. Versuchen Sie es später erneut."

Das Master-Passwort öffnet den Tresor nicht ohne Verbindung zum Server: "Das Entsperren mit Master-Passwort erfordert eine Verbindung zu Ihrem Okkey-Server." PIN und Biometrie funktionieren weiterhin offline, wenn Sie sie eingeschaltet haben.

In der Web-App lebt der Tresorschlüssel nur im Seitenspeicher. Nach dem Neuladen der Seite (F5) oder dem erneuten Öffnen ist der Web-Tresor gesperrt und zeigt "Tresor ist gesperrt". Entsperren Sie ihn mit einer PIN (falls aktiviert), Biometrie (falls aktiviert) oder dem Master-Passwort (braucht eine Verbindung zum Server). In der Browsererweiterung bleibt der Tresor entsperrt, solange der Browser offen ist: Das Schließen und erneute Öffnen des Popups sperrt ihn nicht. Der Tresor sperrt sich, wenn Sie den Browser schließen.

Solange das Passwort kürzer als 12 Zeichen ist, kann ein Hinweis nach der Anmeldung sagen, dass Sie es weiter verwenden dürfen. "Master-Passwort ändern" führt zur Änderung, und "Schließen" blendet den Hinweis aus.

## Sicherheit {#security}

Der Eintrag "Sicherheit" in "Geräteeinstellungen". Die Adresse ist `?popup=settings|deviceSecurity`. Der Hinweis sagt, dass die Einstellungen nur für den aktuellen Browser gelten.

| Einstellung | Was sie tut | Werte |
| --- | --- | --- |
| "Zeitüberschreitung bei Inaktivität" | Nach einer Pause sperrt sich der Tresor. Bis Sie selbst eine Dauer wählen, beträgt die Pause 15 Minuten. | 1, 5, 15 und 30 Minuten, 1 Stunde und 4 Stunden. |
| "Tresor sperren, wenn das Gerät gesperrt wird" | Der Tresor sperrt sich, wenn das Gerät in den Schlaf geht. | Standardmäßig ein. |
| "Zwischenablage leeren" | Ein kopiertes Passwort wird aus der Zwischenablage gelöscht. | "Nie" (Standard), 10 und 30 Sekunden, 1, 2 und 5 Minuten. "Nie" lässt das Passwort in der Zwischenablage. |

Der Bildschirm "Zugriff bestätigen" für Zonen aus dem [Master-Passwort](./profile.md#master-password) versucht Biometrie, dann die PIN, dann das Master-Passwort, wenn diese eingeschaltet sind.

## Entsperren auf diesem Gerät {#unlock}

Der Eintrag "Entsperren". Die Adresse ist `?popup=settings|deviceUnlock`.

| Einstellung | Was sie tut |
| --- | --- |
| "Biometrisches Entsperren" | Öffnet den Tresor mit der Gerätebiometrie. Braucht einen Passkey oder Authenticator mit PRF-Erweiterung. Wenn das System keine Biometrie bereitstellt, ist der Schalter nicht verfügbar. Wenn Gerät oder Browser PRF nicht unterstützen, lässt sich Biometrie nicht einschalten: "Dieses Gerät oder dieser Browser unterstützt kein biometrisches Entsperren mit der erforderlichen Authenticator-Erweiterung. Verwenden Sie stattdessen eine PIN oder das Master-Passwort". "Biometrie einrichten" schaltet sie ein, und "Biometrie neu konfigurieren" richtet sie erneut ein. |
| "PIN-Code" | Das Fenster "PIN-Code festlegen": 6 Ziffern und "PIN bestätigen". Der Code wird nur auf diesem Gerät gespeichert. Die Schaltflächen sind "Weiter", "Zurück" und "Speichern". |

Biometrie braucht einen sicheren Kontext, HTTPS oder localhost. Wenn das Gerät keine hat: "Keine Biometrie auf diesem Gerät (Touch ID, Face ID oder Windows Hello)".

Der Schlüssel, der den Tresor mit Biometrie öffnet, wird jedes Mal vom Authenticator abgeleitet und nicht auf dem Gerät gespeichert.

Nach diesem Update ist früher eingerichtete Biometrie ausgeschaltet. Richten Sie sie erneut ein.

Biometrisches Entsperren funktioniert auch im Popup der Browsererweiterung. Wenn Sie die Bestätigung abbrechen, bleibt der Tresor gesperrt; PIN und Master-Passwort sind weiterhin verfügbar.

## Wiederherstellungsschlüssel erforderlich {#recovery-key-required}

Wenn der Wiederherstellungsschlüssel nicht erstellt oder nie gespeichert wurde, öffnet sich der Tresor nicht für die Arbeit, bis der Schlüssel gespeichert ist. Der Bildschirm lautet "Wiederherstellungsschlüssel speichern". Der Text lautet "Erstellen Sie einen Wiederherstellungsschlüssel, bevor Sie den Tresor nutzen können." Die Schaltfläche ist "Wiederherstellungsschlüssel erstellen".

Der Schlüssel wird dann einmal gezeigt: "Kopieren" oder "PDF herunterladen", dann "Weiter". "Weiter" funktioniert, nachdem Sie den Schlüssel kopiert oder heruntergeladen haben. Die Warnung lautet "Wir können diesen Schlüssel nicht für Sie wiederherstellen. Nach dem Weiterklicken wird er nicht erneut angezeigt." Wenn der Schlüsselstatus nicht gelesen werden konnte: "Status des Wiederherstellungsschlüssels konnte nicht geprüft werden. Versuchen Sie es erneut." und "Erneut versuchen".

## So prüfen Sie es

1. Sperren Sie den Tresor durch Leerlaufzeit oder öffnen Sie den Sperrbildschirm. "Tresor ist gesperrt" lässt Sie mit dem Master-Passwort hinein.
2. Setzen Sie unter "Sicherheit" "Zeitüberschreitung bei Inaktivität" auf "1 minutes" und warten Sie. Der Tresor sperrt sich von selbst.
3. Legen Sie unter "Entsperren" eine 6-stellige PIN fest. Der nächste Bildschirm "Tresor ist gesperrt" öffnet sich auf der PIN. "Master-Passwort verwenden" bringt das Passwortfeld zurück.
4. Entsperren Sie den Tresor in der Web-App. Laden Sie die Seite neu (F5). "Tresor ist gesperrt" erscheint. Entsperren Sie ihn mit der PIN, wenn eine PIN aktiviert ist.
5. Öffnen Sie den Tresor, ohne einen Wiederherstellungsschlüssel zu speichern. "Wiederherstellungsschlüssel erstellen" erscheint. "Weiter" bleibt nicht verfügbar, bis der Schlüssel kopiert oder heruntergeladen ist.

## Nächste Schritte

- [Profil](./profile.md)
- [Wiederherstellung](./recovery.md)
- [Geräte](./devices.md)

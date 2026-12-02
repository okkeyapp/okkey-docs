---
title: E-Mail
sidebar_position: 5
plans: [free, enterprise]
---

# E-Mail

E-Mail wird für Anmeldecodes, Einladungen per E-Mail und die Tarifanfrage verwendet. Einladungslinks brauchen keine E-Mail. Diese Seite gilt für Free und für Enterprise auf Ihrer Maschine.

Im Assistenten zur Ersteinrichtung können Sie den Schritt "E-Mail" überspringen. Siehe [Erste Einrichtung](../getting-started/first-setup.md).

E-Mail ist erst aktiv, nachdem eine Testnachricht erfolgreich war. Bis dahin werden Anmeldecodes nicht per E-Mail gesendet.

## Vorlagen im Assistenten

SMTP-Vorlagen gibt es nur im Schritt "E-Mail" des Assistenten: "Eigenes SMTP", Gmail, Outlook / Microsoft 365, Amazon SES, Mailgun, SendGrid, Postmark. Die Vorlagen verwenden Port 587 und STARTTLS. Bei SendGrid ist das Feld "Benutzername" mit `apikey` vorausgefüllt. In "Einstellungen", "E-Mail" gibt es keine Vorlagen - Sie tragen die Felder von Hand ein.

## Bis E-Mail aktiv ist

Der Installer schreibt `EMAIL_PROVIDER=logger` in `.env`. Dieser Wert allein schaltet E-Mail nicht ein.

Beim ersten Öffnen von "E-Mail" können die Felder aus `.env` gefüllt sein: `EMAIL_SMTP_HOST`, `EMAIL_SMTP_PORT`, `EMAIL_SMTP_SECURE`, `EMAIL_SMTP_USER`, `EMAIL_SMTP_PASSWORD`, `EMAIL_FROM` und `PUBLIC_APP_URL`. Der Status bleibt inaktiv. Nach dem ersten Speichern werden leere Felder nicht erneut aus `.env` gefüllt.

Die nächste Anmeldung, solange E-Mail inaktiv ist, verwendet das Master-Passwort. Nach der E-Mail-Adresse öffnet sich "Willkommen bei Okkey". Der Text lautet: "Weil SMTP nicht konfiguriert oder nicht aktiv ist, melden Sie sich mit Ihrem Master-Passwort an. Es bleibt auf diesem Gerät." Das Feld ist "Master-Passwort", die Schaltfläche ist "Anmelden". "Mit E-Mail-Code anmelden" öffnet den Code-Bildschirm. "Andere E-Mail eingeben" kehrt zur Adresse zurück.

Ein falsches Passwort sagt: "Anmeldung fehlgeschlagen. Prüfen Sie E-Mail und Master-Passwort oder nutzen Sie einen E-Mail-Code." Zu viele Versuche: "Zu viele Versuche. Warten Sie kurz und versuchen Sie es erneut." Wenn E-Mail bereits aktiv ist, sagt dieser Bildschirm: "Dieser Server erfordert einen E-Mail-Code."

Wenn der zweite Faktor noch nicht aktiv ist, öffnet eine erfolgreiche Anmeldung mit Master-Passwort "Authenticator-App hinzufügen?". Der Text lautet: "E-Mail ist auf diesem Server nicht eingerichtet. Eine Authenticator-App ist ein zweiter Schritt, falls jemand Ihr Master-Passwort erfährt." Die Schaltflächen sind "Authenticator einrichten" und "Nicht jetzt". Wenn der zweite Faktor bereits aktiv ist, öffnet sich sofort die [Zwei-Faktor-Authentifizierung](../account/two-factor.md).

Auf dem Code-Bildschirm steht, solange E-Mail inaktiv ist, ein Hinweis: "E-Mail ist auf diesem Server nicht konfiguriert. Der Bestätigungscode steht in den Worker-Logs." Darunter: "Ausführen:" und der Befehl `docker compose logs worker`, sowie der Link "melden Sie sich mit Ihrem Master-Passwort an".

Eine Einladung wird nicht gespeichert, wenn die öffentliche App-Adresse fehlt. Solange E-Mail inaktiv ist, wird eine E-Mail-Einladung mit dem Status "Zustellung ausstehend" gespeichert, und die Nachricht wird nicht über SMTP gesendet. Über dem Formular auf dem Tab "E-Mail" sagt ein Hinweis: "E-Mail ist nicht konfiguriert. Einladungen werden gesendet, wenn die E-Mail funktioniert. Sie können weiterhin Einladungslinks erstellen." Der Hinweis verlinkt auf "E-Mail konfigurieren". Nach einer erfolgreichen Testnachricht werden ausstehende Einladungen, die nicht abgelaufen sind, von selbst gesendet. Die Liste hat "Erneut senden" und "Einladungslink kopieren". Jeder Druck auf "Einladungslink kopieren" erstellt einen neuen Link; der vorherige, einschließlich dem aus der E-Mail, funktioniert nicht mehr. Die Ablaufzeit der Einladung wird nicht verlängert. "Erneut senden" gibt ebenfalls einen neuen Link aus. Der Link gibt Zugriff auf das Annehmen der Einladung. Geben Sie ihn nur an den Empfänger weiter, persönlich. Der Link gilt 14 Tage. Einladen per Link braucht keine E-Mail - siehe [Mitglieder](../workspace/members.md). Eine Tarifanfrage, solange E-Mail inaktiv ist, öffnet eine vorbereitete Nachricht im E-Mail-Programm an `OKKEY_SALES_EMAIL` aus `.env`. Diese Adresse ist kein Feld unter "E-Mail". Siehe [Tarif ändern](../workspace/plan.md).

## E-Mail in den Einstellungen

Der Abschnitt wird nur auf self-hosted gezeigt. Öffnen Sie "Einstellungen", dann "E-Mail". Im Menü steht er zwischen "Allgemein" und "Einträge".

Der Eintrag ist sichtbar, wenn die Rolle die Zeile "E-Mail" erlaubt. "Eigentümer" und "Admin" haben sie an. "Benutzer" hat keine Arbeitsbereichseinstellungen. Auf Enterprise kann dieselbe Zeile einer benutzerdefinierten Rolle gewährt werden. Wenn die Rolle nur anzeigen darf, sind die Felder sichtbar, aber nicht bearbeitbar, und die Testschaltfläche fehlt.

Die Überschrift ist "E-Mail". Die Unterschrift lautet "Konfigurieren Sie ausgehende E-Mails für Anmeldecodes, Arbeitsbereichseinladungen und andere Benachrichtigungen."

Über den Feldern steht der Status. Aktive E-Mail: "E-Mail ist aktiv: Anmeldecodes und Benachrichtigungen werden über SMTP gesendet." Inaktiv: "E-Mail ist inaktiv: SMTP ist nicht verifiziert oder der Test ist fehlgeschlagen." Während Einstellungen laden: "Server-E-Mail-Einstellungen werden geladen…". Wenn sie nicht laden: "Server-E-Mail-Einstellungen konnten nicht geladen werden".

| Feld | Bezeichnung |
| --- | --- |
| "SMTP-Host" | "Hostname oder IP des SMTP-Servers zum Versenden von E-Mails." |
| "Port" | "SMTP-Port (1-65535). Übliche Werte sind 587 oder 465." Ein Wert, der keine Ganzzahl in diesem Bereich ist: "Port muss eine Ganzzahl von 1 bis 65535 sein". |
| "Verschlüsselung" | "Keine", "STARTTLS" oder "TLS". Die Unterschrift lautet "Wie die Verbindung zum SMTP-Server verschlüsselt wird." |
| "Benutzername" | "SMTP-Authentifizierungsbenutzername, falls der Server einen erfordert." |
| "Passwort" | "SMTP-Passwort zur Authentifizierung beim Mailserver." Wenn bereits ein Passwort gespeichert ist, wird das Feld durch die Schaltfläche "Passwort ändern" und das Symbol "Gespeichertes Passwort löschen" ersetzt. Ein neues Passwort verwendet "Neues Passwort eingeben". |
| "Absenderadresse" | "Absenderadresse für System-E-Mails." |
| "Öffentliche App-URL" | "Öffentliche Basis-URL für Links in E-Mails." |

Es gibt keine separate Schaltfläche "Speichern". "Test-E-Mail senden" prüft den Server und speichert die Felder. Während die Nachricht gesendet wird, zählt die Bezeichnung herunter: "Wird gesendet… \{seconds\}", von 30. Erfolg: der Toast "Test-E-Mail gesendet; E-Mail ist aktiv". Die Nachricht geht an die E-Mail der Person, die geklickt hat. Der Betreff ist "Okkey SMTP test". Der Status wird aktiv.

Wenn die Nachricht nicht ausgeht, lautet der Alarm "Test fehlgeschlagen". Der Text lautet: "Die Nachricht wurde nicht gesendet. Sie können die Einstellungen speichern, ohne E-Mail zu aktivieren - Anmeldecodes per E-Mail bleiben aus, bis ein Test erfolgreich ist." Daneben erscheint "Trotzdem speichern". Der Toast lautet "Server-E-Mail-Einstellungen gespeichert". E-Mail bleibt inaktiv. Ein fehlgeschlagenes Speichern sagt "Server-E-Mail-Einstellungen konnten nicht gespeichert werden". Ein fehlgeschlagenes Senden sagt "Test-E-Mail konnte nicht gesendet werden". Keine Antwort innerhalb von 30 Sekunden: "Verbindung zum SMTP innerhalb von 30 Sekunden nicht möglich. Prüfen Sie Host, Port und Verschlüsselung."

Der Test braucht einen Host und eine Absenderadresse. Das Passwort in der Datenbank ist mit `SESSION_SECRET` versiegelt. Die Serverantwort gibt das Passwort selbst nicht zurück.

## Wenn das SMTP-Passwort nicht mehr gelesen werden kann

Das Passwort in den Einstellungen wird mit einem Schlüssel aus `SESSION_SECRET` geöffnet. Nachdem Sie dieses Geheimnis ändern, öffnet sich der alte Wert nicht. Über den Feldern sehen Sie: "Das gespeicherte SMTP-Passwort kann nach einer Änderung des Servergeheimnisses nicht gelesen werden. Bitte geben Sie es erneut ein."

Geben Sie das Passwort erneut ein und senden Sie die Test-E-Mail noch einmal. Das Symbol "Gespeichertes Passwort löschen" entfernt das gespeicherte Passwort beim nächsten Test oder wenn Sie "Trotzdem speichern" wählen.

## Einladungen und der Worker

Eine Einladung braucht die öffentliche App-Adresse. Der Link in der Nachricht gilt 14 Tage. Solange E-Mail inaktiv ist, wartet eine E-Mail-Einladung mit dem Status "Zustellung ausstehend". Nach einer erfolgreichen Testnachricht werden diese Einladungen von selbst gesendet, wenn sie nicht abgelaufen sind. Die Nachricht wird über SMTP gesendet, wenn E-Mail aktiv ist. Einladen per Link nutzt keine E-Mail, aber die öffentliche App-URL ist weiterhin erforderlich. Siehe [Mitglieder](../workspace/members.md).

Solange E-Mail inaktiv ist, kann der Arbeitsbereichseigentümer auf self-hosted den Seitenleisten-Tipp "Server-E-Mail konfigurieren" sehen - er öffnet diesen Abschnitt. Siehe [Erste Einrichtung](../getting-started/first-setup.md).

Die API legt Nachrichten in eine Redis-Queue. Der Worker sendet sie. Wenn der Worker gestoppt ist, warten Nachrichten in der Queue.

Derselbe Worker entfernt Abgelaufenes:

- einmal pro Stunde löscht er Einträge, die länger als die Aufbewahrung des Arbeitsbereichs im Papierkorb waren, und ihre Dateien;
- einmal pro Minute löscht er Kapseln, deren Entfernungszeit überschritten ist, und die zugehörigen Dateien.

Die Aufbewahrung im Papierkorb wird unter "Einstellungen", "Einträge" gesetzt. Siehe [Arbeitsbereichseinstellungen](../workspace/index.md).

## So prüfen Sie

1. Melden Sie sich als "Eigentümer" oder "Admin" an. "Einstellungen" zeigt "E-Mail" zwischen "Allgemein" und "Einträge". "Benutzer" hat keinen Eintrag "Einstellungen".
2. Bis ein Test erfolgreich war, sagt der Status "E-Mail ist inaktiv: SMTP ist nicht verifiziert oder der Test ist fehlgeschlagen." Die nächste Anmeldung öffnet das Master-Passwort. Der Bestätigungscode steht in den Worker-Logs: `docker compose logs worker`.
3. Füllen Sie Host, Port, Verschlüsselung und Absender aus. Wählen Sie "Test-E-Mail senden". Das Postfach der Person, die geklickt hat, erhält "Okkey SMTP test". Der Toast lautet "Test-E-Mail gesendet; E-Mail ist aktiv". Die nächste Anmeldung fragt nach 6 Ziffern.
4. `docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps` zeigt `worker` als running.

## Nächste Schritte

- [Installationsschritte](./free.md)
- [Mitglieder](../workspace/members.md)
- [Tarif ändern](../workspace/plan.md)
- [Erste Einrichtung](../getting-started/first-setup.md)
- [Wenn die Installation stoppt](./troubleshooting.md)

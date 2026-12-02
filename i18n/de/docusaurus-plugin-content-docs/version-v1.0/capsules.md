---
title: Kapseln
sidebar_position: 7
plans: [free, enterprise]
---

# Kapseln

Eine Kapsel teilt Text, eine Datei oder einen Eintrag per Link. Die Inhalte werden auf Ihrem Gerät verschlüsselt. Die Empfängerseite sagt: "Daten werden nur auf Ihrem Gerät entschlüsselt, der Server sieht sie nie". Der Server speichert Chiffretext und Zugriffsregeln.

Seitenleisteneintrag "Kapseln". Der Listentext sagt, Kapseln seien verschlüsselte Einträge zum sicheren Teilen per E-Mail oder Chat.

Eine Kapsel gibt es auf Free und auf Enterprise. Auf self-hosted gibt es eine Datei in einer Kapsel auch auf Free. Erweiterte Zugriffseinstellungen (Ablauf, Empfängerliste, Passwort, Eigentümergenehmigung und ein eigenes Ansichtslimit) gibt es auf Enterprise. Ein in den Arbeitsbereichseinstellungen gesetztes Ansichtslimit gilt auch auf Free.

Arbeitsbereichsrichtlinien werden unter [Kapseleinstellungen](./workspace/index.md#capsules) gesetzt. Wenn ein Mitglied keine Kapseln erstellen darf, ist die Erstellung für es geschlossen.

## Liste

Schaltfläche "Kapsel erstellen". Suche: "Nach Name suchen…". Leere Liste: "Noch keine Kapseln".

Spalten: "Name", "Typ", "Erstellt", "Aktualisiert", "Aktiv", "Ansichten", "Passwortgeschützt". Typ: "Text", "Datei", "Eintrag". "Aktiv" und "Passwortgeschützt" verwenden "Ja" und "Nein".

Eine Zeile kann ausgewählt werden. Das Menü hat "Deaktivieren", "Aktivieren", "Löschen" und "Link kopieren". Nach dem Erstellen lautet der Toast "Kapsel erstellt, Link kopiert".

Das Löschen fragt "Kapsel löschen?". Der Text lautet: "Die Kapsel wird endgültig gelöscht. Ihr Link funktioniert dann nicht mehr." Schaltfläche "Löschen". Die Kapsel geht nicht in den Eintrags-Papierkorb.

## Neue Kapsel

Fenster "Neue Kapsel" oder "Kapsel bearbeiten". Feld "Name".

Inhalt:

- "Text". Feld "Geheimer Text", Platzhalter "Geben Sie den Text ein, den Sie teilen möchten".
- "Datei". "Datei hochladen" und "Datei entfernen". Auf self-hosted ist dieser Typ auf Free verfügbar. Größe und Erweiterungen entsprechen den [Eintragseinstellungen](./workspace/index.md#items). Wenn eine Richtlinie den Typ ausschaltet, sagt die Karte: "Dieser Kapseltyp ist in den Arbeitsbereichseinstellungen deaktiviert. Sie können die Kapsel nur löschen."
- "Eintrag". "Einträge suchen", Platzhalter "Suchtext eingeben". Eine einfache Abfrage sucht nach Titel, der in der Liste gezeigten Beschreibung und URL. Tags treffen nur eine Abfrage der Form `#tag`, und nur bei exakter Übereinstimmung ohne Berücksichtigung der Groß-/Kleinschreibung. Offene Felder im Hauptteil des Eintrags werden ebenfalls durchsucht. Geheimnisfelder nicht. Dann der Feldbereich: "Alle", "Alle außer" oder "Ausgewählt".

"Erweiterte Einstellungen" zeigt, wie viele Blöcke aktiv sind.

Auf Free fehlt dieser Block, solange "Ansichten begrenzen" in den Arbeitsbereichseinstellungen 0 ist. Wenn die Zahl über null liegt, öffnet sich der Block und enthält nur "Ansichten": die Zahl aus der Richtlinie, die nicht geändert werden kann, "Dann:" auf "Deaktivieren", und der Block kann nicht ausgeschaltet werden. Der Tooltip des Schalters lautet "In Ihrem aktuellen Tarif nicht verfügbar".

Auf Enterprise hat der Block fünf Einstellungen. Wenn eine Arbeitsbereichsrichtlinie einen Block bereits eingeschaltet hat, kann er auf der Karte nicht ausgeschaltet werden.

| Block | Was er setzt |
| --- | --- |
| "Ansichten" | "Ansichtslimit:" und "Dann:": "Deaktivieren" oder "Kapsel löschen". |
| "Zeit" | "Aktivieren:", "Deaktivieren um:", "Löschen um:". Voreinstellungen: "Sofort", "Nie", "In 15 Minuten", "In 1 Stunde", "In 6 Stunden", "In 12 Stunden", "In 24 Stunden", "Nach Aktivierung" oder Ihr eigenes Datum. Eine Deaktivierung vor der Aktivierung kann nicht gespeichert werden: "Die Deaktivierungszeit darf nicht vor der Aktivierungszeit liegen". |
| "Zugriff" | "Benutzer auswählen". Eine fremde E-Mail wird mit "… hinzufügen" hinzugefügt. Schlechte Adresse: "Ungültige E-Mail". |
| "Passwort" | "Passwort festlegen:" und "Limit für fehlgeschlagene Versuche:". Beim Bearbeiten behält ein leeres Feld ("Leer lassen, um unverändert zu lassen") das vorherige Passwort. |
| "Genehmigung" | "Genehmigung des Eigentümers vor dem Anzeigen verlangen". |

"Diese Einstellungen als Standard verwenden" merkt sich die Blöcke für die nächsten Kapseln.

:::tip
Auf Free wird eine Kapsel ohne Ansichtsrichtlinie ohne "Erweiterte Einstellungen" erstellt. Ablauf, Passwort, Empfängerliste und Genehmigung erscheinen auf Enterprise.
:::

## Empfängerlink

Die Kapselseite öffnet sich ohne Anmeldung am Tresor. Titel: "Okkey sichere Kapsel". Der Empfänger sieht das Passwort ("Diese Kapsel ist passwortgeschützt", Schaltfläche "Entsperren"), das Warten auf Genehmigung, das Ansichtslimit oder den Ablauf. Das ist, was die Karte eingeschaltet hat.

Kopieren Sie den Link mit "Link kopieren" und fügen Sie den gesamten Link ein. Er enthält ein Fragment `#key=`. Wenn dieser Teil abgeschnitten wird, sagt die Seite, dass der Link keinen Entschlüsselungsschlüssel hat.

Wenn die Richtlinie "Nur Mitglieder" ist, sieht der Empfänger "Melden Sie sich bei Okkey an, um diese Kapsel anzusehen" und die Schaltfläche "Anmelden".

Falsches Passwort: "Falsches Passwort". Versuche aufgebraucht: "Versuchslimit überschritten". Ansichtslimit: "Das Ansichtslimit dieser Kapsel wurde erreicht". Ablauf oder eine ausgeschaltete Kapsel: "Diese Kapsel ist nicht verfügbar, nicht aktiv oder abgelaufen".

"Genehmigung" zeigt dem Eigentümer das Fenster "Kapselzugriff genehmigen". Die Anfrage zeigt "Gerät", "Plattform", "Land", "Stadt" und "Zeit". Land und Stadt können "Unbekannt" sein. Schaltflächen: "Genehmigen", "Zugriff verweigern". "Zur Sperrliste hinzufügen" blockiert diese E-Mail oder IP für diese Kapsel. Während des Wartens sieht der Empfänger "Warten auf Genehmigung durch den Eigentümer…". Eine Ablehnung: "Der Eigentümer hat den Zugriff auf diese Kapsel verweigert".

## So prüfen Sie

1. Erstellen Sie auf Free eine "Text"-Kapsel ohne Ansichtsrichtlinie. Es gibt keinen Block "Erweiterte Einstellungen". Der Toast sagt, der Link wurde kopiert. Öffnen Sie den Link in einem anderen Browser: der Text ist ohne Anmeldung sichtbar.
2. Setzen Sie unter "Einstellungen", "Kapseln", "Ansichten begrenzen" auf 1. Eine neue Kapsel zeigt "Ansichten" an, die Zahl 1, "Dann:" auf "Deaktivieren", und der Schalter kann nicht ausgeschaltet werden. Eine zweite Ansicht des Links sagt, dass das Limit erreicht wurde.
3. Schalten Sie den Typ "Datei" unter "Kapseltypen zulassen" aus. In einer neuen Kapsel ist dieser Typ nicht verfügbar.
4. Schalten Sie auf Enterprise "Passwort" ein und öffnen Sie den Link. Die Seite fragt nach "Kapselpasswort", bevor der Text gezeigt wird.

## Nächste Schritte

- [Kapseleinstellungen](./workspace/index.md#capsules)
- [Tarife](./plans.md)
- [Einträge](./items/index.md)

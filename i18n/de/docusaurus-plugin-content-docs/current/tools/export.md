---
title: Export
sidebar_position: 4
plans: [free, enterprise]
---

# Export

Der Export erstellt die Datei in Ihrem Browser aus einem bereits geöffneten Tresor. Der Abschnittstext lautet: "Exportieren Sie Ihre Daten in eine Datei zur Sicherung oder Übertragung zu einem anderen Dienst."

Export ist auf Free und auf Enterprise verfügbar. Die Datei enthält Einträge im ausgewählten Tresor, die Sie sehen können. Gelöschte Einträge sind nicht enthalten.

## So exportieren Sie

1. "Tresor auswählen, aus dem Einträge exportiert werden". Suche: "Tresor suchen". Ohne Exportberechtigung für diesen Tresor: "Sie können nicht aus dem ausgewählten Tresor exportieren".
2. "Format". Suche: "Format suchen".
3. "Ordner einschließen" wird nur für Formate gezeigt, die Ordnerpfade schreiben. Der Text lautet: "Ordnerpfade werden in den Export geschrieben, damit sie beim Import wiederhergestellt werden können."
4. "Mit Passwort schützen" wird nur für Formate gezeigt, deren Spalte "Passwort" in der Tabelle "ja" ist. Feld "Exportpasswort". Der Text lautet: "Exportierte Datei verschlüsseln. Sie benötigen dieses Passwort später zum Importieren." Solange das Passwort leer ist, kann die Schaltfläche nicht gedrückt werden.
5. Über der Schaltfläche steht, wie viele Einträge in die Datei gehen: "N Einträge werden exportiert". Schaltfläche "Exportieren". Fortschritt: "Einträge werden vorbereitet…", "Vorbereiten N/M: title", "Exportdatei wird erstellt…". Erfolg: "N Einträge nach fileName exportiert". Fehler: "Export fehlgeschlagen".

Der Dateiname beginnt mit `okkey-export-` und dem Datum. Die Erweiterung kommt vom Format.

:::warning
Merken Sie sich das Exportpasswort getrennt vom Master-Passwort. Es öffnet die verschlüsselte Datei beim Import.
:::

## Formate

| Format | Erweiterung | Passwort | Ordner | Anhänge |
| --- | --- | --- | --- | --- |
| Okkey (json) | json | ja | ja | nein |
| Okkey (csv) | csv | nein | ja | nein |
| Okkey ZIP (с файлами) | zip | ja | ja | ja |
| 1Password (csv) | csv | nein | nein | nein |
| 1Password (1pux) | 1pux | nein | ja | nein |
| Bitwarden (json) | json | ja | ja | nein |
| Bitwarden (csv) | csv | nein | ja | nein |
| Bitwarden ZIP (с файлами) | zip | ja | ja | ja |
| Chrome (csv) | csv | nein | nein | nein |
| Microsoft Edge (csv) | csv | nein | nein | nein |
| Firefox (csv) | csv | nein | nein | nein |
| Safari (csv) | csv | nein | nein | nein |
| LastPass (csv) | csv | nein | ja | nein |
| NordPass (csv) | csv | nein | ja | nein |
| RoboForm (csv) | csv | nein | ja | nein |
| KeePass 2 (xml) | xml | nein | ja | nein |
| Kaspersky Password Manager (txt) | txt | nein | nein | nein |
| Kaspersky / My Kaspersky (csv) | csv | nein | nein | nein |
| Yandex Browser (csv) | csv | nein | nein | nein |
| Passwork (json) | json | nein | ja | nein |
| Custom CSV | csv | nein | ja | nein |

Yandex Browser (zip) kann nur importiert werden. Es steht nicht in der Exportliste. Die Okkey- und Bitwarden-ZIP-Namen enthalten in der Oberfläche auch auf Englisch "с файлами".

## So prüfen Sie

1. Öffnen Sie "Exportieren" auf Free und wählen Sie einen persönlichen Tresor mit ein paar Einträgen.
2. Format Okkey (csv): es gibt keinen Schalter "Mit Passwort schützen", und "Ordner einschließen" ist vorhanden. "Exportieren" lädt eine Datei herunter, und der Toast nennt die Anzahl der Einträge und den Dateinamen.
3. Format Okkey (json): "Mit Passwort schützen" erscheint. Bei leerem Passwort kann die Schaltfläche nicht gedrückt werden. Mit Passwort wird die Datei heruntergeladen, und der [Import](./import.md) dieser Datei fragt nach "Exportpasswort".
4. Die Liste enthält kein "Yandex Browser (zip)".

## Nächste Schritte

- [Import](./import.md)
- [Ordner](../items/folders.md)
- [Einträge](../items/index.md)

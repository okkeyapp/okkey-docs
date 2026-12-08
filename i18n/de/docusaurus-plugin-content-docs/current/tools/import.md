---
title: Import
sidebar_position: 3
plans: [free, enterprise]
---

# Import

Der Import übernimmt Einträge aus einer Datei in einen ausgewählten Tresor. Der Abschnittstext lautet: "Übernehmen Sie Daten aus anderen Diensten in wenigen Schritten nach Okkey. Standardformate und gängige Passwort-Manager werden unterstützt."

Import ist auf Free und auf Enterprise verfügbar.

## So importieren Sie

1. "Tresor auswählen, in den Einträge importiert werden". Wenn Sie in diesen Tresor nicht schreiben können: "Sie können nicht in den ausgewählten Tresor schreiben".
2. "Format". Suche: "Format suchen". Leere Suche: "Kein Format gefunden".
3. Eingabemethode: "Datei" oder "Text". "Datei hochladen", "Datei entfernen". Bei Text heißt das Feld "Text", Platzhalter "Exportinhalt einfügen". "Text" verschwindet bei Formaten, die nur eine Datei annehmen. Die Importdatei selbst ist höchstens 200 MB groß.
4. "Ordner importieren" wird nur für Formate gezeigt, die Ordner unterstützen. Der Schalter erstellt den Ordnerbaum und legt Einträge in diese Ordner. Ordner sind persönlich, siehe [Ordner](../items/folders.md).
5. "Importieren". Fortschritt: "Datei wird gelesen…", dann "Importiere N/M: title". Erfolg: "N Einträge importiert. Übersprungen: M." Einige Einträge können ausgelassen werden: "Einige Einträge wurden nicht importiert (N)." Leeres Parsen: "Keine Einträge zum Importieren gefunden".

Wenn eine Okkey (json)-, Okkey ZIP-, Bitwarden (json)- oder Bitwarden ZIP-Datei mit einem Exportpasswort geschützt ist, öffnet sich das Fenster "Exportpasswort". Schaltfläche "Entsperren". Falsches Passwort: "Ungültiges Exportpasswort". Die anderen Formate öffnen dieses Fenster nicht.

Okkey ZIP und Bitwarden ZIP mit Anhängen zeigen einen Hinweis. Das Archiv kann groß sein, jeder Anhang unterliegt dem Größenlimit des Arbeitsbereichs, und nur in den Einstellungen erlaubte Formate werden hochgeladen.

:::note
Dateien aus einem ZIP werden nur dann in Einträge gespeichert, wenn "Dateien in Einträgen zulassen" aktiv ist. Auf self-hosted ist die Einstellung auf Free und auf Enterprise verfügbar.
:::

Eine unbekannte Format-ID wird beim Parsen als Custom CSV gelesen. Die Liste auf dem Bildschirm fordert Sie auf, eines der Formate unten zu wählen.

## Formate

| Format | Datei | Text | Ordner | Exportpasswort |
| --- | --- | --- | --- | --- |
| Okkey (json) | json | ja | ja | ja, wenn die Datei verschlüsselt ist |
| Okkey (csv) | csv | ja | ja | nein |
| Okkey ZIP (с файлами) | zip | nein | ja | ja, wenn die Datei verschlüsselt ist |
| 1Password (csv) | csv | ja | nein | nein |
| 1Password (1pux) | 1pux, zip | nein | ja | nein |
| Bitwarden (json) | json | ja | ja | ja, wenn die Datei verschlüsselt ist |
| Bitwarden (csv) | csv | ja | ja | nein |
| Bitwarden ZIP (с файлами) | zip | nein | ja | ja, wenn die Datei verschlüsselt ist |
| Chrome (csv) | csv | ja | nein | nein |
| Microsoft Edge (csv) | csv | ja | nein | nein |
| Firefox (csv) | csv | ja | nein | nein |
| Safari (csv) | csv | ja | nein | nein |
| LastPass (csv) | csv | ja | nein | nein |
| NordPass (csv) | csv | ja | nein | nein |
| RoboForm (csv) | csv | ja | nein | nein |
| KeePass 2 (xml) | xml | ja | nein | nein |
| Kaspersky Password Manager (txt) | txt | ja | nein | nein |
| Kaspersky / My Kaspersky (csv) | csv | ja | nein | nein |
| Yandex Browser (csv) | csv | ja | nein | nein |
| Yandex Browser (zip) | zip | nein | nein | nein |
| Passwork (json) | json | ja | nein | nein |
| Custom CSV | csv | ja | nein | nein |

Die Namen "Okkey ZIP (с файлами)" und "Bitwarden ZIP (с файлами)" stehen so auch in der englischen Oberfläche. Die Spalte "Ordner" zeigt, ob der Bildschirm den Schalter "Ordner importieren" hat.

## So prüfen Sie

1. Öffnen Sie "Importieren" auf Free. Die Liste "Format" enthält die Zeilen der Tabelle, einschließlich "1Password (csv)" und "1Password (1pux)".
2. Wählen Sie Chrome (csv). Es gibt zwei Tabs, "Datei" und "Text". Es gibt keinen Schalter "Ordner importieren".
3. Wählen Sie Okkey ZIP (с файлами). Nur "Datei" bleibt, Ordner sind verfügbar, und der Anhangshinweis steht unter dem Feld.
4. Importieren Sie eine kurze csv in den persönlichen Tresor. Der Toast sagt "N Einträge importiert. Übersprungen: M." Die Einträge erscheinen im ausgewählten Tresor.

## Nächste Schritte

- [Export](./export.md)
- [Ordner](../items/folders.md)
- [Eintragseinstellungen](../workspace/index.md#items)

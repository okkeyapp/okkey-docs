---
title: Felder und Abschnitte
sidebar_position: 3
plans: [free, enterprise]
---

# Felder und Abschnitte

Ein Eintrag ist ein Name, Tags, Abschnitte und Felder. Geheimnisfelder bleiben verborgen, bis Sie sie anzeigen, sodass sie auf der Karte nicht offen liegen.

Auf der Karte: "Eintragsname" (Platzhalter "Name"), "Tags", "Symbol hochladen" (JPG oder PNG, sonst "Wählen Sie ein JPG- oder PNG-Bild."). Speicherort: Bezeichnung "Speichern in", Tresor-Platzhalter "Tresor auswählen", Ordner "Kein Ordner". Schaltflächen "Speichern" und "Abbrechen". Benutzerdefinierte Felder und Abschnitte: "Feld hinzufügen", "Abschnitt mit Feld hinzufügen".

Preset-Abschnitte kommen zuerst. Benutzerdefinierte Abschnitte können zusammen mit ihren Feldern neu angeordnet werden. Ein benutzerdefinierter Abschnittstitel verwendet den Platzhalter "Titel hinzufügen". Einen Abschnitt löschen ist "Abschnitt löschen", wenn der Abschnitt es erlaubt. Ein Feld löschen ist "Feld löschen". Erforderliche Preset-Felder (Login, Passwort, die erste URL, API-Name, API-Geheimnisse, Kartennummer, Ablauf, CVC, persönlicher Vor- und Nachname) werden so nicht gelöscht.

Das Feld "Datei" und die Kategorie "Sichere Dateien" erscheinen, wenn "Dateien in Einträgen zulassen" aktiv ist. Diese Einstellung ist auf Free und auf Enterprise verfügbar.

## Typen, die Sie hinzufügen können

Bezeichnungen der Typen, die Sie hinzufügen können:

| Typ |
| --- |
| "Text" |
| "E-Mail" |
| "Telefon" |
| "Adresse" |
| "Datum" |
| "Website-URL" |
| "Auswahl" |
| "Mehrzeiliger Text" |
| "Geheimnis" |
| "TOTP" |
| "Wiederherstellungscodes" |
| "Datei" |
| "Eintrag" |

"Passwort" und CVC sind bereits in den Presets "Login / Passwort" und "Kreditkarte".

"Treuekarte", "Fahrzeug" und "Reisebuchung" sind aus "Text", "Datum", "Auswahl" und "Mehrzeiliger Text" gebaut. "Treuekarte", "Fahrzeug" und "Reisebuchung" haben kein Feld "Website-URL". Die Modi "Auf gesamter Website ausfüllen", "Nur auf dieser URL ausfüllen" und "Kein Autofill" gelten für sie nicht: die Erweiterung bietet diese Einträge auf jeder Seite an, auf der sie ein Formular dieser Kategorie erkennt.

Eine Adresse teilt sich in "Straße", "Haus / Gebäude", "Wohnung", "Stadt/Ort/Vorort", "Bundesland/Provinz", "PLZ", "Land". Ländersuche: "Länder suchen", leer - "Keine Länder gefunden".

Datei: "Datei hochladen", "Datei löschen". Größenlimit und Erweiterungen kommen aus den Arbeitsbereichseinstellungen. Der Hinweis zeigt das Maximum.

"Eintrag": ein Link zu einem anderen Eintrag im Arbeitsbereich. Geben Sie in "Einträge suchen" einen Titel ein und wählen Sie einen Eintrag aus der Liste. Das Zahnrad am Feld öffnet einen Filter nach Kategorie. Im Ansichtsmodus hat der ausgewählte Eintrag "Eintrag öffnen". Wenn der verknüpfte Eintrag nicht verfügbar ist, zeigt das Feld "Link verloren".

Ein Datum öffnet einen Kalender.

Mehrzeiliger Text kann formatiert werden. Markieren Sie den Text, darüber erscheint eine Leiste: Absatzstil (normal und drei Überschriftenebenen), fett, kursiv, durchgestrichen, unterstrichen, Aufzählungs- und nummerierte Liste, Link, Hervorhebung, Inline-Code, Codeblock, Zitat. Der Text wird als Markdown gespeichert. Im Ansichtsmodus wird die Formatierung fertig angezeigt, und ein Codeblock hat eine Kopier-Schaltfläche. Die Erweiterung zeigt den formatierten Text, und das Bearbeiten des Eintrags öffnet sich in der Web-App.

TOTP zeigt den Code und die verbleibende Zeit. Im Feldmenü: "Neues TOTP-Geheimnis eingeben".

Wiederherstellungscodes: "Codes anzeigen" / "Codes ausblenden". Im Ansichtsmodus können verwendete Codes abgehakt werden.

Ein Geheimnis ist standardmäßig verborgen. "Wert anzeigen" zeigt es, wenn das Feld kein eigenes Menü hat.

## Feld-Zahnrad

Das Zahnrad öffnet zusätzliche Einstellungen für das Feld. Das Menü hängt vom Typ ab.

| Feld | Einträge |
| --- | --- |
| Festes Login-Passwort | "Passwort anzeigen" / "Passwort ausblenden", "Generator". |
| Konfigurierbares Geheimnis | Art: "Passwort", "Einzeiliges Geheimnis", "Mehrzeiliges Geheimnis". Dann Anzeigen und "Generator". Für ein Passwort sind die Anzeigebezeichnungen "Passwort anzeigen"; für ein Geheimnis "Geheimnis anzeigen". |
| TOTP | "Neues TOTP-Geheimnis eingeben". |
| URL im Login-Website-Abschnitt | "Auf gesamter Website ausfüllen", "Nur auf dieser URL ausfüllen", "Kein Autofill". Das nutzt die [Erweiterung](../apps/extension.md). |
| Telefon | "Maskierung aktivieren" / "Maskierung deaktivieren". Die Maskierung versteckt die Nummer, bis sie ausgeschaltet wird. |
| CVC/PIN | "CVC/CVV anzeigen" / "CVC/CVV ausblenden". |
| Auswahl | "Bearbeitungsmodus öffnen" / "Bearbeitungsmodus beenden". Im Bearbeitungsmodus sind die Optionen "Ein Wert pro Zeile". Leere Liste: "Keine Einträge". |
| Mehrzeiliger Text | "Klicken zum Kopieren aktivieren" / "Klicken zum Kopieren deaktivieren", "Rich-Text-Editor aktivieren" / "Rich-Text-Editor deaktivieren". Mehrzeiliger Text funktioniert wie ein offenes Dokument mit Formatierung, daher ist Klicken zum Kopieren des gesamten Felds standardmäßig aus: Sie können Teile des Texts auswählen und kopieren. Bei Bedarf schalten Sie Klicken zum Kopieren in den Feldeinstellungen über das Zahnrad ein. Der Editor ist standardmäßig an. Bei ausgeschaltetem Editor bleibt das Feld ein normales Textfeld und Markdown-Zeichen bleiben so sichtbar, wie sie eingegeben wurden. |

Der Generator im Feld: Länge 4-128, Mengen "A-Z", "a-z", "0-9", "!@#$%^&*", "Stärke:", "Knackzeit:", "Neu generieren", "Einfügen", "Abbrechen".

Ein Feld auf der Karte kopieren ist "Kopieren". Geheimnisse sind nicht in der Listensuche enthalten.

Einen neuen Eintrag ohne Speichern zu verlassen fragt "Ohne Speichern verlassen?" - "Alle eingegebenen Daten gehen verloren." Schaltfläche "Weiter".

:::tip
URL-Autofill-Modi liegen im Zahnradmenü des Felds. Sie entscheiden, ob die Erweiterung das Passwort auf der gesamten Website oder nur unter dieser Adresse ausfüllt.
:::

## Nächste Schritte

- [Kategorien und Vorlagen](./categories.md)
- [Eintragsaktionen](./actions.md)
- [Browser-Erweiterung](../apps/extension.md)
- [Eintragseinstellungen](../workspace/index.md#items)

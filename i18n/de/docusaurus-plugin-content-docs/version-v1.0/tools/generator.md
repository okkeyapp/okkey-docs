---
title: Generator
sidebar_position: 2
plans: [free, enterprise]
---

# Generator

Drei Tabs: "Passwort", "Passphrase", "Benutzername". Sie funktionieren in der Web-App und in der Erweiterung gleich. Das Erweiterungsfenster ist in der [Browsererweiterung](../apps/extension.md) beschrieben.

Das Passwort wird im Browser gebaut. Generatoreinstellungen werden in diesem Browser gemerkt und nicht in den Tresor geschrieben. Der Generator ist auf Free und auf Enterprise.

Die Aktualisieren-Schaltfläche heißt für Screenreader "Neu generieren". Kopieren nutzt den Tooltip "Kopieren" und für Screenreader "Generierten Wert kopieren".

## Passwort {#password}

Länge 4-128, Standard 16. Die Schiebereglerbeschriftung ist "Zeichen: N". Standardsets: "A-Z" an, "a-z" an, "0-9" an, "!@#$%^&*" aus. Wenn Sie alle vier Sets ausschalten, bleibt "a-z" an.

Neben dem Wert: "Stärke:" und "Knackzeit:". Stärke: "Schwach", "Mittel", "Gut", "Stark", "Ausgezeichnet". Knackzeit: "Sofort", "Stunden", "Tage", "Monate", "Jahre", "Jahrzehnte", "Jahrhunderte", "Nie". Das ist eine Entropieschätzung, kein Versprechen, wie lange ein Raten dauern würde.

Derselbe Generator öffnet sich aus einem Eintrag: "Generator" an einem Passwortfeld, dann "Einfügen" oder "Abbrechen". Auf der Eintragskarte heißt die Aktualisieren-Schaltfläche "Neu generieren".

## Passphrase {#passphrase}

Wörter kommen aus der großen EFF-Liste. Der Standard sind 3 Wörter, Trenner `-`, ohne Großbuchstaben und ohne Ziffer. Wortbereich: 3-20. Die Schiebereglerbeschriftung ist "Wörter: N".

"Großschreiben" hebt den ersten Buchstaben jedes Wortes. "Zahl einschließen" hängt eine Ziffer 0-9 an ein zufälliges Wort. "Worttrenner" ist ein Zeichen. Wenn Sie mehr tippen, bleibt das erste Zeichen. Ein leerer Wert wird durch `-` ersetzt.

## Benutzername {#username}

Ein Wort aus derselben Liste. "Großschreiben". "Zahl einschließen" hängt 4 Ziffern von 0000 bis 9999 an. Beide Schalter sind standardmäßig aus.

## So prüfen Sie

1. Öffnen Sie "Werkzeuge", "Generator". Der Tab "Passwort" ist aktiv, die Länge ist 16, und Symbole sind aus.
2. Schalten Sie "a-z", "A-Z" und "0-9" aus. "a-z" schaltet sich wieder ein, und das Passwort bleibt nicht leer.
3. Unter "Passphrase" setzen Sie 3 Wörter und einen Trenner länger als ein Zeichen. Der Wert behält das erste Zeichen.
4. Schließen Sie den Tab und öffnen Sie den Generator erneut. Länge und Sets sind dieselben, und es wurde kein neuer Eintrag in den Tresor geschrieben.

## Nächste Schritte

- [Einträge](../items/index.md)
- [Import](./import.md)
- [Eintragseinstellungen](../workspace/index.md#items)

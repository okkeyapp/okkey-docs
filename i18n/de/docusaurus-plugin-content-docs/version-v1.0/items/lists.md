---
title: Eintragslisten
sidebar_position: 5
plans: [free, enterprise]
---

# Eintragslisten

Die Liste "Alle Einträge" wird auf dem Client aus entschlüsselten Einträgen gebaut. Deshalb geht die Suche nicht an den Server und schaut nicht in Geheimnisse. Leer: "Keine Einträge". Während Daten unterwegs sind: "Einträge werden geladen". Eine lange Liste lädt beim Scrollen nach.

Suche, Filter und Sortierung sind drei verschiedene Mechanismen. Der Filter ersetzt die Suche nicht.

## Suche

Feld "Suchen…", Löschsteuerung "Suche löschen".

Solange das Feld Text hat, bleiben Tresor, Tresorsicht, Ordner und Kategorie außerhalb der Stichprobe: jeder geladene Eintrag wird durchsucht, dann wird der Filter (Favoriten, Archiv und so weiter) darübergelegt. Die Sortierung während der Suche ist zuerst Trefferqualität, dann die gewählte Sortierung.

Ein Treffer im Titel zählt mehr als ein Treffer in einer Adresse. Die erste Adresse zählt mehr als die nächste.

Eine Abfrage, die mit `#` beginnt und Text nach dem Hash hat, sucht den gesamten Tag und ignoriert Groß-/Kleinschreibung. Andere Felder bleiben bei dieser Abfrage außen vor. Ein anderer Tag versteckt den Eintrag.

Geheimnisse, Passwörter und Notizen bleiben außerhalb dieses Treffers. Die Zeilenbeschreibung ist auf dem Bildschirm, und die Suche nutzt sie nicht. Die Suche im Kapselfenster ist separat: sie schaut auf offene Felder der Preset-Abschnitte.

Ein Tag kann auch aus dem Filter gewählt werden, Eintrag "Tags": Suche "Tags suchen", leer - "Keine Tags gefunden". Die Wahl setzt `#tag` in das Suchfeld.

:::tip
Eine Textsuche lässt den Tresor und den Ordner fallen. Um in einem Tresor zu bleiben, nutzen Sie den Filter.
:::

## Filter

Die Schaltfläche ist für die Barrierefreiheit mit "Eintragsliste filtern" beschriftet. Das Menü hat nur vier Modi. Alles andere ist ein Bereich (Tresor, Ordner, Kategorie, Tag) oder ein Filter aus dem Monitoring.

Den Bereich zu löschen ist die rote Schaltfläche auf dem Chip. Sie entfernt Tresor, Ordner, Suche und Filter. Sortierung und der offene Eintrag bleiben. "Alle Einträge" in der Seitenleiste bedeutet dasselbe.

| Eintrag | Was bleibt |
| --- | --- |
| "Alle Einträge" | Nicht gelöscht und nicht archiviert. |
| "Favoriten" | Dasselbe, plus als Favorit markierte Einträge. Archiv und Papierkorb landen hier nicht. |
| "Archiviert" | Archiv, nicht Löschung. |
| "Kürzlich gelöscht" | Als gelöscht markierte Einträge. Sie bleiben hier, bis die [Aufbewahrung](../workspace/index.md#items) endet. |

Bereiche im selben Menü:

| Bereich | Warum |
| --- | --- |
| "Tresore" | Ein Tresor. Die Liste verengt sich auf seine Einträge, wenn keine Textsuche läuft. |
| "Ordner" | Der ausgewählte Ordner und verschachtelte Ordner. Der Erweiterungsfilter funktioniert genauso. |
| "Kategorien" | Nur Einträge dieser Kategorie. Leer: "Keine Kategorien mit Einträgen". Eine Kategorie wird nicht mit einer bereits getippten Suche kombiniert: die Suche gewinnt. |
| "Tags" | Wandelt die Wahl in eine `#tag`-Suche um. |

"Persönlich" und "Geteilt" auf der Monitoring-Seite wählen eine Menge von Tresoren. In der Liste erscheinen sie als Chip.

Monitoring-Filter stehen nicht im Filtermenü. "Anzeigen" unter [Monitoring](../monitoring.md) setzt sie. "Monitoring" ist auf Enterprise. Wenn der Parameter noch in der Adresse steht, behält die Liste nicht archivierte, nicht gelöschte Einträge aus dem Bericht:

| Adressfilter | Bezeichnung, die der Auslöser zeigt |
| --- | --- |
| reused | "Wiederverwendete Passwörter" |
| strong | "Starke Passwörter" |
| medium | "Mittlere Passwörter" |
| weak | "Schwache Passwörter" |
| stale | "Veraltete Passwörter" |
| compromised | "Kompromittierte Passwörter" |
| 2fa-gap | "2FA verfügbar, aber nicht eingerichtet" |
| passkey-gap | "Passkeys verfügbar, aber nicht eingerichtet" |

"Anzeigen" beschriftet den Filter mit dem Titel der Monitoring-Karte.

Während ein Monitoring-Bericht lädt, wartet die Liste darauf, wenn ein solcher Filter aktiv ist. Die Passkey-Karte ist derzeit immer leer, daher liefert "Anzeigen" darauf eine leere Liste.

## Sortierung

Schaltfläche "Eintragsliste sortieren". Der Standard ist "Neueste zuerst".

Gruppe "Nach Datum:":

| Eintrag | Reihenfolge |
| --- | --- |
| "Neueste zuerst" | Nach der Aktualisierungszeit des Eintrags. Listenabschnitte sind Monat und Jahr. |
| "Älteste zuerst" | Dasselbe Feld, älteste zuerst. |

Gruppe "Nach Alphabet:":

| Eintrag | Reihenfolge |
| --- | --- |
| "Alphabet" | Nach Titel. Die Buchstabenreihenfolge folgt auch in der englischen Oberfläche dem russischen Alphabet. |
| "Umgekehrtes Alphabet" | Die umgekehrte Reihenfolge. |

Alphabetabschnitte sind der erste Buchstabe des Titels in Großschreibung der Oberflächensprache. Wenn das erste Zeichen kein Buchstabe ist, ist der Abschnitt `#`. `#` kommt in der Abschnittsreihenfolge immer vor Buchstaben. Innerhalb eines Abschnitts ist die Zeilenreihenfolge die gewählte Sortierung.

## Nächste Schritte

- [Monitoring](../monitoring.md)
- [Ordner](./folders.md)
- [Eintragsaktionen](./actions.md)

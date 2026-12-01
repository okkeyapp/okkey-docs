---
title: Arbeitsbereichseinstellungen
sidebar_position: 1
plans: [free, enterprise]
---

import HashRedirect from '@site/src/components/HashRedirect';

# Arbeitsbereichseinstellungen

Der Seitenleisteneintrag "Einstellungen" legt die Regeln des Arbeitsbereichs fest: den Namen, die Papierkorb-Aufbewahrung, Dateien, Kapseln, wer Einstellungen sehen kann und wer Einträge sehen kann.

Auf self-hosted hat ein Eigentümer einen Arbeitsbereich. Das gilt auf Free und auf Enterprise. Der Eigentümer erstellt diesen Arbeitsbereich bei der ersten Servereinrichtung. Eine neue Person erscheint nur per Einladung und tritt sofort dem Arbeitsbereich des Eigentümers bei. Ein zweiter Arbeitsbereich kann nicht erstellt werden, und es gibt keinen Arbeitsbereichswechsler. Ein entferntes Mitglied verliert den Zugriff auf den Server. Ein persönlicher Tresor innerhalb des Arbeitsbereichs ist kein eigener Arbeitsbereich.

Die Seite öffnet sich auf "Allgemein". Das Einstellungsmenü hat eigene Einträge: "E-Mail", "Einträge", "Kapseln", "Rollen", "Profile", "Mitglieder", "Tresore" und "Tarif ändern". "E-Mail" gibt es nur self-hosted und sitzt direkt nach "Allgemein". "Abrechnung & Rechnungen" steht nicht im Menü.

Eine Rolle öffnet Einstellungsabschnitte. Ein Profil öffnet Einträge, Felder und Aktionen in einem Tresor.

:::tip
Eine Rolle und ein Profil haben unterschiedliche Aufgaben. Eine Rolle betrifft Arbeitsbereichseinstellungen. Ein Profil betrifft Einträge in einem Tresor.
:::

<HashRedirect map={{"roles": "workspace/roles", "profiles": "workspace/profiles", "members": "workspace/members", "how-to-invite": "workspace/members#how-to-invite", "member-card": "workspace/members#member-card", "vaults": "workspace/vaults#vault-settings", "personal-vault": "workspace/vaults#personal-vault-settings", "shared-vaults": "workspace/vaults#shared-vault-settings"}} />

## Einstellungsabschnitte {#settings-sections}

| Abschnitt | Seite |
| --- | --- |
| "Allgemein" | [Allgemein](#general) |
| "E-Mail" | [E-Mail](../install/email.md) |
| "Einträge" | [Einträge](#items) |
| "Kapseln" | [Kapseln](#capsules) |
| "Rollen" | [Rollen](./roles.md) |
| "Profile" | [Profile](./profiles.md) |
| "Mitglieder" | [Mitglieder](./members.md) |
| "Tresore" | [Tresore](./vaults.md) |
| "Tarif ändern" | [Tarif ändern](./plan.md) |

Wer einen Abschnitt sieht, entscheidet die Rolle. Eingebaute Rollen: "Eigentümer", "Admin", "Benutzer". "Benutzer" hat keinen Zugriff auf Arbeitsbereichseinstellungen.

## Allgemein {#general}

Name, Logo und Kachelfarbe des Arbeitsbereichs.

| Einstellung | Wie Sie sie ändern |
| --- | --- |
| "Name des Arbeitsbereichs" | Der Name, den Mitglieder sehen. Er wird gespeichert, wenn Sie das Feld verlassen. |
| "Logo hochladen", "Logo entfernen" | Die Logodatei wird im persönlichen Tresor gespeichert. Ohne persönlichen Tresor ist Upload nicht verfügbar: "Logo-Upload nicht verfügbar: persönlicher Tresor nicht gefunden." Solange kein Logo da ist, stehen "oder" und "Farbe ändern" neben der Upload-Schaltfläche. Wenn ein Logo hochgeladen ist, wird die Farbsteuerung durch "Logo entfernen" ersetzt, und erneutes Hochladen heißt weiterhin "Logo hochladen". |
| "Farbe ändern", "Benutzerdefinierte Farbe" | Eine von zehn voreingestellten Farben oder Ihre eigene Farbe aus 3 oder 6 Hex-Ziffern. |

Das Löschen des Arbeitsbereichs wird in diesem Abschnitt auf Free nicht gezeigt.

## Einträge {#items}

Papierkorb-Aufbewahrung und die Regeln für Dateien in Einträgen. Mehr in [Einträge](../items/index.md).

| Einstellung | Was sie tut | Wie Sie sie setzen |
| --- | --- | --- |
| "Aufbewahrung gelöschter Einträge" | Nach diesem Zeitraum werden gelöschte Einträge vom Server entfernt. Der Standard sind 30 Tage. | Eine Liste: "1 Tag", "3 Tage", "7 Tage", "14 Tage", "30 Tage". |
| "Dateien in Einträgen zulassen" | Erlaubt das Feld "Datei" und die Kategorie "Sichere Dateien". Standardmäßig an. | Ein Schalter. Auf self-hosted ist die Einstellung auf Free und auf Enterprise. |
| "Erlaubte Upload-Dateiformate" | Eine Liste von Erweiterungen. Der Standard ist `jpg`, `png`, `pdf`, `zip`, `rar`. | Wird gezeigt, solange der Dateischalter an ist. Eine leere Liste begrenzt Erweiterungen nicht. |
| "Maximale Dateigröße" | Das Größenlimit einer Datei in einem Eintrag. Der Standard ist 2. | Eine Zahl von 1 bis 1024. Der Feldtext lautet "Maximale Dateigröße in einem Eintrag von 1 bis 1024 MB". |

Dieselben Limits gelten für Dateien aus einem ZIP beim [Import](../tools/import.md). Self-hosted hat keine Obergrenze für die Gesamtgröße des Tresors.

## Kapseln {#capsules}

Wer im Arbeitsbereich Kapseln erstellen darf und welche Limits erforderlich sind. Wie eine Kapsel für den Empfänger aussieht, steht unter [Kapseln](../capsules.md).

Kapseln selbst, inklusive einer Datei, gibt es auf Free und auf Enterprise. Auf Free hat diese Seite drei Einstellungen. Die anderen Richtlinienschalter gibt es auf Enterprise.

| Einstellung | Was sie tut | Tarif |
| --- | --- | --- |
| "Kapseln zulassen" | Wer Kapseln erstellt: "Niemand", "Alle", "Ausgewählt", "Alle außer". "Ausgewählt" und "Alle außer" zeigen "Mitglieder auswählen". Der Standard ist "Alle". | Free und Enterprise |
| "Kapseltypen zulassen" | Welche Arten erstellt werden können: "Text", "Datei", "Eintrag". "Alle" bedeutet alle drei. Eine leere Auswahl blockiert die Erstellung. | Free und Enterprise |
| "Ansichten begrenzen" | Eine Ansichtszahl. 0 entfernt das Limit. Eine Zahl über null schaltet den Block "Ansichten" in der Karte ein, und er kann dort nicht ausgeschaltet werden. Auf Free ist die Aktion nach dem Limit fest: "Deaktivieren". | Free und Enterprise |
| "Zeitbasierte Deaktivierung verlangen" | Eine Deaktivierungszeit ist erforderlich. Die Option "Nie" verschwindet. | Enterprise |
| "Zugriffseinstellungen verlangen" | Der Block "Zugriff" ist immer an. | Enterprise |
| "Benutzerzugriff" | "Jeder" oder "Nur Mitglieder". | Enterprise |
| "Passwort verlangen" | Das Kapselpasswort ist immer an. | Enterprise |
| "Passwort-Versuchslimit" | Die Anzahl fehlgeschlagener Versuche. 0 entfernt das erzwungene Limit. | Enterprise |
| "Genehmigung verlangen" | Das Anzeigen der Kapsel wartet auf die Entscheidung des Eigentümers, und das kann auf der Karte nicht ausgeschaltet werden. | Enterprise |

Auf Free können erweiterte Einstellungen an der Kapsel selbst nicht eingeschaltet werden. Wenn hier bereits ein Ansichtslimit gesetzt ist, zeigt die Karte nur einen gesperrten Block "Ansichten".

## So prüfen Sie

1. Öffnen Sie "Einstellungen". "Allgemein" ist zuerst, dann auf self-hosted "E-Mail", dann "Einträge" und "Kapseln".
2. Unter "Einträge" ist der Schalter "Dateien in Einträgen zulassen" auf Free verfügbar. Ein leeres Formatfeld schneidet Erweiterungen nicht ab, und die Dateigrößenzahl bleibt zwischen 1 und 1024.
3. Unter "Kapseln" auf Free sehen Sie "Kapseln zulassen", "Kapseltypen zulassen" und "Ansichten begrenzen". Die Schalter für Passwort, Ablauf und Genehmigung fehlen.
4. Setzen Sie "Ansichten begrenzen" über null und öffnen Sie "Kapsel erstellen". Der Block "Ansichten" ist an und kann nicht ausgeschaltet werden.

## Nächste Schritte

- [Mitglieder](./members.md)
- [Tresore](./vaults.md)
- [Kapseln](../capsules.md)
- [Tarife](../plans.md)

---
title: Profil
sidebar_position: 2
plans: [free, enterprise]
---

import HashRedirect from '@site/src/components/HashRedirect';

# Profil

"Meine Einstellungen" auf Free und auf Enterprise. Das sind Ihr Name, E-Mail, Sprache, Region und Master-Passwort. Die Fensteradresse ist `?popup=settings`. Der Eintrag "Master-Passwort" ist `?popup=settings|vault`.

<HashRedirect map={{"sign-in-methods": "account/#sign-in-methods", "two-factor-authentication": "account/two-factor", "recovery": "account/recovery", "trusted-devices": "account/recovery#trusted-devices", "trusted-contacts": "account/recovery#trusted-contacts"}} />

## Allgemein {#general}

Die Seitenüberschrift lautet "Allgemeine Einstellungen". Der Block "Kontosicherheit" steht oben.

| Einstellung | So ändern Sie sie |
| --- | --- |
| "Vorname", "Nachname" | Die Felder speichern von selbst. Toast: "Gespeichert". |
| E-Mail | "E-Mail ändern" öffnet "E-Mail ändern". |
| "Sprache" | Deutsch, English, Español, Français, Nederlands, Português (Brasil), Русский. Derselbe Schalter "Sprache" steht im Web-Header. |
| "Wohnregion" | Eine Liste mit der Suche "Region suchen…". |

### E-Mail ändern

1. Klicken Sie auf "E-Mail ändern". Das Fenster zeigt "Aktuelle E-Mail" und das Feld "Neue E-Mail".
2. Klicken Sie auf "Weiter". Ein 6-stelliger Code geht an die neue Adresse. Der Text lautet "Geben Sie den 6-stelligen Code ein, der gesendet wurde an".
3. Klicken Sie auf "Bestätigen". "Zurück zur E-Mail" kehrt zum E-Mail-Feld zurück.

Ein falscher Code: "Ungültiger Code. Versuchen Sie es erneut." Ein abgelaufener Code: "Der Code ist abgelaufen. Gehen Sie zurück und fordern Sie einen neuen Code an." Eine bereits genutzte Adresse: "Diese E-Mail wird bereits verwendet." Dieselbe Adresse: "Dies ist die aktuelle E-Mail Ihres Kontos."

Design und Akzent für diesen Browser stellen Sie in der [Gerätepersonalisierung](./devices.md#personalization) ein.

## Master-Passwort {#master-password}

Das Master-Passwort öffnet den Tresor. Der Server speichert es nicht. Die Seite zeigt "Letzte Änderung des Master-Passworts" und die Schaltfläche "Master-Passwort ändern".

"Master-Passwort ändern" fragt nach "Aktuelles Master-Passwort", "Neues Master-Passwort" und "Neues Master-Passwort bestätigen". Die Schaltfläche ist "Ändern". Das neue Passwort hat mindestens 12 Zeichen. Sonst: "Das Master-Passwort muss mindestens 12 Zeichen lang sein". Ein falsches aktuelles Passwort: "Das aktuelle Master-Passwort ist falsch". Eine Abweichung: "Die neuen Passwörter stimmen nicht überein".

"Master-Passwort erforderlich" markiert Zonen, in denen der Zugriff erneut bestätigt werden muss. Bis die Zone bestätigt ist, lautet der Bildschirm "Zugriff bestätigen".

- Abschnitte: "Kapseln", "Monitoring" (wenn dieser Eintrag im Menü ist), "Werkzeuge", "Tresor-Einstellungen".
- Popups: "Meine Einstellungen", "Einträge", "Kapseln", "Tresore", "Ordner".
- Aktionen: "Löschen".

Leerlaufzeit, Sperre im Schlaf, Zwischenablage, Biometrie und PIN stellen Sie unter [Entsperren](./unlock.md) ein. Sie bleiben auf diesem Gerät.

## So prüfen Sie es

1. Öffnen Sie "Meine Einstellungen", "Allgemein". Sie sehen "Vorname", "Nachname", "E-Mail ändern", "Sprache" und "Wohnregion".
2. Ändern Sie den Vornamen. "Gespeichert" erscheint, und der Name ist nach dem Neuladen noch da.
3. "Master-Passwort ändern" mit einem neuen Passwort unter 12 Zeichen zeigt den Mindestlängentext. Ein Passwort mit 12 Zeichen oder mehr geht durch.
4. Schalten Sie unter "Master-Passwort erforderlich" "Löschen" ein. Das Löschen eines Eintrags öffnet "Zugriff bestätigen".

## Nächste Schritte

- [Zwei-Faktor-Authentifizierung](./two-factor.md)
- [Wiederherstellung](./recovery.md)
- [Entsperren](./unlock.md)
- [Ersteinrichtung](../getting-started/first-setup.md)

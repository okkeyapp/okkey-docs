---
title: Über Okkey
sidebar_position: 1
slug: /
plans: [free, enterprise]
---

# Über Okkey

Okkey ist ein Passwortmanager, den Sie selbst installieren. Einträge werden auf Ihrem Gerät verschlüsselt. Der Server speichert Ciphertext und kann die Tresore nicht lesen.

Diese Seiten betreffen self-hosted Okkey. Sie installieren es selbst und erhalten den Tarif Free. Ein Okkey-Mitarbeiter richtet Enterprise ein. Siehe [Tarife](./plans.md).

:::note
Dies ist die Dokumentationslinie v1.0. Sie deckt derzeit Release [1.0.0-beta.2](https://github.com/okkeyapp/okkey/releases/tag/v1.0.0-beta.2) ab. Spätere 1.0.x-Betas und Patches aktualisieren dieselben Seiten.
:::

Clients: Web, mobile App, Desktop und eine Browsererweiterung. Der Open-Source-Code liegt in [okkeyapp/okkey](https://github.com/okkeyapp/okkey).

## Wie das Produkt aufgebaut ist

- **Benutzer** - ein Konto.
- **Gerät** - ein vertrauenswürdiges Anmeldegerät. Ein neues Gerät muss ausdrücklich bestätigt werden.
- **Arbeitsbereich** - eine Gruppe von Tresoren und Mitgliedern. Auf self-hosted hat ein Eigentümer einen Arbeitsbereich: Eingeladene treten ihm bei, und es gibt keine getrennten persönlichen Arbeitsbereiche.
- **Tresor** - ein Container für Einträge mit eigenem Schlüssel.
- **Eintrag** - ein Login, eine Karte, eine Notiz und andere Kategorien.
- **Ordner** - Ihre eigene Gruppierung von Einträgen. Nur der Ordnerbesitzer sieht ihn.
- **Kapsel** - eine verschlüsselte Freigabe von Text, einer Datei oder einem Eintrag per Link.

Die Seitenleiste hat "Alle Einträge", "Kapseln", "Werkzeuge", "Einstellungen" sowie die Abschnitte "Tresore" und "Ordner". "Monitoring" erscheint auf Enterprise.

Free umfasst Kapseln inklusive einer Datei, Dateien in Einträgen, eingebaute Rollen und Profile, den Wiederherstellungsschlüssel, einen geteilten Tresor, 10 zusätzliche Mitglieder sowie Generator, Import und Export. Auf Enterprise haben geteilte Tresore und zusätzliche Mitglieder kein Limit. Monitoring, vertrauenswürdige Geräte und Kontakte, benutzerdefinierte Rollen und Profile sowie erweiterte Kapseleinstellungen kommen hinzu. Der Vergleich steht unter [Tarife](./plans.md).

## Wichtige Eigenschaften

| Eigenschaft | Was sie bedeutet |
| --- | --- |
| [Q-Day ready](./security/qday.md) | Neue Einträge nutzen Hybridverschlüsselung: ein klassisches und ein postquantenes Verfahren. |
| [Schutz](./security/keys.md) | Der Tresorschlüssel wird aus drei Anteilen zusammengesetzt. Der Server speichert den ganzen Schlüssel nicht und sieht den Klartext der Einträge nicht. |
| [Zero-knowledge](./security/zero-knowledge.md) | Ver- und Entschlüsselung laufen auf Ihrem Gerät. |
| [Open Source inklusive Verschlüsselung](./security/open-source.md) | Die Verschlüsselung ist im öffentlichen Okkey-Repository veröffentlicht. |

## Tarif-Badges

Jede Seite zeigt, welche Tarife das Beschriebene enthalten. Der Vergleich steht unter [Tarife](./plans.md).

## Nächste Schritte

- [Tarife](./plans.md)
- [Self-hosted-Installation](./install/index.md)
- [Administration](./admin/index.md)
- [Funktionen](./security/index.md)
- [Erste Einrichtung](./getting-started/first-setup.md)
- [Konto](./account/index.md)

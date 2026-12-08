---
title: Zero-knowledge
sidebar_position: 4
plans: [free, enterprise]
---

# Zero-knowledge

Der Server sieht keine entschlüsselten Einträge, das Master-Passwort oder den ganzen Tresorschlüssel. Ver- und Entschlüsselung laufen auf Ihrem Gerät. Auch ein Serveradministrator kann die Tresorinhalte nicht lesen.

Wie Tresordaten sich bewegen:

1. Das Gerät verschlüsselt den Eintrag.
2. Der Server speichert den Ciphertext.
3. Das Gerät entschlüsselt den Eintrag, wenn Sie den Tresor öffnen.

## Was auf dem Server gespeichert wird

- Konten, Geräte und Tresordetails.
- Sitzungen und die Mail-Warteschlange.
- Verschlüsselte Dateien.

Seit 1.0.0-beta.3 wird der Geräteanteil auf dem Server nur in versiegelter Form gespeichert. Ein Leak der Serverdatenbank oder eines Server-Backups erlaubt niemandem, das Master-Passwort offline zu brute-forcen. Siehe [Leak der Serverdatenbank](./server-db-leak.md).

Der Server erstellt den Anmeldecode und sendet ihn per E-Mail, wenn Mail aktiv ist. Wenn Mail auf diesem Server nicht konfiguriert ist, steht der Bestätigungscode in den Worker-Logs. Führen Sie `docker compose logs worker` aus. Oder melden Sie sich mit Ihrem Master-Passwort an. Siehe [E-Mail](../install/email.md). Der Anmeldecode ist vom Tresorinhalt getrennt.

Bei Kapseln werden Land und Stadt einer Anfrage auf dem Server selbst aufgelöst, wenn diese Funktion an ist. Die Adresse des Anfragenden wird nicht an Dritte gesendet. Auf einer normalen Installation ist diese Funktion aus.

Eine Prüfung auf geleakte Passwörter sendet nur den Anfang eines Hashes. Das vollständige Passwort ist nicht Teil der Anfrage.

Der Tarif Enterprise ändert die Verschlüsselung nicht.

## Nächste Schritte

- [Schutz](./keys.md)
- [Leak der Serverdatenbank](./server-db-leak.md)
- [Open Source](./open-source.md)
- [Monitoring](../monitoring.md)
- [Kapseln](../capsules.md)

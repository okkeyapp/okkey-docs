---
title: Leak der Serverdatenbank
sidebar_position: 6
plans: [free, enterprise]
---

# Wenn die Serverdatenbank oder ein Backup leakt

:::note
seit 1.0.0-beta.3
:::

Der Tresorschlüssel wird auf Ihrem Gerät aus drei Anteilen zusammengesetzt. Er wird nie ganz gespeichert.

- Der Serveranteil wird auf dem Server gespeichert. Dieser Anteil allein kann den Tresor nicht öffnen.
- Der Geräteanteil wird auf dem Server nur in versiegelter Form gespeichert. Er lässt sich mit einem Schlüssel öffnen, der auf dem Gerät bleibt.
- Der Passwortanteil wird vom Master-Passwort auf dem Gerät abgeleitet. Das Passwort selbst und dieser Anteil verlassen das Gerät nicht.

Ein Leak der Serverdatenbank oder eines Server-Backups erlaubt also niemandem, das Master-Passwort offline zu brute-forcen. Der Dump enthält Eintrags-Ciphertext und den Serveranteil, aber ohne den Geräteanteil lässt sich der Tresorschlüssel nicht neu aufbauen, und ein erratenes Passwort lässt sich am Dump nicht prüfen.

Das bedeutet nicht, dass der Tresor in jeder Situation geschützt ist.

- Wenn ein Angreifer den Server vollständig kontrolliert und den Web-Client austauscht, kann er das Master-Passwort oder den Schlüssel erhalten, wenn Sie den Tresor im Browser entsperren.
- Dieses Design schützt nicht vor Malware auf Ihrem Gerät.

Dies ist eine Beta. Ein unabhängiges Sicherheitsaudit wurde nicht durchgeführt.

## Nächste Schritte

- [Schutz](./keys.md)
- [Zero-knowledge](./zero-knowledge.md)
- [Q-Day ready](./qday.md)
- [Open Source](./open-source.md)

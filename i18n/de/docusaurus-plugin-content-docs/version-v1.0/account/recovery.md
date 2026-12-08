---
title: Wiederherstellung
sidebar_position: 4
plans: [free, enterprise]
---

# Wiederherstellung {#recovery}

Der Menüeintrag heißt "Wiederherstellung", die Überschrift "Zugriffswiederherstellung". Die Adresse ist `?popup=settings|recovery`. Richten Sie eine Methode im Voraus ein. Wenn das Master-Passwort vergessen ist, kann der Server es nicht erraten.

Der Wiederherstellungsschlüssel ist auf Free und auf Enterprise verfügbar. "Vertrauenswürdige Geräte" und "Vertrauenswürdige Kontakte" sind auf Enterprise. Auf Free schalten die Schalter nicht ein, und der Text darunter lautet "Diese Wiederherstellungsmethode erfordert eine Berechtigung eines kostenpflichtigen Tarifs." Der Hinweis sagt "Zusätzliche Wiederherstellungsmethoden (Vertrauenswürdige Geräte und Vertrauenswürdige Kontakte) sind in kostenpflichtigen Tarifen verfügbar." Der Link "Tarif ändern" öffnet [Tarif ändern](../workspace/plan.md).

## Wiederherstellungsschlüssel

Der Hinweis lautet "Dieser Schlüssel hilft, den Zugriff auf Ihr Konto wiederherzustellen, wenn Sie Ihr Master-Passwort vergessen". Schalten Sie den Schalter "Wiederherstellungsschlüssel" ein. Der Tresor muss entsperrt sein, sonst: "Entsperren Sie Ihren Tresor, um den Wiederherstellungsschlüssel zu verwalten."

Der Schlüssel wird nur gezeigt, wenn Sie ihn gerade erstellt oder neu generiert haben. "Kopieren" und "PDF herunterladen". Der PDF-Titel lautet "Okkey-Wiederherstellungsschlüssel". Der Text sagt, den Schlüssel offline aufzubewahren: Jeder mit dem Schlüssel kann den Zugriff wiederherstellen. Nach dem Kopieren oder Herunterladen zeigt "Schlüssel kopiert oder heruntergeladen:" eine Markierung. Bis dahin steht dort "nein".

Der Schlüssel lässt sich nach dem Erstellen nicht ausschalten. "Neu generieren" stellt einen neuen aus und warnt "Nach dem Neugenerieren des Schlüssels funktioniert der alte Schlüssel nicht mehr." Der Toast lautet "Wiederherstellungsschlüssel neu generiert". Um einen bereits gespeicherten Schlüssel zu kopieren, generieren Sie ihn neu: "Generieren Sie den Schlüssel neu, um ihn erneut zu kopieren oder herunterzuladen. Der vorherige Schlüssel funktioniert dann nicht mehr."

Derselbe Schlüssel wird bei der Registrierung angeboten: "Wiederherstellungsschlüssel speichern". Wenn der Schlüssel nicht gespeichert wurde, öffnet sich der Bildschirm mit "Wiederherstellungsschlüssel erstellen", bevor Sie den Tresor nutzen können. Siehe [Entsperren](./unlock.md#recovery-key-required).

### Anmeldung mit dem Schlüssel

Auf "Tresor ist gesperrt" öffnet "Master-Passwort vergessen?" "Master-Passwort vergessen?". Die Methode "Wiederherstellungsschlüssel" hat ein Feld mit dem Hinweis `XXXX-XXXX-XXXX-…`, "Neues Master-Passwort", "Neues Master-Passwort wiederholen" und die Schaltfläche "Zugriff wiederherstellen". Das neue Passwort hat mindestens 12 Zeichen.

Nach der Passwortänderung sagt "Neuen Wiederherstellungsschlüssel speichern", dass der vorherige Schlüssel nicht mehr gültig ist. "Kopieren" oder "PDF herunterladen", dann "Weiter". Die Warnung sagt, dass der Schlüssel nur einmal gezeigt wird und Sie ihn nach "Weiter" nicht erneut herunterladen können.

Wenn die Wiederherstellung in einem Browser läuft, der den Tresor noch nicht hatte, wird dieser Browser zum vertrauenswürdigen Gerät, und die vorherigen vertrauenswürdigen Geräte werden widerrufen. Sie müssen erneut bestätigt werden.

Ein falscher Schlüssel: "Wiederherstellung mit diesem Wiederherstellungsschlüssel fehlgeschlagen. Prüfen Sie den Schlüssel und versuchen Sie es erneut." Zu viele Versuche: "Zu viele Versuche. Versuchen Sie es später erneut."

Eine Wiederherstellungsanfrage über ein vertrauenswürdiges Gerät oder vertrauenswürdige Kontakte ist 1 Stunde gültig.

## Vertrauenswürdige Geräte {#trusted-devices}

Nur Enterprise. Der Hinweis lautet "Hilft, Ihr Konto über Ihre anderen vertrauenswürdigen Geräte wiederherzustellen, wenn Sie dort angemeldet sind". Zum Einschalten brauchen Sie mindestens zwei vertrauenswürdige Geräte, und eines davon ist das aktuelle. Sonst: "Fügen Sie ein weiteres vertrauenswürdiges Gerät hinzu, bevor Sie diese Wiederherstellungsmethode aktivieren" und "Fügen Sie zuerst mindestens 2 vertrauenswürdige Geräte hinzu, einschließlich dieses Geräts."

Auf "Master-Passwort vergessen?" heißt die Methode "Vertrauenswürdige Geräte", mit dem Hinweis "Nutzen Sie ein anderes Gerät, das diesem Konto bereits vertraut".

1. Klicken Sie auf "Wiederherstellung über vertrauenswürdiges Gerät anfordern". Der Text sagt, eine Anfrage zu starten und sie dann auf einem anderen vertrauenswürdigen Gerät mit entsperrtem Tresor zu genehmigen.
2. Auf diesem Gerät lautet das Fenster "Konto-Wiederherstellungsanfrage". Bestätigen Sie nur, wenn Sie das Gerät erkennen. Die Schaltflächen sind "Bestätigen" und "Ablehnen". "Weitere Aktionen" enthält "Gerät sperren".
3. Nach "Genehmigt. Legen Sie ein neues Master-Passwort fest, um abzuschließen." legen Sie das Passwort fest und klicken auf "Zugriff wiederherstellen".

Eine abgelehnte Anfrage: "Wiederherstellungsanfrage abgelehnt". Eine abgelaufene: "Wiederherstellungsanfrage abgelaufen", mit "Erneut starten". Wenn das Gerät dauerhaft gesperrt wurde: "Dieses Gerät ist gesperrt", und die Anmeldung aus diesem Browser ist nicht mehr möglich.

## Vertrauenswürdige Kontakte {#trusted-contacts}

Nur Enterprise. Der Hinweis lautet "Fügen Sie mindestens 3 vertrauenswürdige Kontakte hinzu, die bei der Wiederherstellung helfen können". Ein Kontakt muss bereits Okkey-Benutzer sein. Sonst: "Der Kontakt muss ein bestehender Okkey-Benutzer sein." Sie können Ihr eigenes Konto nicht einladen: "Sie können Ihr eigenes Konto nicht einladen."

"Hinzufügen", das Feld "E-Mail des Kontakts eingeben", "Einladung senden (N)". Solange weniger als drei bestätigt sind: "Noch N bestätigte Kontakte benötigt" und "Fügen Sie zuerst mindestens 3 bestätigte Kontakte hinzu." Wenn es genug sind, lautet der Status "Bereit". Das Entfernen fragt "Vertrauenswürdigen Kontakt entfernen?".

Die eingeladene Person sieht "Einladung als vertrauenswürdiger Kontakt" und die Schaltflächen "Annehmen" oder "Ablehnen". Die Liste "Ich bin ein vertrauenswürdiger Kontakt" zeigt Konten, denen Sie helfen können. Von dort können Sie gehen: "Vertrauenswürdige Kontakte verlassen?".

Auf "Master-Passwort vergessen?" heißt die Methode "Vertrauenswürdige Kontakte", mit dem Hinweis "Bitten Sie Ihre bestätigten vertrauenswürdigen Kontakte um Hilfe".

1. Klicken Sie auf "Hilfe von vertrauenswürdigen Kontakten anfordern".
2. Ein Kontakt mit entsperrtem Tresor bestätigt die Hilfe in "Einem Kontakt bei der Zugriffswiederherstellung helfen". Die Schaltfläche ist "Hilfe bei der Wiederherstellung bestätigen". Der Text bittet Sie, nur eine Person zu bestätigen, die Sie erkennen. Fortschritt: "Hilfe bestätigt: N / M".
3. Wenn genug Hilfe da ist, legen Sie ein neues Master-Passwort fest und klicken auf "Zugriff wiederherstellen".
4. Die Anfrage kann mit "Anfrage widerrufen" widerrufen werden.

## So prüfen Sie es

1. Schalten Sie auf Free unter Wiederherstellung "Wiederherstellungsschlüssel" ein, laden Sie das PDF herunter und laden Sie neu. Der Schalter bleibt an, "Kopieren" ist weg, und "Neu generieren" ist da.
2. Öffnen Sie auf "Tresor ist gesperrt" "Master-Passwort vergessen?", geben Sie den Schlüssel und ein neues Passwort mit mindestens 12 Zeichen ein. "Neuen Wiederherstellungsschlüssel speichern" erscheint.
3. Auf Free schaltet "Vertrauenswürdige Geräte" nicht ein, und der Text erwähnt einen kostenpflichtigen Tarif.
4. Auf Enterprise schaltet der Schalter "Vertrauenswürdige Geräte" mit zwei vertrauenswürdigen Geräten ein. Mit drei bestätigten Kontakten lautet der Kontaktstatus "Bereit".

## Nächste Schritte

- [Geräte](./devices.md)
- [Entsperren](./unlock.md)
- [Tarife](../plans.md)
- [Tarif ändern](../workspace/plan.md)

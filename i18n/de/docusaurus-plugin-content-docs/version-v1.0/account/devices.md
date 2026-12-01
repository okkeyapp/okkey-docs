---
title: Geräte
sidebar_position: 5
plans: [free, enterprise]
---

import HashRedirect from '@site/src/components/HashRedirect';

# Geräte

"Meine Geräte" ist die Liste der vertrauenswürdigen Geräte am Konto. Sie wird synchronisiert. "Geräteeinstellungen" gelten nur in diesem Browser. Die Listenadresse ist `?popup=settings|devices`.

<HashRedirect map={{"security": "account/unlock#security", "unlock": "account/unlock#unlock"}} />

## Meine Geräte {#my-devices}

Der Abschnittstext sagt, dass dies Geräte sind, die den Tresor öffnen können. Auf Enterprise können sie auch den Zugriff wiederherstellen, wenn das Master-Passwort verloren ist. Siehe [Wiederherstellung](./recovery.md#trusted-devices).

Ein "Neues Gerät" muss bestätigt werden. Bis dahin öffnet es den Tresor nicht. Erneutes Anmelden vom selben Gerät, während die Freigabe noch aussteht, ersetzt die vorherige Anfrage und fügt keine doppelte Zeile hinzu.

Auf einem vertrauenswürdigen Gerät mit entsperrtem Tresor öffnet sich von selbst ein Fenster "Neues Gerät". Der Text lautet: "Jemand hat sich von einem unbekannten Gerät in Ihr Konto angemeldet. Wenn Sie das nicht waren, tippen Sie auf „Nicht jetzt“." Die Karte zeigt den Gerätenamen, das System, das Datum, "IP", "Land" und "Stadt". Ein leeres Land oder eine leere Stadt sagt "Unbekannter Standort". Die Schaltfläche ist "Gerät vertrauen". Der Toast lautet "Gerät als vertrauenswürdig markiert". "Nicht jetzt" lehnt die Anfrage ab. Der Toast auf dem vertrauenswürdigen Gerät lautet "Dieses Gerät wurde abgelehnt". Auf dem neuen Gerät lautet die Überschrift "Dieses Gerät wurde abgelehnt", und "Genehmigung erneut anfordern" ist verfügbar.

Neben "Nicht jetzt" steht das Menü "Sperroptionen": "Für 1 Stunde sperren", "Für 1 Tag sperren", "Dauerhaft sperren". Der Toast lautet "Gerät gesperrt". Die Liste "Gesperrte Geräte" zeigt die Frist oder "Dauerhaft gesperrt". Von dort: "Entsperren" und "Vertrauen". Dieselbe Anfrage steht unter "Meine Geräte", wenn das Fenster geschlossen wurde oder der Tresor auf dem vertrauenswürdigen Gerät noch gesperrt ist.

Ein Gerät kann über "Geräteaktionen" umbenannt werden: "Umbenennen", das Fenster "Gerät umbenennen", "Speichern". "Widerrufen" entfernt das Vertrauen. Das aktuelle Gerät, markiert mit "Aktuelles Gerät", kann nicht widerrufen werden: "Sie können das Gerät, das Sie gerade verwenden, nicht widerrufen."

### Warten auf Freigabe

Auf dem neuen Gerät lautet die Überschrift "Dieses Gerät bestätigen". Der Text lautet: "Um Ihren Tresor zu entsperren, genehmigen Sie diese Anmeldung von einem Ihrer unten aufgeführten vertrauenswürdigen Geräte." Darüber wird das Kontoprofil gezeigt. Dann "Warten auf Genehmigung…" und die Überschrift "Genehmigen von". Darunter steht die Liste der Geräte, denen Sie bereits vertrauen: Name und System. Wenn die Liste leer ist: "Noch keine vertrauenswürdigen Geräte verfügbar. Öffnen Sie Okkey auf einem Gerät, dem Sie bereits vertrauen."

Die Schaltfläche ist "Mit Passkey genehmigen". Während der Schlüssel angefordert wird: "Warten auf den Passkey…". Wenn dieser Passkey das Gerät in diesem Browser nicht bestätigen kann, fordert der Bildschirm Sie auf, von einem vertrauenswürdigen Gerät zu bestätigen oder den Zugriff mit dem Wiederherstellungsschlüssel wiederherzustellen. Wenn kein Passkey für ein neues Gerät eingerichtet ist: "Kein Passkey ist eingerichtet, um ein neues Gerät zu genehmigen. Entsperren Sie Okkey auf einem Gerät, dem Sie bereits vertrauen, und erlauben Sie einem Passkey, Geräte zu genehmigen." Abgebrochen: "Passkey-Bestätigung wurde abgebrochen." Zu viele Versuche: "Zu viele Versuche. Warten Sie einige Minuten und versuchen Sie es erneut." Eine bereits verwendete Bestätigung: "Diese Passkey-Bestätigung wurde bereits verwendet. Versuchen Sie es erneut." Jeder andere Fehler: "Passkey-Genehmigung fehlgeschlagen. Versuchen Sie es erneut oder nutzen Sie ein vertrauenswürdiges Gerät oder Ihren Wiederherstellungsschlüssel."

Daneben steht der Link "Mit Wiederherstellungsschlüssel wiederherstellen".

Wenn diese Anmeldung erneut genehmigt werden muss, ändert sich der Text zu: "Diese Anmeldung muss erneut genehmigt werden. Bitten Sie jemanden auf einem vertrauenswürdigen Gerät, sie zu genehmigen." Wenn der Browser den Schlüssel zum Signieren des Geräts nicht mehr hat, lautet der Text: "Dieser Browser verfügt nicht mehr über seinen Geräte-Signaturschlüssel. Stellen Sie den Zugriff mit Ihrem Wiederherstellungsschlüssel wieder her - ein weiteres vertrauenswürdiges Gerät muss die Schlüsseländerung genehmigen."

Wenn die Anmeldung abgelehnt wurde, lautet die Überschrift "Dieses Gerät wurde abgelehnt". Der Text lautet: "Ein vertrauenswürdiges Gerät hat diese Anmeldung abgelehnt. Sie können die Genehmigung erneut anfordern." Die Schaltfläche ist "Genehmigung erneut anfordern". Wenn das Gerät gesperrt wurde, lautet die Überschrift "Dieses Gerät ist gesperrt". Der Text lautet: "Ein vertrauenswürdiges Gerät hat diese Anmeldung gesperrt. Sie können die Genehmigung erst wieder anfordern, wenn die Sperre endet." Die Frist lautet "Gesperrt bis: {'{date}'}". Eine dauerhafte Sperre sagt "Dieses Gerät ist dauerhaft gesperrt."

Nach "Gerät vertrauen" geht das neue Gerät zu "Tresor ist gesperrt".

## Personalisierung {#personalization}

Design und Farbe dieses Browsers. Die Adresse ist `?popup=settings|devicePersonalization`. Der Gruppenhinweis sagt, dass die Einstellungen nur für den aktuellen Browser gelten.

| Einstellung | Werte |
| --- | --- |
| "Design" | "Hell", "Dunkel", "System". |
| "Akzentfarbe" | Die Akzentpalette. |
| "Akzentton" | "Neutrale Flächen mit der gewählten Akzentfarbe einfärben." |

Die Kachelfarbe des Arbeitsbereichs wird separat in den [allgemeinen Einstellungen des Arbeitsbereichs](../workspace/index.md#general) gesetzt.

## So prüfen Sie es

1. Melden Sie sich in einem neuen Browser an. "Dieses Gerät bestätigen" öffnet sich mit der Liste "Genehmigen von". Auf einem vertrauenswürdigen Gerät mit entsperrtem Tresor öffnet sich "Neues Gerät" von selbst.
2. "Gerät vertrauen" schickt den neuen Browser zu "Tresor ist gesperrt". "Nicht jetzt" lehnt die Anfrage ab: Das vertrauenswürdige Gerät zeigt den Toast "Dieses Gerät wurde abgelehnt", und das neue Gerät zeigt dieselbe Überschrift und "Genehmigung erneut anfordern".
3. "Umbenennen" ändert den Namen. "Widerrufen" entfernt ein Gerät aus der Liste, außer dem aktuellen.
4. "Personalisierung": "Dunkel" ändert das Design nur in diesem Browser.

## Nächste Schritte

- [Entsperren](./unlock.md)
- [Wiederherstellung](./recovery.md)
- [Profil](./profile.md)

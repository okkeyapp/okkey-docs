---
title: Tarif ändern
sidebar_position: 6
plans: [free, enterprise]
---

# Tarif ändern

Der Abschnitt "Tarif ändern" in den Einstellungen hängt davon ab, ob ein Okkey-Mitarbeiter Enterprise verbunden hat und ob eine gültige Lizenzdatei vorliegt.

Auf einer Installation, die nur Free ist, lautet der Blocktitel "Aktueller Tarif: Free". Darunter: "Sie haben Zugriff auf alle grundlegenden Okkey-Funktionen." Daneben steht die Karte "Enterprise". Der Text lautet "Alle verfügbaren Funktionen für Teams und Unternehmen". Die Kartenzeilen sind "Unbegrenzte Mitglieder", "Unbegrenzte geteilte Tresore", "Unbegrenzter Speicher", "Benutzerdefinierte Rollen", "Benutzerdefinierte Profile" und "Und mehr…". Was sich tatsächlich von Free unterscheidet, steht unter [Tarife](../plans.md).

Nachdem ein Okkey-Mitarbeiter Enterprise verbunden hat, aber vor einer gültigen Lizenzdatei (oder wenn die Datei nicht akzeptiert wird), sieht der Eigentümer einen einzelnen Titel "Enterprise-Lizenz" und den Status "Noch keine signierte Lizenz. Enterprise-Module bleiben ausgeschaltet, bis ein geprüfter Lizenz-Token installiert ist." oder "Die signierte Lizenz ist ungültig - Enterprise-Module bleiben ausgeschaltet, bis ein gültiger Token installiert ist." Dann den Instanz-Fingerprint, den Hinweis "Kopieren Sie den Fingerabdruck und fügen Sie ihn im Lizenzportal ein, um einen Token auszustellen. Laden Sie anschließend die Lizenzdatei unten hoch.", und die Schaltflächen "Fingerabdruck kopieren" und "Lizenzdatei hochladen". Enterprise-Funktionen bleiben aus, und Free-Limits gelten. Auf diesem Bildschirm gibt es keine Karte "Anfrage senden".

Nach dem Einschalten bleibt Enterprise dauerhaft erhalten. Enterprise-Updates kommen bis zum Enddatum der Lizenz, danach nicht mehr. Alle Enterprise-Funktionen bleiben erhalten. Die einzige Einschränkung ist die in der Lizenz angegebene Anzahl an Mitgliedern. Mehr dazu unter [Tarife](../plans.md#when-the-enterprise-license-ends) und [Enterprise](../install/enterprise.md#when-the-license-ends).

Nach dem Upload einer gültigen Datei lautet der Titel "Aktueller Tarif: Enterprise". Darunter: "Sie haben Zugriff auf alle Okkey-Funktionen für Teams und Unternehmen". Der Status ist "Die signierte Lizenz ist aktiv. Enterprise-Funktionen dieser Version arbeiten unbegrenzt weiter." Enterprise-Funktionen sind an.

Der Abschnitt ist sichtbar, wenn die Rolle die Zeile "Abrechnung" erlaubt. Eingebaute "Eigentümer" und "Admin" haben sie. "Benutzer" kann Arbeitsbereichseinstellungen nicht öffnen. Die Anfrage-Schaltfläche funktioniert, wenn die Rolle Änderungen in dieser Zeile erlaubt.

## Anfrage an das Okkey-Team

1. Klicken Sie auf "Anfrage senden". Das Fenster "Lizenzanfrage" öffnet sich. Der Text lautet "Das Okkey-Team wird sich wegen einer selbst gehosteten Lizenz melden."
2. Füllen Sie "Antwort-E-Mail" und "Anzahl der Arbeitsbereichsmitglieder" aus. Die Zahl ist eine ganze Zahl, mindestens 1. "Senden" bleibt deaktiviert, bis die E-Mail "@" enthält und die Zahl gesetzt ist. "Abbrechen" schließt das Fenster.
3. Klicken Sie auf "Senden". Solange die Anfrage noch zu senden ist, lautet der Kartenstatus "Kontaktanfrage senden". Nach dem Senden: "Kontaktanfrage gesendet" und das Datum. Die Schaltfläche wird zu "Erneut senden".

Wenn Mail inaktiv ist, sendet "Senden" keine Nachricht vom Server. Das Mailprogramm öffnet sich mit einer vorbereiteten Nachricht an `OKKEY_SALES_EMAIL`. Die Karte zeigt die Anfrage trotzdem als gesendet. Wie Sie Mail einschalten, steht unter [E-Mail](../install/email.md).

Okkey akzeptiert höchstens 3 Anfragen für einen Arbeitsbereich in rollierenden 24 Stunden. Wenn das Limit erreicht ist, schließt sich das Fenster sofort und die Karte zeigt "Limit von 3 Lizenzanfragen in 24 Stunden erreicht. Sie können erneut senden um {'{when}'} (ca. {'{hours}'} Std.)." Die Schaltfläche bleibt bis dahin deaktiviert.

Eine ungültige E-Mail im Fenster zeigt "Geben Sie eine gültige E-Mail ein." Wenn das Senden fehlschlägt: "Anfrage konnte nicht gesendet werden. Versuchen Sie es später erneut."

## Lizenzdatei

Nachdem ein Okkey-Mitarbeiter Enterprise verbunden hat, sieht nur der Eigentümer des Arbeitsbereichs das Panel "Enterprise-Lizenz": den Instanz-Fingerprint, den Hinweis "Kopieren Sie den Fingerabdruck und fügen Sie ihn im Lizenzportal ein, um einen Token auszustellen. Laden Sie anschließend die Lizenzdatei unten hoch.", die Schaltfläche "Fingerabdruck kopieren" und "Lizenzdatei hochladen". Admins und normale Mitglieder erhalten diesen Block nicht. Das Panel ist verfügbar, bevor eine Datei hochgeladen wird und wenn die Datei ungültig oder abgelaufen ist. Ohne Datei, oder wenn die Datei nicht akzeptiert wird, bleiben Enterprise-Funktionen aus und Free-Limits gelten. Nach dem Ende des Abonnements arbeiten die Enterprise-Funktionen ohne zeitliche Begrenzung weiter. Um Enterprise einzuschalten, benötigen Sie eine gültige, noch nicht abgelaufene Lizenz. Sie können eine Lizenz erneut hochladen, genauso wie beim ersten Mal.

Panel-Statustexte: keine Datei - "Noch keine signierte Lizenz. Enterprise-Module bleiben ausgeschaltet, bis ein geprüfter Lizenz-Token installiert ist."; ungültige Datei - "Die signierte Lizenz ist ungültig - Enterprise-Module bleiben ausgeschaltet, bis ein gültiger Token installiert ist."; aktives Abonnement - "Die signierte Lizenz ist aktiv. Enterprise-Funktionen dieser Version arbeiten unbegrenzt weiter."; Abonnement beendet - "Der Update-Zeitraum ist abgelaufen - diese Enterprise-Version arbeitet weiterhin unbegrenzt. Ihre Daten bleiben erhalten." Dasselbe Panel zeigt das Update-Enddatum: "Enterprise-Updates verfügbar bis {'{date}'}"

Die Datei wird auf Ihrem Server geprüft; der Alltag braucht keinen Internetzugang zum Lizenzportal. Erfolg: "Lizenz akzeptiert." Fehler: "Lizenz abgelehnt ({'{reason}'})." Vor dem Ende des Abonnements lautet der Text: "Enterprise-Updates noch {'{days}'} Tag(e) verfügbar. Verlängern Sie mit einer neuen Offline-Lizenzdatei."

Die Erneuerung ist eine neue Datei, erneut vom Eigentümer hochgeladen. Wie Sie die Datei erhalten und welche öffentliche Adresse Sie brauchen, steht unter [Enterprise](../install/enterprise.md).

## So prüfen Sie

1. Melden Sie sich als Eigentümer auf einer Installation an, die nur Free ist. Einstellungen, Tarif ändern zeigt "Aktueller Tarif: Free" und die Karte "Enterprise" mit "Anfrage senden".
2. Melden Sie sich als Mitglied mit der Rolle "Benutzer" an. Es gibt keinen Eintrag "Einstellungen".
3. Senden Sie eine Anfrage mit einer funktionierenden E-Mail und einer Mitgliederzahl. Die Karte zeigt die Sendezeit und "Erneut senden".
4. Nachdem ein Okkey-Mitarbeiter Enterprise verbunden hat, aber vor einer gültigen Datei, melden Sie sich als Eigentümer an: Tarif ändern zeigt "Enterprise-Lizenz", den Status ohne Datei oder mit ungültiger Datei, den Fingerprint, den Lizenzportal-Hinweis, "Fingerabdruck kopieren" und "Lizenzdatei hochladen". Enterprise-Funktionen sind noch aus, und Free-Limits gelten. Ein Admin, der nicht Eigentümer ist, sieht den Fingerprint- und Upload-Block nicht.
5. Wenn das Abonnement geendet hat: Die Enterprise-Funktionen und die bezahlte Anzahl an Mitgliedern bleiben ohne zeitliche Begrenzung erhalten; Daten und Mitglieder bleiben unverändert.
6. Nach der Installation einer Lizenz: "Die signierte Lizenz ist aktiv. Enterprise-Funktionen dieser Version arbeiten unbegrenzt weiter." und "Aktueller Tarif: Enterprise"; Enterprise-Funktionen sind an.

## Nächste Schritte

- [Tarife](../plans.md)
- [Mitglieder](./members.md)
- [Rollen](./roles.md)

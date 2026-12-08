---
title: Zwei-Faktor-Authentifizierung
sidebar_position: 3
plans: [free, enterprise]
---

# Zwei-Faktor-Authentifizierung {#two-factor-authentication}

Der zweite Faktor bedeutet, dass ein Code aus der E-Mail oder das Master-Passwort allein nicht ausreicht, um sich anzumelden. Der Menüeintrag heißt "2FA-Authentifizierung", die Seitenüberschrift "Zwei-Faktor-Authentifizierung". Die Adresse ist `?popup=settings|twoFactor`. Verfügbar auf Free und auf Enterprise.

## Einschalten

1. Schalten Sie "Authenticator-App" ein. Der Hinweis sagt, dass eine Drittanbieter-App, zum Beispiel Google Authenticator, Einmalcodes erzeugt.
2. Das Fenster "Authenticator einrichten" sagt "Scannen Sie den QR-Code in Ihrer Authenticator-App oder geben Sie den Geheimcode manuell ein". Das Feld heißt "Geheimcode". Die Schaltflächen sind "Geheimcode kopieren" und "Weiter".
3. Das Fenster "2FA bestätigen" sagt "Geben Sie den 6-stelligen Code aus Ihrer Authenticator-App ein". Das Feld heißt "Bestätigungscode". Die Schaltfläche ist "Bestätigen".

Ein falscher Code: "Ungültiger Bestätigungscode". Wenn die Einrichtungssitzung abgelaufen ist: "Einrichtungssitzung abgelaufen. Beginnen Sie erneut".

Nach der Bestätigung erscheinen "Backup-Codes". Das sind Einmalcodes, wenn die App nicht zur Hand ist. Standardmäßig gibt es 10. Der Bildschirm zeigt "Verbleibende Codes: N", "Kopieren" und "PDF herunterladen". Der PDF-Titel lautet "Backup-Wiederherstellungscodes". Der Text sagt, dass jeder Code nur einmal funktioniert.

## Neu generieren und ausschalten

"Neu generieren" öffnet "Backup-Codes neu generieren". Es fragt nach einem Code aus der App. Die Warnung lautet "Nach dem Neugenerieren funktionieren die alten Codes nicht mehr". Der Toast lautet "Backup-Codes generiert".

"2FA deaktivieren" fragt nach einem Code aus der App. Die Schaltfläche ist "Deaktivieren".

## So prüfen Sie es

1. Schalten Sie "Authenticator-App" ein, geben Sie einen Code aus der App ein und gelangen Sie zu "Backup-Codes". "PDF herunterladen" speichert eine Datei.
2. Melden Sie sich ab und wieder an. Wenn die E-Mail aktiv ist, öffnet sich "Zwei-Faktor-Authentifizierung" nach dem E-Mail-Code: das Feld "2FA-Code" und die Schaltfläche "Bestätigen". Solange die E-Mail inaktiv ist, öffnet sich derselbe Bildschirm nach dem Master-Passwort. "Stattdessen Backup-Code verwenden" wechselt zu "Backup-Code". Derselbe Backup-Code funktioniert kein zweites Mal.
3. "Deaktivieren" mit einem Code aus der App schaltet den zweiten Faktor aus. Die nächste Anmeldung endet bei aktiver E-Mail mit dem E-Mail-Code. Bei inaktiver E-Mail endet sie mit dem Master-Passwort (der Bestätigungscode steht in den Worker-Logs), und danach können Sie "Authenticator-App hinzufügen?" sehen.

## Nächste Schritte

- [Profil](./profile.md)
- [Wiederherstellung](./recovery.md)
- [Entsperren](./unlock.md)

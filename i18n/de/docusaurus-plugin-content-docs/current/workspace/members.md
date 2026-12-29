---
title: Mitglieder
sidebar_position: 2
plans: [free, enterprise]
---

# Mitglieder

Einladungen und Mitgliedszugriff auf Tresore. Der Einstellungsabschnitt heißt "Arbeitsbereichsmitglieder".

Auf self-hosted Free können Sie 10 zusätzliche Mitglieder einladen, ohne den Eigentümer. Diese 10 umfassen auch offene Einladungen: Status "Unbestätigt", und der Link ist nicht abgelaufen. Eine widerrufene oder abgelaufene Einladung belegt keinen Platz. Auf Enterprise können Sie zusätzliche Mitglieder laut Lizenz einladen.

Auf self-hosted hat ein Eigentümer auch auf Enterprise einen Arbeitsbereich. Der Eigentümer erstellt diesen Arbeitsbereich bei der ersten Servereinrichtung. Eine eingeladene Person tritt sofort dem Arbeitsbereich des Eigentümers bei; sie erhält keinen eigenen persönlichen Arbeitsbereich. Ein zweiter Arbeitsbereich kann nicht erstellt werden. Jemand aus dem Arbeitsbereich zu entfernen bedeutet, dass er den Zugriff auf den Server verliert. Registrierung ohne Einladung ist auf self-hosted nicht verfügbar.

Für Enterprise kontaktieren Sie das Okkey-Team. Siehe [Tarife](../plans.md).

## So laden Sie ein {#how-to-invite}

Klicken Sie auf "Einladen". Das Fenster "Mitglieder einladen" öffnet sich. Oben sind die Tabs "E-Mail" und "Einladungslink". In einem Formular ist jede Einladung entweder per E-Mail oder per Link. Profil und Tresore werden in diesem Fenster nicht gewählt. Der Tresorzugriff wird später auf der "Mitgliedskarte" oder in den Tresoreinstellungen gesetzt.

### Per E-Mail

Der Untertitel lautet: "Neue Mitglieder erhalten eine E-Mail mit einem Link zum Beitritt zum Arbeitsbereich".

1. In der Zeile geben Sie eine E-Mail ein ("Mitglieder-E-Mail eingeben…") und eine Rolle. Die Standardrolle ist "Benutzer". "Eigentümer" steht nicht in der Liste. Eine weitere Adresse wird mit "Weitere hinzufügen" hinzugefügt. Eine Extra-Zeile wird mit "Zeile entfernen" entfernt.
2. Klicken Sie auf "Einladungen senden (N)". Während die Mail rausgeht, sehen Sie "Einladungen werden gesendet…". Wenn Mail aktiv ist, lautet der Erfolg "Einladungen gesendet".

Solange Mail inaktiv ist, wird die Einladung mit dem Status "Zustellung ausstehend" gespeichert. Über dem Formular auf dem Tab "E-Mail" sagt ein Hinweis: "E-Mail ist nicht konfiguriert. Einladungen werden gesendet, wenn die E-Mail funktioniert. Sie können weiterhin Einladungslinks erstellen." Der Hinweis verlinkt auf "E-Mail konfigurieren". Der Toast beim Speichern lautet "Einladungen gespeichert; E-Mails werden gesendet, sobald die E-Mail konfiguriert ist". Nach einer erfolgreichen Testnachricht werden ausstehende Einladungen, die nicht abgelaufen sind, von selbst gesendet. Die Einladungsliste hat "Erneut senden" und "Einladungslink kopieren", sodass Sie den Link selbst weitergeben können. Jeder Druck auf "Einladungslink kopieren" erstellt einen neuen Link; der vorherige, einschließlich dem aus der E-Mail, funktioniert nicht mehr. Die Ablaufzeit der Einladung wird nicht verlängert. "Erneut senden" gibt ebenfalls einen neuen Link aus. Der Link gibt Zugriff auf das Annehmen der Einladung. Geben Sie ihn nur an den Empfänger weiter, persönlich. Wie Sie Mail einschalten, steht unter [E-Mail](../install/email.md).

### Per Link

Der Untertitel lautet: "Erstellen Sie Einladungslinks zum Teilen ohne E-Mail. Jeder Link läuft ab und kann einmal verwendet werden."

1. Auf dem Tab "Einladungslink" hat jede Zeile nur eine Rolle. Der Standard ist "Benutzer". "Eigentümer" steht nicht in der Liste. Eine weitere Zeile wird mit "Weitere hinzufügen" hinzugefügt. Eine Extra-Zeile wird mit "Zeile entfernen" entfernt.
2. Klicken Sie auf "Einladungslinks erstellen (N)". Während die Links erstellt werden, sehen Sie "Einladungslinks werden erstellt…".
3. Ein einzelner Link wird sofort in die Zwischenablage kopiert. Mehrere Links erscheinen als nummerierte Liste: Rolle und Link, jeweils mit "Einladungslink kopieren". Der Untertitel der Ergebnisse lautet: "Kopieren Sie jeden Einladungslink und teilen Sie ihn sicher. Links laufen ab und sind einmalig nutzbar." Die Schaltfläche ist "Fertig".

In der Mitgliederliste ist eine Link-Einladung mit "Einladungslink" beschriftet. "Einladungslink kopieren" und "Einladung löschen" bleiben; "Erneut senden" wird nicht gezeigt.

:::warning
Der Link lässt jeden, der ihn hat, mit der gewählten Rolle beitreten. Teilen Sie ihn nur mit der Person, die Sie einladen.
:::

Jeder angemeldete Benutzer mit dem Link kann ihn annehmen - die E-Mail wird nicht abgeglichen. Auf self-hosted hat die Person keinen anderen Arbeitsbereich auf diesem Server: der Link ist, wie sie sich registriert und dem einzigen Arbeitsbereich beitritt. Registrierung ohne Einladung ist auf self-hosted nicht verfügbar. Ein widerrufener, abgelaufener oder verwendeter Link funktioniert nicht mehr. Jeder Druck auf "Einladungslink kopieren" erstellt einen neuen Link; der vorherige funktioniert nicht mehr. Die Ablaufzeit der Einladung wird nicht verlängert.

Einladen per Link braucht keine Mail. Der Link wird aus der öffentlichen App-URL gebaut, die unter "E-Mail" (oder `PUBLIC_APP_URL`) gesetzt ist. Ohne sie kann die Einladung nicht erstellt werden.

Wenn die Person auf diesem Server noch kein Konto hat, braucht die Registrierung weiterhin den Code aus der E-Mail. Solange Server-Mail nicht aktiv ist, kann der Serveradministrator den Code in den Worker-Logs finden.

Der Link gilt 14 Tage und ist einmalig. Sie können höchstens 50 auf einmal erstellen. Eine Link-Einladung belegt einen Platz wie eine E-Mail-Einladung: eine offene Einladung mit Status "Unbestätigt" zählt zum Free-Limit.

Auf der Seite "Arbeitsbereichseinladung" gibt es drei Zustände:

- wenn Sie nicht angemeldet sind - nur die Schaltfläche "Weiter";
- wenn Sie angemeldet sind und der Tresor gesperrt ist - der Text "Entsperren Sie Ihren Tresor, um diesem Arbeitsbereich beizutreten." und die Schaltfläche "Tresor entsperren";
- wenn der Tresor bereits entsperrt ist - die Einladung wird von selbst angenommen.

## Mitgliedskarte {#member-card}

Öffnen Sie die Zeile des Mitglieds. Der Fenstertitel ist "Mitgliedskarte".

Hier sehen Sie "Rolle" und den Block "Tresore und Profile". Tresorsuche: "Suchen…". Wenn es keine geteilten Tresore gibt, lautet der Text "Keine geteilten Tresore".

Rolle und Tresorzugriff des Eigentümers sind gesperrt. Ein Mitglied kann entfernt werden ("Mitglied löschen?"), und eine Einladung kann widerrufen werden ("Einladung löschen?", Schaltfläche "Einladung löschen"). Der Eigentümer kann nicht entfernt werden. Eine Einladung, die nicht angenommen wurde, ist mit "Unbestätigt" markiert.

Um den Tresorzugriff zu speichern, muss der Tresor offen sein. Sonst zeigt das Fenster "Entsperren Sie Ihren Tresor, um Änderungen zu speichern".

## So prüfen Sie

1. Auf Free hat der Abschnitt eine Schaltfläche "Einladen", keinen Hinweis, dass Mitglieder im Tarif fehlen.
2. Senden Sie eine Einladung an eine neue Adresse mit der Rolle "Benutzer". Wenn Mail aktiv ist, zeigt die Liste "Zusätzliche Mitglieder" eine Zeile mit dem Abzeichen "Unbestätigt". Wenn Mail inaktiv ist, lautet der Status "Zustellung ausstehend".
3. Erstellen Sie einen Link auf dem Tab "Einladungslink", öffnen Sie ihn in einem anderen Browser und treten Sie bei. Die neue Person tritt dem Arbeitsbereich des Eigentümers bei; es gibt keinen eigenen persönlichen Arbeitsbereich.
4. Die elfte offene Einladung oder das elfte Mitglied jenseits des Eigentümers wird nicht gespeichert.
5. Auf der Karte des Eigentümers ändert sich die Rolle nicht, und es gibt keine Schaltfläche, den Eigentümer zu entfernen.
6. Entfernen Sie ein Mitglied. Es kann sich nicht mehr am Server anmelden.

## Nächste Schritte

- [Rollen](./roles.md)
- [Profile](./profiles.md)
- [Tresore](./vaults.md)

---
title: Tweefactorauthenticatie
sidebar_position: 3
plans: [free, enterprise]
---

# Tweefactorauthenticatie {#two-factor-authentication}

De tweede factor betekent dat een code uit e-mail, of het hoofdwachtwoord, niet genoeg is om in te loggen. Het menu-item is "2FA-authenticatie", en de paginakop is "Tweefactorauthenticatie". Het adres is `?popup=settings|twoFactor`. Beschikbaar op Free en op Enterprise.

## Inschakelen

1. Schakel "Authenticator-app" in. Het bijschrift zegt dat een app van derden, bijvoorbeeld Google Authenticator, eenmalige codes genereert.
2. Het venster "Authenticator instellen" zegt "Scan de QR-code in uw authenticator-app of voer de geheime code handmatig in". Het veld is "Geheime code". De knoppen zijn "Geheime code kopiëren" en "Volgende".
3. Het venster "2FA bevestigen" zegt "Voer de 6-cijferige code uit uw authenticator-app in". Het veld is "Bevestigingscode". De knop is "Bevestigen".

Een verkeerde code: "Ongeldige bevestigingscode". Als de installatiesessie is verlopen: "Installatiesessie verlopen. Begin opnieuw".

Na bevestiging verschijnen "Back-upcodes". Dit zijn eenmalige codes voor als de app niet bij de hand is. Er zijn er standaard 10. Het scherm toont "Resterende codes: N", "Kopiëren" en "PDF downloaden". De PDF-titel is "Back-upherstelsleutels". De tekst zegt dat elke code één keer werkt.

## Opnieuw genereren en uitschakelen

"Opnieuw genereren" opent "Back-upcodes opnieuw genereren". Het vraagt om een code uit de app. De waarschuwing is "Na het opnieuw genereren van codes werken de oude codes niet meer". De toast is "Back-upcodes gegenereerd".

"2FA uitschakelen" vraagt om een code uit de app. De knop is "Uitschakelen".

## Hoe te controleren

1. Schakel "Authenticator-app" in, voer een code uit de app in en bereik "Back-upcodes". "PDF downloaden" slaat een bestand op.
2. Log uit en log opnieuw in. Als mail actief is, opent "Tweefactorauthenticatie" na de e-mailcode: het veld "2FA-code" en de knop "Verifiëren". Zolang mail inactief is, opent hetzelfde scherm na het hoofdwachtwoord. "Gebruik in plaats daarvan een back-upcode" schakelt naar "Back-upcode". Dezelfde back-upcode werkt geen tweede keer.
3. "Uitschakelen" met een code uit de app zet de tweede factor uit. De volgende login eindigt bij actieve mail met de e-mailcode. Bij inactieve mail eindigt die met het hoofdwachtwoord (de bevestigingscode staat in de worker-logs), en daarna kunt u "Een authenticatie-app toevoegen?" zien.

## Volgende stappen

- [Profiel](./profile.md)
- [Herstel](./recovery.md)
- [Ontgrendelen](./unlock.md)

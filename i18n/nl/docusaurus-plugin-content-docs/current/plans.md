---
title: Abonnementen
sidebar_position: 4
plans: [free, enterprise]
---

# Abonnementen

Self-hosted Okkey heeft twee abonnementen: Free en Enterprise. U installeert Okkey zelf, en die installatie draait op Free. Een Okkey-medewerker zet Enterprise aan. Voor Enterprise schrijft u het Okkey-team via [Boeking wijzigen](./workspace/plan.md).

Op self-hosted heeft een eigenaar één werkruimte. Dat geldt op Free en op Enterprise. Uitgenodigde personen sluiten zich bij diezelfde werkruimte aan. Zij krijgen geen aparte persoonlijke werkruimte. Als iemand wordt verwijderd, kan die niet meer inloggen op deze server.

## Wat is inbegrepen

De cijfers hieronder komen uit de self-hosted-abonnementsmatrix. De persoonlijke kluis telt niet mee voor de limiet van gedeelde kluizen. De eigenaar telt niet mee voor de ledenlimiet.

| Mogelijkheid | Free | Enterprise |
| --- | --- | --- |
| Capsules, inclusief een bestand | ja | ja |
| Bestanden in items | ja | ja |
| Capsule-weergavelimiet vanuit werkruimte-instellingen | ja | ja |
| Geavanceerde capsule-instellingen: verloopdatum, een wachtwoord en aantal pogingen, alleen leden, goedkeuring van de eigenaar | nee | ja |
| Ingebouwde rollen ("Eigenaar", "Beheerder", "Gebruiker") en profielen ("Eenvoudig", "Verlengd") | ja | ja |
| Aangepaste rollen en profielen | nee | ja |
| Herstelsleutel | ja | ja |
| Vertrouwde apparaten en vertrouwde contacten | nee | ja |
| Gedeelde kluizen | 1 | geen limiet |
| Extra leden | 10 | volgens de licentie |
| Generator, importeren en exporteren | ja | ja |
| Monitoring | ja | ja |
| Opslagplafond | nee | nee |

De Enterprise-kaart in Boeking wijzigen vermeldt ook "Onbeperkte opslagruimte". Self-hosted heeft op Free al geen opslagplafond. Gebruik de tabel hierboven voor wat elk abonnement bevat.

## Wanneer de Enterprise-licentie eindigt {#when-the-enterprise-license-ends}

Om Enterprise in te schakelen hebt u een geldige licentie nodig die niet is verlopen. De licentie voor uw eigen server betaalt u één keer. De datum waarop Enterprise-updates eindigen, staat in de webapp: "Instellingen", "Abonnement wijzigen". Bij al uitgegeven licenties is deze datum de einddatum van de licentie, en u hebt geen nieuwe licentie nodig.

Na het inschakelen blijft Enterprise voor altijd beschikbaar. Enterprise-updates komen tot de einddatum van de licentie, daarna niet meer. Alle Enterprise-functies blijven behouden. De enige beperking is het aantal leden dat in de licentie staat.

Updates van de Okkey-kern zijn altijd beschikbaar, ongeacht het abonnement op Enterprise-updates.

U kunt een licentie opnieuw uploaden onder "Abonnement wijzigen", op dezelfde manier als de eerste keer.

30, 7 en 1 dag voordat het abonnement eindigt, ziet de eigenaar van de werkruimte in de webapp de banner "Enterprise-updates" met de einddatum van de updates. De herinneringsmails 30, 7 en 1 dag van tevoren gaan naar de eigenaar via dezelfde geverifieerde mail die is ingesteld in de installatiewizard en in Instellingen, E-mail - hetzelfde pad als eenmalige codes en uitnodigingen. De eigenaar verlengt met een nieuwe licentie - zie [Abonnement wijzigen](./workspace/plan.md) en [Enterprise](./install/enterprise.md).

## Hoe te controleren

1. In Instellingen, Kluizen kunt u één gedeelde kluis aanmaken. Een tweede wordt niet opgeslagen.
2. In Leden gaat een uitnodiging door zolang extra leden en openstaande uitnodigingen binnen 10 blijven.
3. Rollen en Profielen tonen de ingebouwde rijen. Het blok voor aangepaste rollen en profielen zegt dat de functie niet beschikbaar is op het huidige abonnement.
4. In Mijn instellingen, Herstel staat "Herstelsleutel". "Vertrouwde apparaten" en "Vertrouwde contacten" kunnen op Free niet worden ingeschakeld.

## Volgende stappen

- [Boeking wijzigen](./workspace/plan.md)
- [Leden](./workspace/members.md)
- [Kluizen](./workspace/vaults.md)
- [Capsules](./capsules.md)
- [Monitoring](./monitoring.md)
- [Herstel](./account/recovery.md)
- [Enterprise](./install/enterprise.md)
- [Upgrade](./admin/upgrade.md)

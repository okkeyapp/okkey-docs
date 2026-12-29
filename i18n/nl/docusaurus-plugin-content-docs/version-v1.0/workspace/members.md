---
title: Leden
sidebar_position: 2
plans: [free, enterprise]
---

# Leden

Uitnodigingen en toegang van leden tot kluizen. Het instellingensectie heet "Gebruikers van de werkruimte".

Op self-hosted Free kunt u 10 extra leden uitnodigen, zonder de eigenaar. Die 10 omvatten ook openstaande uitnodigingen: status "Onbevestigd", en de link is niet verlopen. Een ingetrokken of verlopen uitnodiging neemt geen plaats in. Op Enterprise kunt u extra leden volgens de licentie uitnodigen.

Op self-hosted heeft een eigenaar ook op Enterprise één werkruimte. De eigenaar maakt die werkruimte tijdens de eerste serverinrichting. Een uitgenodigde persoon treedt meteen toe tot de werkruimte van de eigenaar; die krijgt geen aparte persoonlijke werkruimte. Een tweede werkruimte kan niet worden aangemaakt. Iemand uit de werkruimte verwijderen betekent dat die de toegang tot de server verliest. Registratie zonder uitnodiging is op self-hosted niet beschikbaar.

Voor Enterprise neemt u contact op met het Okkey-team. Zie [Abonnementen](../plans.md).

## Zo nodigt u uit {#how-to-invite}

Klik op "Uitnodigen". Het venster "Leden uitnodigen" opent. Bovenaan staan de tabbladen "E-mail" en "Uitnodigingslink". In één formulier is elke uitnodiging per e-mail of per link. Profiel en kluizen worden in dit venster niet gekozen. Kluistoegang stelt u later in op de "Lidkaart" of in de kluisinstellingen.

### Per e-mail

De ondertitel luidt: "Nieuwe leden ontvangen een e-mail met een link om lid te worden van de werkruimte".

1. Voer in de rij een e-mail in ("Voer het e-mailadres van het lid in…") en een rol. De standaardrol is "Gebruiker". "Eigenaar" staat niet in de lijst. Nog een adres voegt u toe met "Meer toevoegen". Een extra rij verwijdert u met "Verwijder de rij".
2. Klik op "Uitnodigingen verzenden (N)". Terwijl de mail wordt verstuurd, ziet u "Uitnodigingen versturen". Wanneer e-mail actief is, is het succes "Uitnodigingen verzonden.".

Zolang e-mail inactief is, wordt de uitnodiging opgeslagen met de status "In afwachting van levering". Boven het formulier op het tabblad "E-mail" staat een melding: "E-mail is niet geconfigureerd. Uitnodigingen worden verzonden wanneer e-mail werkt. U kunt nog steeds uitnodigingslinks maken." De melding linkt naar "E-mail configureren". De toast bij opslaan is "Uitnodigingen opgeslagen; e-mails worden verzonden nadat de e-mail is geconfigureerd". Na een geslaagd testbericht worden openstaande, niet-verlopen uitnodigingen vanzelf verzonden. De uitnodigingslijst heeft "Opnieuw versturen" en "Uitnodigingslink", zodat u de link zelf kunt doorgeven. Elke druk op "Uitnodigingslink" maakt een nieuwe link; de vorige, inclusief die uit de e-mail, werkt niet meer. De verlooptijd van de uitnodiging wordt niet verlengd. "Opnieuw versturen" geeft ook een nieuwe link uit. De link geeft toegang tot het accepteren van de uitnodiging. Geef die alleen aan de ontvanger, persoonlijk. Hoe u e-mail aanzet, staat onder [E-mail](../install/email.md).

### Per link

De ondertitel luidt: "Maak uitnodigingslinks om te delen zonder een e-mail te verzenden. Elke link verloopt en kan één keer worden gebruikt."

1. Op het tabblad "Uitnodigingslink" heeft elke rij alleen een rol. De standaard is "Gebruiker". "Eigenaar" staat niet in de lijst. Nog een rij voegt u toe met "Meer toevoegen". Een extra rij verwijdert u met "Verwijder de rij".
2. Klik op "Uitnodigingslinks maken (N)". Terwijl de links worden aangemaakt, ziet u "Uitnodigingslinks aanmaken…".
3. Eén link wordt meteen naar het klembord gekopieerd. Meerdere links verschijnen als genummerde lijst: rol en link, elk met "Uitnodigingslink". De ondertitel van de resultaten is: "Kopieer elke uitnodigingslink en deel deze op een veilige manier. Links verlopen en zijn voor eenmalig gebruik." De knop is "Klaar".

In de ledenlijst staat een linkuitnodiging gelabeld als "Uitnodigingslink". "Uitnodigingslink" en "Uitnodiging verwijderen" blijven; "Opnieuw versturen" wordt niet getoond.

:::warning
De link laat iedereen die hem heeft met de gekozen rol toetreden. Deel hem alleen met de persoon die u uitnodigt.
:::

Elke aangemelde gebruiker met de link kan hem accepteren - het e-mailadres wordt niet vergeleken. Op self-hosted heeft de persoon geen andere werkruimte op deze server: de link is hoe die zich registreert en toetreedt tot de enige werkruimte. Registratie zonder uitnodiging is op self-hosted niet beschikbaar. Een ingetrokken, verlopen of gebruikte link werkt niet meer. Elke druk op "Uitnodigingslink" maakt een nieuwe link; de vorige werkt niet meer. De verlooptijd van de uitnodiging wordt niet verlengd.

Uitnodigen per link heeft geen e-mail nodig. De link wordt gebouwd uit de openbare app-URL die onder "E-mail" (of `PUBLIC_APP_URL`) is ingesteld. Zonder die URL kan de uitnodiging niet worden aangemaakt.

Als de persoon nog geen account op deze server heeft, heeft registratie nog steeds de code uit de e-mail nodig. Zolang server-e-mail niet actief is, kan de serverbeheerder de code in de worker-logs vinden.

De link geldt 14 dagen en is eenmalig. U kunt er hoogstens 50 tegelijk aanmaken. Een linkuitnodiging neemt een plaats in zoals een e-mailuitnodiging: een openstaande uitnodiging met status "Onbevestigd" telt mee voor het Free-limiet.

Op de pagina "Uitnodiging voor werkruimte" zijn er drie toestanden:

- als u niet bent aangemeld - alleen de knop "Doorgaan";
- als u bent aangemeld en de kluis is vergrendeld - de tekst "Ontgrendel u kluis om lid te worden van deze werkruimte." en de knop "Kluis ontgrendelen";
- als de kluis al is ontgrendeld - de uitnodiging wordt vanzelf geaccepteerd.

## Lidkaart {#member-card}

Open de rij van het lid. De venstertitel is "Lidkaart".

Hier ziet u "Rol" en het blok "Kluizen en profielen". Kluiszoeken: "Zoeken…". Als er geen gedeelde kluizen zijn, luidt de tekst "Geen gedeelde kluizen".

Rol en kluistoegang van de eigenaar zijn vergrendeld. Een lid kan worden verwijderd ("Lid verwijderen"), en een uitnodiging kan worden ingetrokken ("Uitnodiging verwijderen", knop "Uitnodiging verwijderen"). De eigenaar kan niet worden verwijderd. Een uitnodiging die niet is geaccepteerd, is gemarkeerd als "Onbevestigd".

Om kluistoegang op te slaan, moet de kluis open zijn. Anders toont het venster "Ontgrendel u kluis om wijzigingen op te slaan".

## Zo controleert u

1. Op Free heeft de sectie een knop "Uitnodigen", geen melding dat leden ontbreken in het abonnement.
2. Stuur een uitnodiging naar een nieuw adres met de rol "Gebruiker". Wanneer e-mail actief is, toont de lijst "Extra leden" een rij met het badge "Onbevestigd". Wanneer e-mail inactief is, is de status "In afwachting van levering".
3. Maak een link op het tabblad "Uitnodigingslink", open die in een andere browser en treed toe. De nieuwe persoon treedt toe tot de werkruimte van de eigenaar; er is geen aparte persoonlijke werkruimte.
4. De elfde openstaande uitnodiging, of het elfde lid naast de eigenaar, wordt niet opgeslagen.
5. Op de kaart van de eigenaar verandert de rol niet, en er is geen knop om de eigenaar te verwijderen.
6. Verwijder een lid. Die kan zich niet meer op de server aanmelden.

## Volgende stappen

- [Rollen](./roles.md)
- [Profielen](./profiles.md)
- [Kluizen](./vaults.md)

---
title: E-mail
sidebar_position: 5
plans: [free, enterprise]
---

# E-mail

E-mail wordt gebruikt voor inlogcodes, uitnodigingen per e-mail en de abonnementsaanvraag. Uitnodigingslinks hebben geen e-mail nodig. Deze pagina geldt voor Free en voor Enterprise op uw machine.

In de wizard van de eerste installatie kunt u de stap "E-mail" overslaan. Zie [Eerste installatie](../getting-started/first-setup.md).

E-mail is pas actief nadat een testbericht is geslaagd. Tot die tijd worden inlogcodes niet per e-mail verzonden.

## Sjablonen in de wizard

SMTP-sjablonen zijn er alleen in de stap "E-mail" van de wizard: "Aangepaste SMTP", Gmail, Outlook / Microsoft 365, Amazon SES, Mailgun, SendGrid, Postmark. De sjablonen gebruiken poort 587 en STARTTLS. Bij SendGrid is het veld "Gebruikersnaam" vooraf ingevuld met `apikey`. Onder "Instellingen", "E-mail" zijn er geen sjablonen - u vult de velden met de hand in.

## Tot e-mail actief is

Het installatieprogramma schrijft `EMAIL_PROVIDER=logger` in `.env`. Die waarde alleen zet e-mail niet aan.

De eerste keer dat u "E-mail" opent, kunnen de velden uit `.env` zijn gevuld: `EMAIL_SMTP_HOST`, `EMAIL_SMTP_PORT`, `EMAIL_SMTP_SECURE`, `EMAIL_SMTP_USER`, `EMAIL_SMTP_PASSWORD`, `EMAIL_FROM` en `PUBLIC_APP_URL`. De status blijft inactief. Na de eerste opslag worden lege velden niet opnieuw uit `.env` gevuld.

De volgende aanmelding, zolang e-mail inactief is, gebruikt het hoofdwachtwoord. Na het e-mailadres opent "Welkom bij Okkey". De tekst is: "Omdat SMTP niet is geconfigureerd of niet actief is, logt u in met uw hoofdwachtwoord. Het blijft op dit apparaat." Het veld is "Hoofdwachtwoord", de knop is "Inloggen". "Inloggen met een e-mailcode" opent het codescherm. "Ander e-mailadres invoeren" keert terug naar het adres.

Een verkeerd wachtwoord zegt: "Kon niet inloggen. Controleer u e-mailadres en hoofdwachtwoord, of gebruik een e-mailcode." Te veel pogingen: "Te veel pogingen. Wacht even en probeer het opnieuw." Wanneer e-mail al actief is, zegt dit scherm: "Deze server vereist een e-mailcode."

Als de tweede factor nog niet aan staat, opent een geslaagde aanmelding met hoofdwachtwoord "Een authenticatie-app toevoegen?". De tekst is: "E-mail is niet ingesteld op deze server. Een authenticatie-app is een tweede stap als iemand uw hoofdwachtwoord te weten komt." De knoppen zijn "Authenticator instellen" en "Niet nu". Als de tweede factor al aan staat, opent [tweefactorauthenticatie](../account/two-factor.md) meteen.

Op het codescherm staat, zolang e-mail inactief is, een melding: "E-mail is niet geconfigureerd op deze server. De bevestigingscode staat in de worker-logboeken." Daaronder: "Uitvoeren:" en de opdracht `docker compose logs worker`, en de link "log in met u hoofdwachtwoord".

Een uitnodiging wordt niet opgeslagen wanneer het openbare app-adres ontbreekt. Zolang e-mail inactief is, wordt een e-mailuitnodiging opgeslagen met de status "In afwachting van levering", en het bericht wordt niet via SMTP verzonden. Boven het formulier op het tabblad "E-mail" staat een melding: "E-mail is niet geconfigureerd. Uitnodigingen worden verzonden wanneer e-mail werkt. U kunt nog steeds uitnodigingslinks maken." De melding linkt naar "E-mail configureren". Na een geslaagd testbericht worden openstaande, niet-verlopen uitnodigingen vanzelf verzonden. De lijst heeft "Opnieuw versturen" en "Uitnodigingslink". Elke druk op "Uitnodigingslink" maakt een nieuwe link; de vorige, inclusief die uit de e-mail, werkt niet meer. De verlooptijd van de uitnodiging wordt niet verlengd. "Opnieuw versturen" geeft ook een nieuwe link uit. De link geeft toegang tot het accepteren van de uitnodiging. Geef die alleen aan de ontvanger, persoonlijk. De link geldt 14 dagen. Uitnodigen per link heeft geen e-mail nodig - zie [Leden](../workspace/members.md). Een abonnementsaanvraag terwijl e-mail inactief is opent een voorbereid bericht in het e-mailprogramma, gericht aan `OKKEY_SALES_EMAIL` uit `.env`. Dat adres is geen veld onder "E-mail". Zie [Boeking wijzigen](../workspace/plan.md).

## E-mail in de instellingen

De sectie wordt alleen op self-hosted getoond. Open "Instellingen", daarna "E-mail". In het menu staat die tussen "Algemeen" en "Items".

Het item is zichtbaar wanneer de rol de rij "E-mail" toestaat. "Eigenaar" en "Beheerder" hebben die aan. "Gebruiker" heeft geen werkruimte-instellingen. Op Enterprise kan dezelfde rij aan een aangepaste rol worden gegeven. Als de rol alleen mag bekijken, zijn de velden zichtbaar maar niet bewerkbaar, en ontbreekt de testknop.

De kop is "E-mail". Het bijschrift is "Configureer uitgaande e-mails voor inlogcodes, uitnodigingen voor werkruimtes en andere meldingen."

Boven de velden staat de status. Actieve e-mail: "E-mail is actief: inlogcodes en meldingen worden verzonden via SMTP." Inactief: "E-mail is inactief: SMTP is niet geverifieerd of de test is mislukt." Terwijl instellingen laden: "Servermailinstellingen worden geladen…". Als ze niet laden: "Kan de e-mailinstellingen van de server niet laden".

| Veld | Label |
| --- | --- |
| "SMTP-host" | "Hostnaam of IP-adres van de SMTP-server die wordt gebruikt om e-mails te verzenden." |
| "Poort" | "SMTP-poort (1-65535). Gebruikelijke waarden zijn 587 of 465." Een waarde die geen geheel getal in dat bereik is: "Poort moet een geheel getal zijn van 1 tot 65535". |
| "Versleuteling" | "Geen", "STARTTLS" of "TLS". Het bijschrift is "Hoe de verbinding met de SMTP-server wordt versleuteld." |
| "Gebruikersnaam" | "Gebruikersnaam voor SMTP-authenticatie, indien de server er een vereist." |
| "Wachtwoord" | "SMTP-wachtwoord voor authenticatie bij de mailserver." Als er al een wachtwoord is opgeslagen, wordt het veld vervangen door de knop "Wijzig wachtwoord" en het pictogram "Opgeslagen wachtwoord wissen". Een nieuw wachtwoord gebruikt "Vul een nieuw wachtwoord in". |
| "Adres afzender" | "Van-adres dat wordt gebruikt voor systeem-e-mails." |
| "URL van openbare app" | "Openbare basis-URL die wordt gebruikt in e-maillinks." |

Er is geen aparte knop "Opslaan". "Test e-mail verzenden" controleert de server en slaat de velden op. Terwijl het bericht wordt verzonden, telt het label af: "Bezig met verzenden… \{seconds\}", vanaf 30. Succes: de toast "Test-e-mail verzonden; e-mail is actief". Het bericht gaat naar het e-mailadres van de persoon die heeft geklikt. Het onderwerp is "Okkey SMTP test". De status wordt actief.

Als het bericht niet vertrekt, is de waarschuwing "Test mislukt". De tekst is: "Het bericht is niet verzonden. U kunt de instellingen opslaan zonder e-mail te activeren - e-mailinlogcodes blijven uitgeschakeld totdat een test is geslaagd." "Toch opslaan" verschijnt ernaast. De toast is "E-mailinstellingen van server opgeslagen". E-mail blijft inactief. Een mislukte opslag zegt "Kan de e-mailinstellingen van de server niet opslaan". Een mislukte verzending zegt "Kon de test-e-mail niet verzenden". Geen antwoord binnen 30 seconden: "Kon niet binnen 30 seconden verbinding maken met SMTP. Controleer de host, de poort en de versleuteling."

De test heeft een host en een afzenderadres nodig. Het wachtwoord in de database is verzegeld met `SESSION_SECRET`. Het serverantwoord geeft het wachtwoord zelf niet terug.

## Als het SMTP-wachtwoord niet meer kan worden gelezen

Het wachtwoord in de instellingen wordt geopend met een sleutel uit `SESSION_SECRET`. Nadat u dat geheim wijzigt, opent de oude waarde niet. Boven de velden ziet u: "Het opgeslagen SMTP-wachtwoord kan niet worden gelezen na een wijziging van het servergeheim. Voer het opnieuw in."

Voer het wachtwoord opnieuw in en stuur de test-e-mail nog eens. Het pictogram "Opgeslagen wachtwoord wissen" verwijdert het opgeslagen wachtwoord bij de volgende test, of wanneer u "Toch opslaan" kiest.

## Uitnodigingen en de worker

Een uitnodiging heeft het openbare app-adres nodig. De link in het bericht geldt 14 dagen. Zolang e-mail inactief is, wacht een e-mailuitnodiging met de status "In afwachting van levering". Na een geslaagd testbericht worden die uitnodigingen vanzelf verzonden als ze niet zijn verlopen. Het bericht wordt via SMTP verzonden wanneer e-mail actief is. Uitnodigen per link gebruikt geen e-mail, maar de openbare app-URL is nog steeds vereist. Zie [Leden](../workspace/members.md).

Zolang e-mail inactief is, kan de werkruimte-eigenaar op self-hosted de zijbalktip "Server-e-mail configureren" zien - die opent deze sectie. Zie [Eerste installatie](../getting-started/first-setup.md).

De API zet berichten in een Redis-wachtrij. De worker verzendt ze. Als de worker is gestopt, wachten berichten in de wachtrij.

Dezelfde worker verwijdert wat is verlopen:

- eens per uur verwijdert die items die langer dan de bewaartermijn van de werkruimte in de prullenbak hebben gestaan, en hun bestanden;
- eens per minuut verwijdert die capsules waarvan de verwijderingstijd is verstreken, en de bijbehorende bestanden.

De bewaartermijn van de prullenbak wordt ingesteld in "Instellingen", "Items". Zie [Werkruimte-instellingen](../workspace/index.md).

## Zo controleert u

1. Log in als "Eigenaar" of "Beheerder". "Instellingen" toont "E-mail" tussen "Algemeen" en "Items". "Gebruiker" heeft geen item "Instellingen".
2. Tot een test is geslaagd, zegt de status "E-mail is inactief: SMTP is niet geverifieerd of de test is mislukt." De volgende aanmelding opent het hoofdwachtwoord. De bevestigingscode staat in de worker-logs: `docker compose logs worker`.
3. Vul host, poort, versleuteling en afzender in. Kies "Test e-mail verzenden". De mailbox van de persoon die heeft geklikt ontvangt "Okkey SMTP test". De toast is "Test-e-mail verzonden; e-mail is actief". De volgende aanmelding vraagt om 6 cijfers.
4. `docker compose -p okkey -f docker-compose.prod.yml --env-file .env ps` toont `worker` als running.

## Volgende stappen

- [Installatiestappen](./free.md)
- [Leden](../workspace/members.md)
- [Boeking wijzigen](../workspace/plan.md)
- [Eerste installatie](../getting-started/first-setup.md)
- [Als de installatie stopt](./troubleshooting.md)

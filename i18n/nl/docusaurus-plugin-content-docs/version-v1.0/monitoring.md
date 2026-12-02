---
title: Monitoring
sidebar_position: 9
plans: [enterprise]
---

# Monitoring

"Monitoring" staat in de zijbalk op Enterprise. Free heeft zo'n item niet. De pagina bekijkt items waartoe u toegang hebt in de huidige werkruimte en toont zwakke, hergebruikte en andere riskante wachtwoorden. De telling draait op uw apparaat. De kaartbadge is "Beta".

De paginatekst zegt dat de score wordt berekend op basis van records waartoe u toegang hebt, dat de analyse lokaal draait en dat er geen statistieken over uw gegevens worden verzameld.

Als er geen wachtwoorden zijn, is de kop "Nog niets te analyseren" en de knop "Naar items". Als er geen problemen worden gevonden, is de kop "Alles ziet er goed uit".

"Tonen" opent de itemlijst met een al geselecteerd filter. Kluisbereik: "Alle kluizen", "Persoonlijk", "Gedeeld".

## Kaarten

| Kaart | Wat het dekt |
| --- | --- |
| "Totale score" | Het algemene niveau over records waartoe u in de werkruimte toegang hebt. Niveaulabels: "Uitstekend", "Goed", "Redelijk", "Slecht". |
| "Wachtwoordsterkte" | Aandelen van "sterk", "gemiddeld" en "zwak". De teller heet "Wachtwoorden". |
| "Hergebruikte wachtwoorden" | Hetzelfde wachtwoord bij meerdere accounts. |
| "Zwakke wachtwoorden" | Wachtwoorden die makkelijker te raden zijn. |
| "Gecompromitteerde wachtwoorden" | Wachtwoorden uit bekende datalekken. De controle gebruikt Have I Been Pwned: alleen een SHA-1-hashprefix wordt naar de server gestuurd. Het apparaat stuurt niet het volledige wachtwoord. |
| "Verouderde wachtwoorden" | Het wachtwoord is langer dan een jaar niet gewijzigd. |
| "2FA beschikbaar maar niet ingesteld" | Sommige accounts kunnen een tweede factor gebruiken, en het item heeft er geen. |
| "Passkeys beschikbaar maar niet ingesteld" | De dienst in het item ondersteunt een passkey, en het item heeft er geen. |

De domeinlijst voor 2FA en passkeys is gelabeld als de open "Okkey-catalogus domeincapaciteiten".

"Tonen" zet een lijstfilter. Die items staan niet in het gewone filtermenu: ze komen van de monitoringpagina. Zie [Itemlijsten](./items/lists.md).

## Hoe te controleren

1. Op Free heeft de zijbalk geen "Monitoring".
2. Op Enterprise opent u "Monitoring". Zonder wachtwoorden ziet u "Nog niets te analyseren" en "Naar items".
3. Met wachtwoorden zijn de kaarten uit de tabel zichtbaar, met de badge "Beta". "Tonen" opent de lijst met het filter van die kaart. "Alle kluizen", "Persoonlijk" en "Gedeeld" wijzigen de kluisenset.

## Volgende stappen

- [Itemlijsten](./items/lists.md)
- [Abonnementen](./plans.md)
- [Bescherming](./security/keys.md)

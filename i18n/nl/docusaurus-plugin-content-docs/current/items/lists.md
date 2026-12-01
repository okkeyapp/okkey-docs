---
title: Itemlijsten
sidebar_position: 5
plans: [free, enterprise]
---

# Itemlijsten

De lijst "Alle items" wordt op de client gebouwd uit ontsleutelde items. Daarom gaat zoeken niet naar de server en kijkt het niet in geheimen. Leeg: "Geen items". Terwijl gegevens onderweg zijn: "Items laden". Een lange lijst laadt meer tijdens scrollen.

Zoeken, filteren en sorteren zijn drie verschillende mechanismen. De filter vervangt zoeken niet.

## Zoeken

Veld "Zoeken…", wisbediening "Zoekopdracht wissen".

Zolang het veld tekst heeft, blijven kluis, kluisweergave, map en categorie buiten de steekproef: elk geladen item wordt doorzocht, daarna wordt de filter (favorieten, archief enzovoort) eroverheen gelegd. Sorteren tijdens zoeken is eerst trefferkracht, daarna de gekozen sortering.

Een treffer in de titel telt zwaarder dan een treffer in een adres. Het eerste adres telt zwaarder dan het volgende.

Een query die begint met `#` en tekst na de hash heeft, zoekt de hele tag, zonder hoofdlettergevoeligheid. Andere velden blijven buiten die query. Een andere tag verbergt het item.

Geheimen, wachtwoorden en notities blijven buiten deze treffer. De rijbeschrijving staat op het scherm, en zoeken gebruikt die niet. Zoeken in het capsulevenster is apart: het kijkt naar open presetsectievelden.

Een tag kan ook uit de filter worden gekozen, item "Tags": zoeken "Tags zoeken", leeg - "Geen tags gevonden". De keuze zet `#tag` in het zoekveld.

:::tip
Een tekstzoekopdracht laat de kluis en de map vallen. Om binnen een kluis te blijven, gebruikt u de filter.
:::

## Filters

De knop is voor toegankelijkheid gelabeld "Itemlijst filteren". Het menu heeft slechts vier modi. Al het andere is een bereik (kluis, map, categorie, tag) of een filter uit monitoring.

Het bereik wissen is de rode knop op de chip. Die verwijdert kluis, map, zoeken en filter. Sortering en het open item blijven. "Alle items" in de zijbalk betekent hetzelfde.

| Item | Wat blijft |
| --- | --- |
| "Alle items" | Niet verwijderd en niet gearchiveerd. |
| "Favorieten" | Hetzelfde, plus als favoriet gemarkeerde items. Archief en prullenbak komen hier niet. |
| "Gearchiveerd" | Archief, geen verwijdering. |
| "Onlangs verwijderd" | Als verwijderd gemarkeerde items. Ze blijven hier tot de [bewaartermijn](../workspace/index.md#items) eindigt. |

Bereiken in hetzelfde menu:

| Bereik | Waarom |
| --- | --- |
| "Kluizen" | Eén kluis. De lijst vernauwt tot diens items wanneer er geen tekstzoekopdracht is. |
| "Mappen" | De geselecteerde map en geneste mappen. De extensiefilter werkt hetzelfde. |
| "Categorieën" | Alleen items van die categorie. Leeg: "Geen categorieën met artikelen". Een categorie wordt niet gecombineerd met een al getypte zoekopdracht: zoeken wint. |
| "Tags" | Zet de keuze om in een `#tag`-zoekopdracht. |

"Persoonlijk" en "Gedeeld" op de monitoringpagina kiezen een set kluizen. In de lijst verschijnen ze als chip.

Monitoringfilters staan niet in het filtermenu. "Tonen" op [Monitoring](../monitoring.md) zet ze. "Monitoring" is op Enterprise. Als de parameter nog in het adres staat, houdt de lijst niet-gearchiveerde, niet-verwijderde items uit het rapport:

| Adresfilter | Label dat de trigger toont |
| --- | --- |
| reused | "Hergebruikte wachtwoorden" |
| strong | "Sterke wachtwoorden" |
| medium | "Gemiddelde wachtwoorden" |
| weak | "Zwakke wachtwoorden" |
| stale | "Verouderde wachtwoorden" |
| compromised | "Gecompromitteerde wachtwoorden" |
| 2fa-gap | "2FA beschikbaar maar niet ingesteld" |
| passkey-gap | "Passkeys beschikbaar maar niet ingesteld" |

"Tonen" labelt de filter met de titel van de monitoringkaart.

Terwijl een monitoringrapport laadt, wacht de lijst daarop als zo'n filter actief is. De passkey-kaart is nu altijd leeg, dus "Tonen" daarop geeft een lege lijst.

## Sorteren

Knop "Itemlijst sorteren". De standaard is "Nieuwste eerst".

Groep "Op datum":

| Item | Volgorde |
| --- | --- |
| "Nieuwste eerst" | Op de bijwerktijd van het item. Lijstsecties zijn maand en jaar. |
| "Oudste eerst" | Hetzelfde veld, oudste eerst. |

Groep "Op alfabet:":

| Item | Volgorde |
| --- | --- |
| "Alfabet" | Op titel. De lettervolgorde volgt ook in de Engelse interface het Russische alfabet. |
| "Omgekeerd alfabet" | De omgekeerde volgorde. |

Alfabetsecties zijn de eerste letter van de titel in hoofdletters van de interfacetaal. Als het eerste teken geen letter is, is de sectie `#`. `#` komt in de sectievolgorde altijd vóór letters. Binnen een sectie is de rijvolgorde de gekozen sortering.

## Volgende stappen

- [Monitoring](../monitoring.md)
- [Mappen](./folders.md)
- [Itemacties](./actions.md)

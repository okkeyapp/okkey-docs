---
title: Kategorien und Vorlagen
sidebar_position: 2
plans: [free, enterprise]
---

# Kategorien und Vorlagen

Die Kategorie legt fest, mit welchen Feldern ein neuer Eintrag beginnt, sodass Sie Login oder Karte nicht von Grund auf zusammensetzen. Das Fenster für neue Einträge gruppiert Kategorien so:

1. "Favoritenkategorien" - wenn die Favoritenliste nicht leer ist.
2. "Vorlagen" - wenn Sie eigene Vorlagen gespeichert haben. Der Block steht vor der Autorisierungsgruppe.
3. "Autorisierung".
4. "Finanzen".
5. "Persönliche Daten".

"Sichere Dateien" erscheinen, wenn "Dateien in Einträgen zulassen" für den Arbeitsbereich aktiv ist. Diese Einstellung ist auf Free und auf Enterprise verfügbar. Wie Sie sie einschalten, steht unter [Eintragseinstellungen](../workspace/index.md#items).

## Favoriten und Reihenfolge

Standardfavoriten, in dieser Reihenfolge: "Login / Passwort", "Sichere Notiz", "Kreditkarte", "Persönliche Daten", "Reisepass", "Sichere Dateien".

"Neu anordnen" (auf schmalem Bildschirm "Sortieren") schaltet das Ziehen ein. "Fertig" verlässt den Modus. Der Stern fügt eine Kategorie oder Vorlage zu den Favoriten hinzu oder entfernt sie.

## Gruppe Autorisierung

Die Reihenfolge in der Gruppe ist die Reihenfolge im Katalog.

### Login / Passwort

Login- und Website-Felder:

| Feld | Typ | Erforderlich | Kann gelöscht werden | Bezeichnung änderbar |
| --- | --- | --- | --- | --- |
| "Login" | Text | ja | nein | nein |
| "Passwort" | Passwort, Geheimnis | ja | nein | nein |
| "Website-URL" | URL | ja | nicht die erste | ja |

Eine URL ist standardmäßig "Auf gesamter Website ausfüllen". Weitere URLs werden mit "URL hinzufügen" hinzugefügt. TOTP ist nicht im Preset; es wird bei Bedarf separat hinzugefügt ("TOTP hinzufügen").

Im Bearbeitungsmodus fügt die Schaltfläche "Anmelden mit" einen Abschnitt zum Anmelden über ein anderes Konto hinzu, zum Beispiel Google. Im Abschnitt wählen Sie einen Login in "Einträge suchen", die Liste zeigt nur Logins. "Konto hinzufügen" fügt einen weiteren Login hinzu, es können mehrere sein. Wenn mindestens ein Konto ausgewählt ist, können Login und Passwort leer bleiben. Im Ansichtsmodus hat der verknüpfte Login "Eintrag öffnen".

### API-Zugangsdaten

| Feld | Typ | Erforderlich | Löschbar |
| --- | --- | --- | --- |
| "Name" | Text | ja | nein |
| "Anmeldedaten" | Geheimnis, einzeilig | ja | nein |
| "Typ" | Auswahl | nein | ja |
| "Dateiname" | Text | nein | ja |
| "gültig ab" | Datum | nein | ja |
| "gültig bis" | Datum | nein | ja |
| "Hostname" | Text | nein | ja |

Optionen für "Typ": "Anmeldedaten-JSON", "JSON Web Token", "Bearer-Token", "Sonstiges".

### Datenbank

Ein Abschnitt. Jedes Feld kann gelöscht und umbenannt werden.

| Feld | Typ |
| --- | --- |
| "Typ" | Auswahl |
| "Server" | Text |
| "Port" | Text |
| "Datenbank" | Text |
| "Benutzername" | Text |
| "Passwort" | Geheimnis, Art "Passwort" |
| "SID" | Text |
| "Alias" | Text |
| "Verbindungsparameter" | Text |

Typoptionen: PostgreSQL, MySQL, Microsoft SQL Server, Oracle Database, SQLite, MongoDB, Redis, Apache Cassandra, Elasticsearch, Snowflake, ClickHouse, "Sonstiges".

### Server

Server-Abschnitt: "URL-Adresse", "Login", "Passwort" (Geheimnis). Extra-Abschnitt "Admin-Konsole": "Konsolen-URL", "Konsolen-Login", "Konsolen-Passwort". All diese Felder sind löschbar.

### WLAN-Router

Löschbare Felder: "Stationsname", "Stationspasswort", "Server- / IP-Adresse", "AirPort-ID", "Netzwerkname", "Netzwerksicherheitsprotokoll" (Auswahl), "Netzwerkpasswort", "Passwort für verbundenen Speicher".

Protokoll: WEP, WPA, WPA2-Enterprise, WPA2-Personal, WPA3-Enterprise, WPA3-Personal, "Ungesichert".

## Gruppe Finanzen

### Kreditkarte

Ein Abschnitt. Diese können nicht gelöscht oder umbenannt werden:

| Feld | Typ | Erforderlich |
| --- | --- | --- |
| "Kartennummer" | Karte | ja |
| "Ablaufdatum" | Kartenablauf | ja |
| "CVC/CVV" | PIN | ja |
| "Karteninhaber" | Text | nein |

Menü des CVC-Felds: "CVC/CVV anzeigen" / "CVC/CVV ausblenden".

### Bankkonto

Kontoabschnitt, Felder können gelöscht und umbenannt werden: "Bankname", "Name des Kontoinhabers", "Kontonummer", "SWIFT-Code", "IBAN".

Extra-Abschnitt "Bankdaten": "Bankadresse" (Text), "Banktelefon" (Telefon). Ebenfalls löschbar.

### Krypto-Wallet

Zugangsabschnitt, einzeilige Geheimnisfelder, löschbar: "Zugangspasswort / PIN", "Passphrase".

Extra-Abschnitt "Wallet": "Wallet-Adresse".

## Gruppe Persönliche Daten

Reihenfolge in der Gruppe ist separat gesetzt: "Persönliche Daten", "Reisepass", "Treuekarte", "Fahrzeug", "Reisebuchung", "Sichere Dateien", "Sichere Notiz".

### Persönliche Daten

Abschnitt Persönliche Daten. Preset-Felder können nicht gelöscht oder umbenannt werden. Die Formularvalidierung verlangt "Vorname" und "Nachname". Der Rest: "Zweiter Vorname", "Geschlecht", "Geburtsdatum", "Telefon", "E-Mail", "Spitzname", "Adresse".

"Geschlecht" ist eine Auswahl: "Männlich", "Weiblich".

Abschnitt "Arbeit": "Unternehmen", "Abteilung", "Position", "Geschäftstelefon", "Geschäftliche E-Mail".

Das Feld "Initialen" wurde aus der Vorlage entfernt. Wenn es auf einem alten Eintrag bleibt, kann die Liste es weiterhin in der Zeilenbeschreibung zeigen.

### Reisepass

Reisepass-Abschnitt, Preset-Felder: "Typ", "Ausstellungsland", "Nummer", "Vollständiger Name", "Geschlecht", "Staatsangehörigkeit", "Ausstellende Behörde", "Geburtsdatum", "Geburtsort", "Ausstellungsdatum", "Ablaufdatum".

### Treuekarte

Ein Abschnitt. Felder können gelöscht und umbenannt werden: "Treueprogramm", "Kartennummer", "Barcode / QR", "Ablaufdatum" (Datum), "Notizen" (mehrzeiliger Text).

### Fahrzeug

Fahrzeugabschnitt, Felder können gelöscht und umbenannt werden: "Marke / Modell", "Kennzeichen", "VIN", "TÜV / HU fällig" (Datum), "Notizen" (mehrzeiliger Text).

Extra-Abschnitt "Versicherung": "Policennummer", "Versicherer", "gültig bis" (Datum). Ebenfalls löschbar.

### Reisebuchung

Ein Abschnitt. Felder können gelöscht und umbenannt werden: "Verkehrsmittel" (Auswahl), "Anbieter", "Flug- / Reisenummer", "Abflugdatum / -zeit" (Text), "von", "nach", "Buchungsnummer (PNR)", "Passagiere", "Sitzplätze", "Notizen" (mehrzeiliger Text).

Optionen für "Verkehrsmittel": "Flug", "Zug", "Bus", "Fähre", "Sonstiges".

### Sichere Dateien

Ein Dateifeld. Die Kategorie bleibt verborgen, bis "Dateien in Einträgen zulassen" aktiv ist. Die Einstellung selbst ist auf Free und auf Enterprise verfügbar.

### Sichere Notiz

Ein Feld "Notiz".

## Vorlagen

Eine Vorlage speichert die Kategorie und den Feldsatz, sodass der nächste ähnliche Eintrag nicht erneut gebaut werden muss.

"Als Vorlage speichern" fragt nach einem Namen und kann die Vorlage sofort zu den Favoriten hinzufügen. Nach dem Speichern erscheint sie im Block "Vorlagen".

Eine bereits gespeicherte Vorlage wird im Fenster "Vorlage aktualisieren" aktualisiert. Nach dem Speichern hat die Kategorienliste die neue Version dieser Vorlage.

## Nächste Schritte

- [Felder und Abschnitte](./fields.md)
- [Eintragsaktionen](./actions.md)
- [Eintragseinstellungen](../workspace/index.md#items)

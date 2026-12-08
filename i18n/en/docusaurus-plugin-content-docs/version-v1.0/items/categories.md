---
title: Categories and templates
sidebar_position: 2
plans: [free, enterprise]
---

# Categories and templates

The category decides which fields a new item starts with, so you do not assemble a login or a card from scratch. The new-item window groups categories like this:

1. "Favorite categories" - if the favorites list is not empty.
2. "Templates" - if you saved your own templates. The block sits before the authorization group.
3. "Authorization".
4. "Finance".
5. "Personal data".

"Secure files" show up when "Allow files in items" is on for the workspace. That setting is available on Free and on Enterprise. How to turn it on is in [item settings](../workspace/index.md#items).

## Favorites and order

Default favorites, in this order: "Login / Password", "Secure note", "Credit card", "Personal data", "Passport", "Secure files".

"Reorder" (on a narrow screen "Sort") turns on dragging. "Done" leaves the mode. The star adds and removes a category or template from favorites.

## Authorization group

Order inside the group is the order declared in the catalog.

### Login / Password

Login and website fields:

| Field | Type | Required | Can be deleted | Label can be changed |
| --- | --- | --- | --- | --- |
| "login" | text | yes | no | no |
| "password" | password, secret | yes | no | no |
| "website URL" | URL | yes | not the first one | yes |

A URL defaults to "Fill on entire site". More URLs are added with "Add URL". TOTP is not in the preset; it is added separately ("Add TOTP") when needed.

In edit mode, the "Sign in with" button adds a section for signing in through another account, for example Google. In the section pick a login in "Search items", the list shows logins only. "Add account" adds another login, there can be several. If at least one account is selected, the login and password can stay empty. In view mode the linked login has "Open item".

### API credentials

| Field | Type | Required | Deletable |
| --- | --- | --- | --- |
| "name" | text | yes | no |
| "sign-in data" | secret, single line | yes | no |
| "type" | select | no | yes |
| "file name" | text | no | yes |
| "valid from" | date | no | yes |
| "valid until" | date | no | yes |
| "hostname" | text | no | yes |

"type" options: "Sign-in data JSON", "JSON Web Token", "Bearer token", "Other".

### Database

One section. Every field can be deleted and renamed.

| Field | Type |
| --- | --- |
| "type" | select |
| "server" | text |
| "port" | text |
| "database" | text |
| "username" | text |
| "password" | secret, kind "Password" |
| "SID" | text |
| "alias" | text |
| "connection parameters" | text |

Type options: PostgreSQL, MySQL, Microsoft SQL Server, Oracle Database, SQLite, MongoDB, Redis, Apache Cassandra, Elasticsearch, Snowflake, ClickHouse, "Other".

### Server

Server section: "URL address", "login", "password" (secret). Extra section "Admin console": "console URL", "console login", "console password". All of these fields are deletable.

### Wi‑Fi router

Deletable fields: "station name", "station password", "server / IP address", "AirPort ID", "network name", "network security protocol" (select), "network password", "connected storage password".

Protocol: WEP, WPA, WPA2-Enterprise, WPA2-Personal, WPA3-Enterprise, WPA3-Personal, "Unsecured".

## Finance group

### Credit card

One section. These cannot be deleted or renamed:

| Field | Type | Required |
| --- | --- | --- |
| "card number" | card | yes |
| "expiration date" | card expiry | yes |
| "CVC/CVV" | pin | yes |
| "cardholder" | text | no |

The CVC field menu: "Show CVC/CVV" / "Hide CVC/CVV".

### Bank account

Account section, fields can be deleted and renamed: "bank name", "account holder name", "account number", "SWIFT code", "IBAN number".

Extra section "Bank details": "bank address" (text), "bank phone" (phone). Also deletable.

### Crypto wallet

Access section, single-line secret fields, deletable: "access password / PIN", "passphrase".

Extra section "Wallet": "wallet address".

## Personal data group

Order in the group is set separately: "Personal data", "Passport", "Loyalty card", "Vehicle", "Travel booking", "Secure files", "Secure note".

### Personal data

Personal-data section. Preset fields cannot be deleted or renamed. Form validation requires "first name" and "last name". The rest: "middle name", "gender", "date of birth", "phone", "email", "nickname", "address".

"gender" is a select: "Male", "Female".

Section "Work": "company", "department", "position", "work phone", "work email".

The "initials" field was removed from the template. If it remains on an old item, the list can still show it in the row description.

### Passport

Passport section, preset fields: "type", "issuing country", "number", "full name", "gender", "nationality", "issuing authority", "date of birth", "place of birth", "issue date", "expiry date".

### Loyalty card

One section. Fields can be deleted and renamed: "loyalty program", "card number", "barcode / QR", "expiry date" (date), "notes" (multiline text).

### Vehicle

Vehicle section, fields can be deleted and renamed: "make / model", "licence plate", "VIN", "inspection / MOT due" (date), "notes" (multiline text).

Extra section "Insurance": "policy number", "insurer", "valid until" (date). Also deletable.

### Travel booking

One section. Fields can be deleted and renamed: "transport type" (select), "carrier", "flight / trip number", "departure date / time" (text), "from", "to", "booking reference (PNR)", "passengers", "seats", "notes" (multiline text).

"transport type" options: "Flight", "Train", "Bus", "Ferry", "Other".

### Secure files

One file field. The category stays hidden until "Allow files in items" is on. The setting itself is available on Free and on Enterprise.

### Secure note

One field "note".

## Templates

A template keeps the category and the field set so the next item like it does not have to be built again.

"Save as template" asks for a name and can add the template to favorites immediately. After saving, it appears in the "Templates" block.

An already saved template is updated in the "Update template" window. After saving, the category list has the new version of that template.

## Next steps

- [Fields and sections](./fields.md)
- [Item actions](./actions.md)
- [Item settings](../workspace/index.md#items)

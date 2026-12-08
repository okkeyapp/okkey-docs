---
title: Fields and sections
sidebar_position: 3
plans: [free, enterprise]
---

# Fields and sections

An item is a name, tags, sections, and fields. Secret fields stay hidden until you reveal them, so they are not sitting in the open on the card.

On the card: "Item name" (placeholder "Name"), "Tags", "Upload icon" (JPG or PNG, otherwise "Choose a JPG or PNG image."). Where to save: label "Save to", vault placeholder "Select vault", folder "No folder". Buttons "Save" and "Cancel". Custom fields and sections: "Add field", "Add section with field".

Preset sections come first. Custom sections can be reordered together with their fields. A custom section title uses the placeholder "Add title". Deleting a section is "Delete section", when the section allows it. Deleting a field is "Delete field". Required preset fields (login, password, the first URL, API name, API secrets, card number, expiry, CVC, personal first and last name) are not deleted that way.

The "File" field and the "Secure files" category appear when "Allow files in items" is on. That setting is available on Free and on Enterprise.

## Types you can add

Labels of types you can add:

| Type |
| --- |
| "Text" |
| "Email" |
| "Phone" |
| "Address" |
| "Date" |
| "Website URL" |
| "Select" |
| "Multiline text" |
| "Secret" |
| "TOTP" |
| "Recovery codes" |
| "File" |
| "Item" |

"Password" and CVC are already on the "Login / Password" and "Credit card" presets.

"Loyalty card", "Vehicle", and "Travel booking" are built from "Text", "Date", "Select", and "Multiline text". "Loyalty card", "Vehicle", and "Travel booking" have no "Website URL" field. The "Fill on entire site", "Fill only on this URL", and "No autofill" modes do not apply to them: the extension offers these items on any page where it recognizes a form of that category.

An address splits into "Street", "House / building", "Apartment", "City/Town/Suburb", "State/Province", "ZIP/Postal code", "Country". Country search: "Search countries", empty - "No countries found".

File: "Upload file", "Delete file". Size limit and extensions come from the workspace settings. The hint shows the maximum.

"Item": a link to another item in the workspace. Type a title in "Search items" and pick an item from the list. The gear on the field opens a filter by category. In view mode the selected item has "Open item". If the linked item is not available, the field shows "Link lost".

A date opens a calendar.

Multiline text can be formatted. Select the text and a bar appears above it: paragraph style (normal and three heading levels), bold, italic, strikethrough, underline, bulleted and numbered lists, link, highlight, inline code, code block, quote. The text is saved as Markdown. In view mode the formatting is shown ready-made, and a code block has a copy button. The extension shows the formatted text, and editing the item opens in the web app.

TOTP shows the code and the remaining time. In the field menu: "Enter new TOTP secret".

Recovery codes: "Show codes" / "Hide codes". In view mode, used codes can be checked off.

A secret is hidden by default. "Show value" reveals it when the field has no menu of its own.

## Field gear

The gear opens extra settings for the field. The menu depends on the type.

| Field | Items |
| --- | --- |
| Fixed login password | "Show password" / "Hide password", "Generator". |
| Configurable secret | Kind: "Password", "Single-line secret", "Multi-line secret". Then reveal and "Generator". For a password the reveal labels are "Show password"; for a secret they are "Show secret". |
| TOTP | "Enter new TOTP secret". |
| URL in the login websites section | "Fill on entire site", "Fill only on this URL", "No autofill". This is what the [extension](../apps/extension.md) uses. |
| Phone | "Enable mask" / "Disable mask". The mask hides the number until it is turned off. |
| CVC/PIN | "Show CVC/CVV" / "Hide CVC/CVV". |
| Select | "Enter edit mode" / "Exit edit mode". In edit mode the options are "One value per line". Empty list: "No items". |
| Multiline text | "Enable click-to-copy" / "Disable click-to-copy", "Enable rich text editor" / "Disable rich text editor". Multiline text works like an open document with formatting, so click-to-copy of the whole field is off by default: you can select and copy parts of the text. You can turn click-to-copy on in the field settings, with the gear, when you need it. The editor is on by default. With the editor off, the field stays a plain text box and Markdown marks stay visible as typed. |

The in-field generator: length 4-128, sets "A-Z", "a-z", "0-9", "!@#$%^&*", "Strength:", "Crack time:", "Regenerate", "Insert", "Cancel".

Copying a field on the card is "Copy". Secrets are not included in list search.

Leaving a new item without saving asks "Leave without saving?" - "Any data you entered will be lost." Button "Continue".

:::tip
URL autofill modes live in the field gear menu. They decide whether the extension fills the password on the whole site or only on this address.
:::

## Next steps

- [Categories and templates](./categories.md)
- [Item actions](./actions.md)
- [Browser extension](../apps/extension.md)
- [Item settings](../workspace/index.md#items)

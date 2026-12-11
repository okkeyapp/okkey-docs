---
title: Browser extension
sidebar_position: 2
plans: [free, enterprise]
---

# Browser extension

The extension fills the login and password on a site while the vault is unlocked. It is named "Okkey" and works in Chromium (Chrome, Edge, Opera, Yandex) and in Firefox.

## Install from Chrome Web Store

The recommended way is to install the extension from the [Chrome Web Store](https://chromewebstore.google.com/detail/okkey/nfpenbabhggobikelncliiidopdfomnj).

1. Open the [extension page in the Chrome Web Store](https://chromewebstore.google.com/detail/okkey/nfpenbabhggobikelncliiidopdfomnj).
2. Click "Add to Chrome".
3. Confirm the install.
4. Pin the extension to the browser toolbar.
5. Connect the extension to your Okkey server as described under Sign-in below.

"Change server" is in the extension. Language switches here and in the web app.

## Sign-in

1. In the extension window, enter the address of your Okkey.
2. Sign-in opens the web app and returns the session to the extension.
3. A new device waits for confirmation on a device you already trust.
4. "Unlock" asks for the master password. If a PIN is on for this device, the 6-digit PIN is asked first.

"Log out" and "Change server" clear the extension session and keep only the last server address.

Sign-in screens have a "Language" switch. In the account menu the item is "Language: …".

## Extension window

After unlock, search, "Lock", and "Create item" are available. Editing an item opens the web app: "Edit in web".

The menu has the workspace switch, vaults, folders, and sign-out. The "Folder settings" button opens the "Folders" window: create, edit, order, and nesting. See [Folders](../items/folders.md).

"Archive" and "Delete" run inside the extension. After archive the extension shows "Moved to archive". After delete it shows "Deleted". "Delete permanently" and "Empty trash" exist only in the web app.

## No server connection {#offline}

If after unlock there is no connection to the server and saved data is available, the extension shows the banner "No connection to the server. Showing saved data." "Create item" and other actions that need the server are disabled. The hint is "A server connection is required for this action." Vault icons match the online view.

If there is no saved data, the header is "Offline", and the text is "No connection to the server".

When the server is back, the banner goes away and the actions work again without unlocking again. Master password unlock still needs a server connection. If the session is no longer valid, the extension asks you to sign in again.

## Device settings

"Device settings" in the extension menu. The settings apply in this browser. The sections match the web app: "Personalization", "Security", "Unlock". The values match the [devices page](../account/devices.md).

### Personalization

| Setting | Values |
| --- | --- |
| "Theme" | "Light", "Dark", "System". |
| "Accent color" | Accent palette. |
| "Accent tint" | "Tint neutral surfaces with the selected accent." |

### Security

| Setting | What it does | Values |
| --- | --- | --- |
| "Device idle timeout" | After a pause the vault locks. | 60, 300, 900, 1800, 3600, or 14400 seconds. |
| "Lock vault when the device locks" | The vault locks when the device sleeps. | A switch. |
| "Clear clipboard" | A copied password is cleared from the clipboard. | "Never", 10, 30, 60, 120, or 300 seconds. |
| "HTTP basic authentication" | When a site shows the browser's own username and password window (not a form on the page), Okkey can offer a matching login. This setting exists only in the extension, not in the web app. | Off by default. |

#### HTTP basic authentication

"HTTP basic authentication" - when a site shows the browser's own username and password window (not a form on the page), Okkey can offer a matching login. This setting exists only in the extension, not in the web app. It is off by default: the extension stays out of the way, and the browser shows its own dialog.

When it is on, "Sign in with a saved login?" with the site address and the matching item opens only when there is a matching saved login for the site (same scheme, host, and port). Without a matching login, the browser shows its usual prompt. The password is sent only after "Use this login". "Not now", closing the window, or no response for about a minute and a half leaves the browser's own dialog; the secret is not filled. The match is the scheme, host, and port: http does not match https, and a different port does not match. On http, "Unencrypted connection" appears first; without a second confirmation ("Send password anyway") the secret is not sent. There is no "always for this site" option.

### Unlock

| Setting | What it does |
| --- | --- |
| "Biometric unlock" | Opens the vault with the device biometrics. Needs a passkey or authenticator that supports the PRF extension. If the device or browser does not support PRF, biometrics cannot be turned on: "This device or browser does not support biometric unlock with the required authenticator extension. Use a PIN or master password instead". PIN and master password still work. Button "Set up biometrics", then "Reconfigure biometrics". |
| "PIN code" | 6 digits. Window "Set PIN code": entry, "Confirm PIN", "Save". The code is stored only on this device. |

After this update, biometrics set up earlier is turned off. Set it up again.

When the locked popup opens (and after "Lock"), the extension asks for biometrics once: "Waiting for biometrics…". If you cancel confirmation or biometrics fail, the vault stays locked; "PIN code" and "Master password" are available. Retry with "Use biometrics".

## Save a login

On a site the extension offers to save the login you typed.

| Window | Button |
| --- | --- |
| "Save this login?" | "Save". The window offers to store the username and password for this site. |
| "Update account" | "Update", when an item for the site already exists. |

If the vault is locked, the extension asks "Unlock the vault to save this login". Button "Unlock".

## Generator

The three generators match [Tools](../tools/generator.md): "Password", "Passphrase", "Username". They work in the extension window and on the website page, on a login or password field. On the website page the username generator is labeled "Username generator".

## Autofill

On a page, the extension fills values from a matching item while the vault is unlocked. For the "Login / Password" category this is the username and password on the sign-in form, and the one-time code on the code step, including a sign-in that spans several steps or a one-time code split across several boxes. On registration and password-change forms the extension offers "Personal data" and the password generator instead. After filling a sign-in form, the extension submits it. Hidden fields and fields on another site's page are not filled.

The same suggestions also work for other categories, including "Credit card", "Personal data", "Passport", "Bank account", "Database", "Loyalty card", "Vehicle", and "Travel booking". The list offers only items of the matching category: usernames and passwords are not filled into these fields. "Loyalty card", "Vehicle", and "Travel booking" have no "Website URL" field, so they are offered on any page where the extension recognizes that kind of form. The "notes" field is not filled. After filling these three categories, the form is not submitted.

The "Website URL" field has three modes:

- "Fill on entire site"
- "Fill only on this URL"
- "No autofill"

If the vault is locked, the page has "Unlock". Copying a login or password on a site that is not among the item's addresses asks for confirmation: "Unfamiliar URL".

## Next steps

- [Tools](../tools/index.md)
- [Folders](../items/folders.md)
- [Devices](../account/devices.md)
- [Item actions](../items/actions.md)

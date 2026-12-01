---
title: First-time setup
sidebar_position: 1
plans: [free, enterprise]
---

# First-time setup

On self-hosted, until setup is finished, open `/setup`. The screen title is "First-run setup".

The one-time setup code is printed by the installer. If you do not have it, check the API logs. Enter the code in one line in the "Setup code" field and choose "Continue".

After 10 wrong attempts the code is blocked. Restart the API service to unblock it. On a normal install the same installer code works again after the restart: its hash is kept in the `.env` file. A new code appears in the API logs only if that hash is missing from `.env`.

## Wizard steps

1. "Mail". Choose a provider template or enter SMTP by hand. "Send test email" checks the server and activates mail. You can skip mail with "Skip for now". Later: "Settings", "Mail". See [Email](../install/email.md).
2. "Server". Field "Public app URL" - the public base URL used in email links. The same address is needed for invitations and the license.
3. "Workspace". Workspace name, optional logo or color, "Owner email", "First name", "Last name (optional)". Optionally "Invite members (optional)" - addresses are entered as tags. Button "Continue".
4. "Master password". Fields "Master password" and "Repeat master password". The password is at least 12 characters, and the two passwords must match. Button "Register".
5. "Recovery key". You can "Copy" the key or "Download PDF". Then "Finish setup".

:::warning
Save the recovery key before "Finish setup". After that the screen will not show it again, and the server cannot restore the key.
:::

If device registration fails, the screen shows an error and the button "Try again". Answers from earlier wizard steps stay available while the tab stays open.

After "Finish setup", "Vault is locked" opens. Field "Master password", button "Unlock". The items list does not open on its own - unlock the vault first.

This step creates a workspace with the name you chose and a "Personal vault". A second workspace cannot be created. This install's plan is Free. An Okkey employee sets up Enterprise. See [Plans](../plans.md). New people join only by invitation.

Signing in again on this device opens the same "Vault is locked" screen. The account menu has "My settings", "Device settings", and "Log out". Language switches in the header. "Change server" is in the extension.

Once an account exists and mail is active, sign-in with the same address uses a one-time code. Until mail has passed a test message, the master password opens after the email address. The confirmation code is in the worker logs. See [Email](../install/email.md).

## Tips

In the sidebar, between "Documentation" and the account menu, there is a "Tips" block. The "Previous tip" and "Next tip" arrows move through unfinished steps. "Dismiss tips" hides the block for this user in this browser.

The tips are:

- "Set up a PIN" - opens "Unlock". See [Unlock](../account/unlock.md).
- "Enable two-factor authentication" - opens "2FA authentication". See [Two-factor authentication](../account/two-factor.md).
- "Lock the vault when the device locks" - opens "Security". See [Unlock](../account/unlock.md).
- "Configure server email" - owner only, self-host only, and only while mail is inactive; opens "Mail". See [Email](../install/email.md).

A completed tip disappears. PIN and vault lock are per-device settings, so the tips can show again in another browser.

## Next steps

- [Settings](../account/index.md)
- [Vaults](../workspace/vaults.md)
- [Items](../items/index.md)
- [Browser extension](../apps/extension.md)

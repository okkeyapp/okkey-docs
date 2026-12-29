---
title: About
sidebar_position: 1
slug: /
plans: [free, enterprise]
---

# About

Okkey is a password manager you install yourself. Items are encrypted on your device. The server stores ciphertext and cannot read the vaults.

These pages are about self-hosted Okkey. You install it yourself and get the Free plan. An Okkey employee sets up Enterprise. See [Plans](./plans.md).

:::note
This is the v1.0 docs line. It currently covers release [1.0.0-beta.5](https://github.com/okkeyapp/okkey/releases/tag/v1.0.0-beta.5). Later 1.0.x betas and patches update these same pages.
:::

Clients: web, mobile app, desktop, and a browser extension. The open source is in [okkeyapp/okkey](https://github.com/okkeyapp/okkey).

## Public demo

Try Okkey in the web app without registering or installing anything: [https://demo.okkey.io/](https://demo.okkey.io/). On the sign-in page, the shared test account's email and master password are already filled in - click Sign in.

Demo data resets to its initial state every hour, including uploaded files. Do not store real passwords or sensitive data there.

In the demo, changing email or master password, enabling 2FA, revoking devices, configuring SMTP, changing the max file size, and running system updates are disabled.

## How the product is put together

- **User** - an account.
- **Device** - a trusted sign-in device. A new device must be confirmed explicitly.
- **Workspace** - a group of vaults and members. On self-hosted, an owner has one workspace: invited people join it, and there are no separate personal workspaces.
- **Vault** - a container of items with its own key.
- **Item** - a login, a card, a note, and other categories.
- **Folder** - your own grouping of items. Only the folder owner sees it.
- **Capsule** - an encrypted share of text, a file, or an item by link.

The sidebar has "All items", "Capsules", "Monitoring", "Tools", "Settings", and the "Vaults" and "Folders" sections.

Free includes capsules, including a file, files in items, built-in roles and profiles, the recovery key, one shared vault, 10 additional members, the generator, import, and export, and Monitoring. On Enterprise, shared vaults have no limit, and the number of additional members is as specified in the license. Trusted devices and contacts, custom roles and profiles, and advanced capsule settings are added. The comparison is on [Plans](./plans.md).

## Main properties

| Property | What it means |
| --- | --- |
| [Q-Day ready](./security/qday.md) | New items use hybrid encryption: a classical scheme and a post-quantum one. |
| [Protection](./security/keys.md) | The vault key is assembled from three shares. The server does not store the whole key and does not see item plaintext. |
| [Zero-knowledge](./security/zero-knowledge.md) | Encryption and decryption run on your device. |
| [Open source encryption](./security/open-source.md) | The encryption is published in the public Okkey repository. |

## Plan badges

Every page shows which plans include what that page describes. The comparison is on [Plans](./plans.md).

## Next steps

- [Public demo](https://demo.okkey.io/)
- [Plans](./plans.md)
- [Self-hosted install](./install/index.md)
- [Administration](./admin/index.md)
- [Features](./security/index.md)
- [First-time setup](./getting-started/first-setup.md)
- [Account](./account/index.md)

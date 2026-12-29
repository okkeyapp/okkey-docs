---
title: Enterprise
sidebar_position: 6
plans: [free, enterprise]
---

# Enterprise

Enterprise is self-hosted Okkey with a larger set of features. You install it yourself, using [Install steps](./free.md). An Okkey employee turns the plan on after that.

This is a beta. There has been no independent security audit yet.

## What the plan adds

The numbers and the full list are on [Plans](../plans.md). In short, Enterprise differs from Free like this:

| Feature | Enterprise |
| --- | --- |
| Additional members | as specified in the license |
| Shared vaults | no limit |
| Custom roles and profiles | yes |
| Trusted devices and trusted contacts | yes |
| Advanced capsule settings: expiry, password and attempt limit, members-only access, owner approval | yes |

Capsules, files in items, built-in roles and profiles, the recovery key, the generator, import, and export are also on Free. Self-hosted has no storage ceiling on Free already.

The card in Change plan lists "Unlimited storage" among its lines. Compare features with the table on [Plans](../plans.md).

## How to request it

1. Open "Settings", "Change plan". "Send a request" opens "License request". The window says: "The Okkey team will get in touch about a self-hosted license."
2. Fill in "Reply email" and "Number of workspace members". Choose "Send".

The message goes to `OKKEY_SALES_EMAIL` from `.env`. You set that address during [install](./free.md). Okkey accepts at most 3 requests from one workspace in a rolling 24 hours. The error texts are on [Change plan](../workspace/plan.md).

## License file

An Okkey employee turns on Enterprise. They issue a license file for your server: the workspace owner copies the instance fingerprint in "Settings", "Change plan" and sends it to the Okkey team.

Only the workspace owner installs the file or token, in the same "Change plan" section. The plan page has two tabs: "File" (drop a license file or browse; accepted .lic, .jwt, .txt, .json) and "JSON" (paste the license token or JSON with a `token` field), then click "Install license". After install, the plan in the sidebar updates without reloading the page. The check runs on your server; day-to-day work does not need a constant connection to the license portal.

"Public app URL" (set on the "Server" step of the first-run wizard or in "Settings", "Mail", the same value as `PUBLIC_APP_URL`) must match the address the license was issued for. A license is not issued or accepted for `localhost`.

Renewal is a new license, installed again by the owner. 30, 7, and 1 day before the subscription ends, the workspace owner sees an "Enterprise updates" banner with the updates end date in the web app. The 30, 7, and 1 day reminder emails go to the owner through the same verified mail configured in the setup wizard and in Settings, Mail - the same path as one-time codes and invitations. While mail is inactive, only the banner remains.

Enterprise features turn on after the owner installs a valid license that has not expired. Without a license, or if it is not accepted, Free plan limits apply and those features stay off. After an Okkey employee has already connected the plan, the owner sees the "Enterprise license" title in Change plan, the instance fingerprint, and can install a license even when there is none yet. What happens after the subscription ends is under [When the license ends](#when-the-license-ends).

Screen details are on [Change plan](../workspace/plan.md).

## Updates

Okkey images are updated the same way as on Free. The steps are on [Upgrade](../admin/upgrade.md). Online Enterprise updates arrive until the updates end date shown in Change plan: set `OKKEY_LICENSE_KEY` in `.env` (passed to `api` and `update-agent`); the feed and images go through `license.okkey.io`. Then use the separate [online feed](../admin/upgrade.md#update-feeds), [Compose](../admin/upgrade.md#steps), or an offline package. For a closed network, see [isolated mode](../admin/upgrade.md#isolated-mode).

Anyone who is signed in sees the version at the bottom of the sidebar. "System update" opens from it. The "Enterprise" row is present when the module is installed: the window shows the version and a short SHA when the install reports one. Details for the window and the core and Enterprise feeds are on [Upgrade](../admin/upgrade.md#the-window-in-the-app).

## When the license ends

To turn on Enterprise, you need a valid license that has not expired. You pay once for a self-hosted license. The date when Enterprise updates end is shown in the web app: Settings, Change plan. For previously issued licenses, this date is the license end date, and you do not need a new license.

Once turned on, Enterprise remains available permanently. Enterprise updates arrive until the license end date and stop after that date. All Enterprise features remain available. The only limit is the number of members specified in the license.

Okkey core updates are always available, regardless of the Enterprise updates subscription.

You can upload a license again in Change plan, the same way as the first time.

The same text is on [Plans](../plans.md#when-the-enterprise-license-ends).

## How to check

1. On an install that is Free only, Change plan shows the "Enterprise" card and "Send a request".
2. After an Okkey employee has connected Enterprise, but before a valid license (or if the license is not accepted), the owner sees the "Enterprise license" title in Change plan and the status "No signed license yet. Enterprise modules stay off until a verified license token is installed." or "Signed license is invalid - Enterprise modules stay off until a valid token is installed." Then the instance fingerprint, the hint "Copy the fingerprint and paste it on the license portal to issue a token. Then upload the license file below.", the "Copy fingerprint" button, the "File" and "JSON" tabs, and "Install license". Enterprise features are still off, Free plan limits apply.
3. If the subscription has ended: Enterprise features and the paid number of members remain with no time limit; data and members stay unchanged. Enterprise updates no longer arrive, Okkey core updates do.
4. After a license is installed: Change plan shows "Signed license is active. Enterprise features on this build work indefinitely." and the title "Current plan: Enterprise"; the plan updates without reloading the page.

## Next steps

- [Plans](../plans.md)
- [Change plan](../workspace/plan.md)
- [Install steps](./free.md)
- [Upgrade](../admin/upgrade.md)
- [Monitoring](../monitoring.md)

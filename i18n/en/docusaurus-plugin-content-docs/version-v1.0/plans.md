---
title: Plans
sidebar_position: 4
plans: [free, enterprise]
---

# Plans

Self-hosted Okkey has two plans: Free and Enterprise. You install Okkey yourself, and that install runs on Free. An Okkey employee turns on Enterprise. To get Enterprise, write to the Okkey team from [Change plan](./workspace/plan.md).

On self-hosted, an owner has one workspace. That is true on Free and on Enterprise. Invited people join that same workspace. They do not get a separate personal workspace. If someone is removed, they can no longer sign in to this server.

## What's included

The numbers below come from the self-hosted plan matrix. The personal vault does not count toward the shared-vault limit. The owner does not count toward the member limit.

| Capability | Free | Enterprise |
| --- | --- | --- |
| Capsules, including a file | yes | yes |
| Files in items | yes | yes |
| Capsule view limit from workspace settings | yes | yes |
| Advanced capsule settings: expiry, a password and attempt count, members only, owner approval | no | yes |
| Built-in roles ("Owner", "Admin", "User") and profiles ("Simple", "Extended") | yes | yes |
| Custom roles and profiles | no | yes |
| Recovery key | yes | yes |
| Trusted devices and trusted contacts | no | yes |
| Shared vaults | 1 | no limit |
| Additional members | 10 | no limit |
| Generator, import, and export | yes | yes |
| Monitoring | no | yes |
| Storage ceiling | no | no |

The Enterprise card in Change plan also lists "Unlimited storage". Self-hosted already has no storage ceiling on Free. Use the table above for what each plan includes.

## When the Enterprise license ends {#when-the-enterprise-license-ends}

The license is paid once: after the subscription ends, all Enterprise features keep working with no time limit. Nothing becomes read-only; data and members stay as they are.

While the subscription is active, you receive updates of the Enterprise features. Enterprise versions released after the subscription ended do not turn on Enterprise features; the version you already have keeps working. To keep Enterprise features when updating, stay on the last Enterprise version released during the subscription, or renew and then update further.

Okkey core updates (the free part) always keep working.

30, 7, and 1 day before the subscription ends, the workspace owner sees an "Enterprise updates" banner with the updates end date in the web app. The 30, 7, and 1 day reminder emails go to the owner through the same verified mail configured in the setup wizard and in Settings, Mail - the same path as one-time codes and invitations. The owner renews with a new license - see [Change plan](./workspace/plan.md) and [Enterprise](./install/enterprise.md).

## How to check

1. On Free the sidebar has no "Monitoring". In Settings, Vaults you can create one shared vault. A second one is not saved.
2. In Members an invite goes through while additional members and live invites stay within 10.
3. Roles and Profiles show the built-in rows. The custom roles and profiles block says the feature is not available on the current plan.
4. In My settings, Recovery there is "Recovery key". "Trusted devices" and "Trusted contacts" cannot be turned on on Free.

## Next steps

- [Change plan](./workspace/plan.md)
- [Members](./workspace/members.md)
- [Vaults](./workspace/vaults.md)
- [Capsules](./capsules.md)
- [Monitoring](./monitoring.md)
- [Recovery](./account/recovery.md)
- [Enterprise](./install/enterprise.md)
- [Upgrade](./admin/upgrade.md)

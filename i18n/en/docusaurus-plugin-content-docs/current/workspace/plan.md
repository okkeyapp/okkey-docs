---
title: Change plan
sidebar_position: 6
plans: [free, enterprise]
---

# Change plan

The "Change plan" section in Settings depends on whether an Okkey employee has connected Enterprise and whether a valid license is in place.

On an install that is Free only, the block title is "Current plan: Free". Under it: "You have access to all basic Okkey features." Next to it is the "Enterprise" card. The text is "All available features for teams and enterprises". The card lines are "Unlimited members", "Unlimited shared vaults", "Unlimited storage", "Custom roles", "Custom profiles", and "And more....". What actually differs from Free is on [Plans](../plans.md).

After an Okkey employee has connected Enterprise, but before a valid license (or if the license is not accepted), the owner sees a single "Enterprise license" title and the status "No signed license yet. Enterprise modules stay off until a verified license token is installed." or "Signed license is invalid - Enterprise modules stay off until a valid token is installed." Then the instance fingerprint, the hint "Copy the fingerprint and paste it on the license portal to issue a token. Then upload the license file below.", the "Copy fingerprint" button, the "File" and "JSON" tabs, and "Install license". Enterprise features stay off, and Free plan limits apply. There is no "Send a request" card on this screen.

Once turned on, Enterprise remains available permanently. Enterprise updates arrive until the license end date and stop after that date. All Enterprise features remain available. The only limit is the number of members specified in the license. More detail is on [Plans](../plans.md#when-the-enterprise-license-ends) and [Enterprise](../install/enterprise.md#when-the-license-ends).

After a valid license is installed, the title is "Current plan: Enterprise". Under it: "You have access to all Okkey features for teams and enterprises". The status is "Signed license is active. Enterprise features on this build work indefinitely." Enterprise features are on. The plan in the sidebar updates without reloading the page.

The section is visible when the role allows the "Billing" row. Built-in "Owner" and "Admin" have it. "User" cannot open workspace settings. The request button works when the role allows changes on that row.

## Request to the Okkey team

1. Click "Send a request". The "License request" window opens. The text is "The Okkey team will get in touch about a self-hosted license."
2. Fill in "Reply email" and "Number of workspace members". The number is a whole number, at least 1. "Send" stays disabled until the email contains "@" and the number is set. "Cancel" closes the window.
3. Click "Send". While the request is still to be sent, the card status is "Submit a connection request". After it is sent: "Connection request submitted" and the date. The button becomes "Send again".

If mail is inactive, "Send" does not send a message from the server. The mail program opens with a prepared message to `OKKEY_SALES_EMAIL`. The card still shows the request as submitted. How to turn mail on is on [Email](../install/email.md).

Okkey accepts at most 3 requests for one workspace in a rolling 24 hours. When the limit is reached, the window closes at once and the card shows "Limit of 3 license requests in 24 hours reached. You can send again at {'{when}'} (about {'{hours}'} h)." The button stays disabled until then.

A bad email in the window shows "Enter a valid email." If sending fails: "Could not send the request. Try again later."

## License file

After an Okkey employee has connected Enterprise, only the workspace owner sees the "Enterprise license" panel: the instance fingerprint, the hint "Copy the fingerprint and paste it on the license portal to issue a token. Then upload the license file below.", the "Copy fingerprint" button, and license install. The plan page has two tabs: "File" (drop a license file or browse; accepted .lic, .jwt, .txt, .json) and "JSON" (paste the license token or JSON with a `token` field), then click "Install license". After install, the plan in the sidebar updates without reloading the page. Admins and regular members do not get this block. The panel is available before a license is installed and when the license is invalid or the subscription has ended. Without a license, or if it is not accepted, Enterprise features stay off and Free plan limits apply. After the subscription ends, Enterprise features keep working with no time limit. To turn on Enterprise, you need a valid license that has not expired. You can upload a license again the same way as the first time.

Panel status texts: no license - "No signed license yet. Enterprise modules stay off until a verified license token is installed."; invalid license - "Signed license is invalid - Enterprise modules stay off until a valid token is installed."; active subscription - "Signed license is active. Enterprise features on this build work indefinitely."; subscription ended - "Updates period ended - this Enterprise build keeps working indefinitely. Your data is intact." The same panel shows the updates end date: "Enterprise updates available until {'{date}'}"

The license is checked on your server; day-to-day work does not need internet access to the license portal. Success: "License accepted." Failure: "License rejected ({'{reason}'})."

Renewal is a new license, installed again by the owner. 30, 7, and 1 day before the subscription ends, the owner sees an "Enterprise updates" banner with the updates end date in the web app. The 30, 7, and 1 day reminder emails go to the owner through the same verified mail configured in the setup wizard and in Settings, Mail. How to get the license and which public address you need are on [Enterprise](../install/enterprise.md).

## How to check

1. Sign in as the owner on an install that is Free only. Settings, Change plan shows "Current plan: Free" and the "Enterprise" card with "Send a request".
2. Sign in as a member with the "User" role. There is no "Settings" item.
3. Send a request with a working email and a member count. The card shows the sent time and "Send again".
4. After an Okkey employee has connected Enterprise, but before a valid license, sign in as the owner: Change plan shows "Enterprise license", the no-license or invalid-license status, the fingerprint, the license portal hint, "Copy fingerprint", the "File" and "JSON" tabs, and "Install license". Enterprise features are still off, and Free plan limits apply. An admin who is not the owner does not see the fingerprint and install block.
5. When the subscription has ended: Enterprise features and the paid number of members remain with no time limit; data and members stay unchanged.
6. After a license is installed: "Signed license is active. Enterprise features on this build work indefinitely." and "Current plan: Enterprise"; Enterprise features are on; the plan in the sidebar updates without reloading the page.

## Next steps

- [Plans](../plans.md)
- [Members](./members.md)
- [Roles](./roles.md)

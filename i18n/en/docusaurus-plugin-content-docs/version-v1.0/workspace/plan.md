---
title: Change plan
sidebar_position: 6
plans: [free, enterprise]
---

# Change plan

The "Change plan" section in Settings depends on whether an Okkey employee has connected Enterprise and whether a valid license file is in place.

On an install that is Free only, the block title is "Current plan: Free". Under it: "You have access to all basic Okkey features." Next to it is the "Enterprise" card. The text is "All available features for teams and enterprises". The card lines are "Unlimited members", "Unlimited shared vaults", "Unlimited storage", "Custom roles", "Custom profiles", and "And more....". What actually differs from Free is on [Plans](../plans.md).

After an Okkey employee has connected Enterprise, but before a valid license file (or if the file is not accepted), the owner sees a single "Enterprise license" title and the status "No signed license yet. Enterprise modules stay off until a verified license token is installed." or "Signed license is invalid - Enterprise modules stay off until a valid token is installed." Then the instance fingerprint, the hint "Copy the fingerprint and paste it on the license portal to issue a token. Then upload the license file below.", and the buttons "Copy fingerprint" and "Upload license file". Enterprise features stay off, and Free plan limits apply. There is no "Send a request" card on this screen.

If the license has expired, the same block shows the "Enterprise license" title and the status "Signed license has expired - Enterprise create and edit are soft-locked. Existing data stays readable and deletable." You cannot create or change Enterprise features; you can still view and delete. "Monitoring" stays in the sidebar.

After a valid file is uploaded, the title is "Current plan: Enterprise". Under it: "You have access to all Okkey features for teams and enterprises". The status is "Signed license is active." Enterprise features are on.

The section is visible when the role allows the "Billing" row. Built-in "Owner" and "Admin" have it. "User" cannot open workspace settings. The request button works when the role allows changes on that row.

## Request to the Okkey team

1. Click "Send a request". The "License request" window opens. The text is "The Okkey team will get in touch about a self-hosted license."
2. Fill in "Reply email" and "Number of workspace members". The number is a whole number, at least 1. "Send" stays disabled until the email contains "@" and the number is set. "Cancel" closes the window.
3. Click "Send". While the request is still to be sent, the card status is "Submit a connection request". After it is sent: "Connection request submitted" and the date. The button becomes "Send again".

If mail is inactive, "Send" does not send a message from the server. The mail program opens with a prepared message to `OKKEY_SALES_EMAIL`. The card still shows the request as submitted. How to turn mail on is on [Email](../install/email.md).

Okkey accepts at most 3 requests for one workspace in a rolling 24 hours. When the limit is reached, the window closes at once and the card shows "Limit of 3 license requests in 24 hours reached. You can send again at {'{when}'} (about {'{hours}'} h)." The button stays disabled until then.

A bad email in the window shows "Enter a valid email." If sending fails: "Could not send the request. Try again later."

## License file

After an Okkey employee has connected Enterprise, only the workspace owner sees the "Enterprise license" panel: the instance fingerprint, the hint "Copy the fingerprint and paste it on the license portal to issue a token. Then upload the license file below.", the "Copy fingerprint" button, and "Upload license file". Admins and regular members do not get this block. The panel is available before a file is uploaded and when the file is invalid or expired. Without a file, or if the file is not accepted, Enterprise features stay off and Free plan limits apply. If the license has expired, you cannot create or change Enterprise features; you can still view and delete. Enterprise features turn on only with a valid file.

Panel status texts: no file - "No signed license yet. Enterprise modules stay off until a verified license token is installed."; invalid file - "Signed license is invalid - Enterprise modules stay off until a valid token is installed."; expired - "Signed license has expired - Enterprise create and edit are soft-locked. Existing data stays readable and deletable."; active - "Signed license is active."

The file is checked on your server; day-to-day work does not need internet access to the license portal. Success: "License accepted." Failure: "License rejected ({'{reason}'})." When the license is about to expire, the text is: "License expires in {'{days}'} day(s). Renew with a new offline license file."

Renewal is a new file, uploaded again by the owner. How to get the file and which public address you need are on [Enterprise](../install/enterprise.md).

## How to check

1. Sign in as the owner on an install that is Free only. Settings, Change plan shows "Current plan: Free" and the "Enterprise" card with "Send a request".
2. Sign in as a member with the "User" role. There is no "Settings" item.
3. Send a request with a working email and a member count. The card shows the sent time and "Send again".
4. After an Okkey employee has connected Enterprise, but before a valid file, sign in as the owner: Change plan shows "Enterprise license", the no-file or invalid-file status, the fingerprint, the license portal hint, "Copy fingerprint", and "Upload license file". Enterprise features are still off, and Free plan limits apply. An admin who is not the owner does not see the fingerprint and upload block.
5. When the license has expired: the expired status; you cannot create or change Enterprise features; you can still view and delete.
6. After a valid file is uploaded: "Signed license is active." and "Current plan: Enterprise"; Enterprise features are on.

## Next steps

- [Plans](../plans.md)
- [Members](./members.md)
- [Roles](./roles.md)

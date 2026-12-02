---
title: Item actions
sidebar_position: 4
plans: [free, enterprise]
---

# Item actions

The row menu is labeled "Item actions". Use it to edit, copy, archive, and delete an item. On the card, some of the same commands are buttons, and the rest sit under "more". What is visible depends on the profile and on whether the item is archived or in the trash.

Profile functions that turn commands on:

| Profile function | Command |
| --- | --- |
| permission to edit the item | "Edit" |
| "Copy record" | "Copy" |
| "Add to favorites" | "Add to favorites" / "Remove from favorites" |
| "Create capsules" | "Create capsule" |
| "Move to archive" | "Archive" / "Unarchive" |
| permission to delete | "Delete" / "Restore" / "Delete permanently" |

"Select" is always in the row menu and turns selection mode on. In selection mode, rows have circles, a counter "\{count\} item" / "\{count\} items" sits at the top, plus "Actions" and "Cancel selection". In bulk you can add to favorites, remove from favorites, archive, unarchive, delete, restore, and delete permanently - only for rows where the profile allows it.

## When a command is present

While the item is not archived and not deleted, edit, copy, favorite, and capsule are shown when the profile allows them. "Edit" on the card is disabled if the item is archived or deleted.

Archive and delete hide those commands: an archived item has no favorite and no capsule, and the trash has no archive either. An archived item keeps "Unarchive". A deleted item keeps "Restore" and "Delete permanently".

Archiving clears the favorite. Deleting clears the favorite and the archive flag and closes the open card. Regular "Delete" is not immediate: the "Delete item" / "Delete items" window says the item will be moved to "Recently deleted" for the number of days from [retention settings](../workspace/index.md#items), then permanently deleted. The confirm button is "Delete". Items in the trash are automatically deleted according to "Deleted items retention" (default 30 days).

While retention has not expired, in the web app an item in "Recently deleted" can be restored or deleted permanently: one row, several selected rows, or every allowed item via "Empty trash". "Delete permanently" and "Empty trash" appear only with delete permission. "Empty trash" appears at the bottom of the list in the "Recently deleted" filter when there is at least one such item you can restore or delete, and is hidden in selection mode.

Confirmation for one item: title "Delete permanently?", text "This item will be permanently deleted. This action cannot be undone.", button "Delete permanently". For several selected items the text is "The selected items will be permanently deleted. This action cannot be undone." For "Empty trash": title "Empty trash?", text "All items in Recently deleted that you can restore will be permanently deleted. This action cannot be undone.", button "Empty trash". After confirmation the item disappears on all devices, attachments are removed too, and it cannot be recovered. On a network error the dialog stays open with "Could not permanently delete. Check your connection and try again."

"Copy" opens a new item of the same category with the source data. "Create capsule" opens a capsule already bound to the item. "Edit" opens the same card in edit mode.

The "Deletion" zone can ask for the master password, PIN, or biometrics again if you turned that on in [master password](../account/profile.md#master-password). The same applies to regular delete and to permanent delete.

In the extension, "Archive" and "Delete" run inside the extension. Editing an item opens the web app. "Delete permanently" and "Empty trash" exist only in the web app.

:::note
Regular "Delete" moves the item to "Recently deleted". Auto-cleanup length is set in workspace settings. Until that period ends, you can restore the item or delete it permanently in the web app.
:::

## Next steps

- [Item lists](./lists.md)
- [Item settings](../workspace/index.md#items)
- [Capsules](../capsules.md)

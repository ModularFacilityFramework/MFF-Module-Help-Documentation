---
title: Equipment
audience: all
updated: 18/12/2026
---

The instrument register. Each item is one card.

## The cards {#cards}
A card shows the item's picture (an empty grey space if it has none), its name and status, and the names of the equipment groups that use it. Groups that have been archived are not shown. **Order by** above the cards picks the detail to sort by, with **Ascending** and **Descending**. Lab remembers your choice.

## Which equipment you see {#yours}
Facility staff, facility managers, administrators, developers and anyone who can add or change equipment see all of it. If you can only look at this page, you see only the equipment of the equipment groups you are in. If something you use is missing, ask facility staff.

## Booking required {#booking}
With write access, each card has a **Booking required** tick box. Tick it and every equipment group that uses the item asks for a booking. The setting is kept in the equipment groups, and they record who changed it. Untick it to stop asking. An item that no equipment group uses shows **Not in an equipment group** instead of the tick box. With read access you cannot change it: a card that needs a booking shows a **Booking required** label.

Needs MFF-core 0.1.394 or later. On an older core nothing about booking is shown.

## Make an item unavailable {#unavailable}
With write access, **Make unavailable** opens a small window. Fill in:

- **Start** and **End**: day, month, year and time (dd/MM/yyyy HH:mm).
- **Reason**: Maintenance, Training, Malfunctioning, Calibration, Repair or Other.
- **Note**: optional, up to 500 characters. It is required when the reason is Other.

**Save** makes it so that nobody can book the item in that period. Bookings keeps the item. Bookings that were already inside the period are not deleted: after you save, the window lists them (person, start and end) so you can contact them.

The card then shows **Unavailable: <reason> until <date and time>**, or **Unavailable from <date and time> until <date and time>: <reason>** for a period that has not started. Everyone who can see the item sees this on the card. With write access there is a **Cancel** button beside it that ends the period.

This needs the Bookings module. Without it nothing is shown, and **Save** says Bookings could not be reached.

## With read access {#read-only}
Choose **View** on a card to see all of an item's details, including notes; **Close** shuts them. You can download the manual and SOP. Adding and changing buttons, and Cloud browse, are not shown.

What you may change depends on the access you were given on the Access page. Adding, editing, archiving and deleting items, and attaching or removing files, need write access. With read access you can only look and download.

## Add or edit {#add}
Choose **+ Add equipment**, or **Edit** on a card. Only the name is required. A barcode can belong to one item only. **Save** keeps the changes. **Cancel** closes the form and throws away what you typed. If you open another form instead, what you typed is kept and comes back when you open this one again (a chosen file has to be chosen again).

A form you have not saved is still there if you leave the page or reload.

## The buttons on a card {#actions}
With read access a card has **View** only. With write access it has the buttons below.

- **Edit**: change the item.
- **Copy**: a new item with the same details and "(Copy)" added to the name. The barcode and the files are not copied.
- **Check out**: sets the status to In Use. Lab does not record who or when. To check it back in, edit the item and set the status.
- **Archive**: sets the status to Retired. The item stays in the list.
- **Manual** and **SOP**: download the attached file. They show when the item has one.
- **Delete**: removes the item and its attached files. This cannot be undone. An item that an equipment group uses cannot be deleted: Lab says which group and offers **Mark it as retired** instead.

## Manual and SOP files {#files}
Each item can have one manual and one SOP: PDF, Word, text, JPG or PNG, up to 50 MB. **Download** on the card or in the form saves a copy on your computer.

- **Choose file**: the file is sent when you press **Save**. A chosen file is not kept if you leave the page before saving.
- **Remove**: the file is removed when you press **Save**. **Keep** takes that back.
- A new file replaces the old one.

## Picture {#picture}
Each item can have one picture: a JPG, PNG or WebP photo. It is shown at the top of the card to everyone who can see the item.

- **Choose file**: the picture is sent when you press **Save**. You can also pick one from the cloud files (see below), after you have saved the item.
- **Remove**: takes the picture off the card when you press **Save**. **Keep** takes that back.

## Cloud browse {#cloud}
**Cloud browse** lists a shared folder on the server and attaches a copy of the file you **Select**, at once. It works for the manual, the SOP and the picture. The original stays where it is. Save a new item first. **← Back** goes up a folder, **Close** shuts the list.

## Messages {#messages}
- **That barcode is already used by another item.**: each barcode is used once, across all equipment and tools.
- **This item has been changed since you started editing it.**: someone else saved it. Saving replaces their changes with what is in your form. Cancel and edit again to see theirs.
- **... has not been set up. Ask an administrator.**: files cannot be used until the facility has set up the folder.
- **This item is used by the equipment group …, so it cannot be deleted.**: choose **Mark it as retired**, or have the item taken out of the group first.
- **Your equipment list could not be checked.** or **Lab could not check whether an equipment group uses this item**: try again. If it stays, tell facility staff.

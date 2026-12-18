---
title: Equipment
audience: all
updated: 18/12/2026
---

The instrument register. Each item is one card.

## The cards {#cards}
A card is small. The picture is on the left, about 40 % of the card's width, as tall as the text beside it and shown whole, not cut (an empty grey space if the item has none). The text is beside it. The name is the card's title, larger and bold on its own line. Under it come the room ("Room: ..."), then a line "Computer: <name>" when a Windows computer is linked to the item, then a line "Administrators: Anna, Ben +2" (first names, groups by name, four at most, the rest counted; point at it to see the full list and "Also administrators of <computer>"), then the serial number and maker in small grey text, then the status and the equipment groups that use the item as chips. Groups that have been archived are not shown. **Order by** above the cards picks the detail to sort by, with **Ascending** and **Descending**. Lab remembers your choice.

## Search {#search}
Type any words in the search box above the cards to show only the equipment cards that have them. It looks at the name, room, computer, administrators, serial number, maker, barcode, notes, status, equipment groups, unavailable periods and file names. With text typed, the box shows "3 of 40" (cards shown of all) and has a × button that clears it. Every word you type must be on the card, in any order; capitals and accents are ignored, and dates are searched as dd/MM/yyyy. Your search is kept for next time.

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
Choose **+ Add equipment**, or **Edit** on a card. Only the name is required. Besides the details, the form has three things to set:

- **Room**: choose the room the equipment is in from the list of rooms (managed under Users & Groups, Rooms). Leave it empty if you do not know.
- **Computer**: the Windows computer that belongs to this equipment, chosen from the Windows computers Fleet knows. The link is kept in Fleet (the same one as Fleet, Settings, Edit, Lab equipment), so changing it here changes it there. An item has one computer. If you choose a computer that is on another item, it moves here. If this item already has a computer and you choose another, the new one simply replaces the old one. Choose **No computer** to unlink it. If Fleet cannot be reached, the row says so and is greyed. Needs Fleet 0.1.168 or later.
- **Administrators**: the people and research groups who administer this equipment. Click or drag a name between the two boxes. This is one list kept by the app. If a Windows computer is linked to the equipment, the same people and groups become the administrators of that computer too (as in Users & Groups, Resources, Windows computers). If the computer is off, **Save** says it did not take every change yet. Changing the administrators of an item that has a computer needs an administrator or developer; others get a message. It is saved with the rest of the window; if it fails, the message says the details were saved but the administrators were not changed. Needs core 0.1.412 or later.
- **Equipment groups that use this item**: two boxes. Click or drag a group between them. The members of the groups in the first box may use the item. Saving changes the groups themselves, as on the Equipment groups page. A group can have only one piece of equipment: if a group already has another, **Save** says so and nothing is changed for the groups; change that group on the Equipment groups page first. A copy of an item starts in no group.
- **Booking required**: the same tick box as on the card. It is greyed until the item has a group.

**Save** keeps the details, the groups and Booking required together. If a later part fails, the message says the details were saved and which part was not changed (for the computer: the details were saved but the computer was not changed). A barcode can belong to one item only. The form opens in a popup over the page. **Save** keeps the changes and closes it. **Cancel** or Escape closes it without saving. What you typed is kept if you reload before closing, and comes back when you open the form again (a chosen file has to be chosen again).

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
Each item can have one picture: a JPG, PNG or WebP photo. It is shown on the card, on the left, to everyone who can see the item.

- **Choose file**: after you choose a JPG, PNG or WebP file, a window shows the picture with a crop frame at the shape of the card picture (4 to 3). Drag the frame to move it, drag a corner to make it bigger or smaller (the shape stays the same), then press **Crop**. With the keyboard: arrows move, Shift makes bigger steps, + and - resize, Enter crops. Touch works too. **Crop** keeps only the part inside the frame, scaled down to at most 800 pixels wide, and the picture is saved as a JPG when you press **Save** on the equipment. **Cancel** (or Escape) in the crop window drops the chosen picture.
- You can also pick one from the cloud files (see below), after you have saved the item. A picture taken from the cloud files is used as it is, without cropping.
- **Remove**: takes the picture off the card when you press **Save**. **Keep** takes that back.

## Cloud browse {#cloud}
**Cloud browse** lists a shared folder on the server and attaches a copy of the file you **Select**, at once. It works for the manual, the SOP and the picture. The original stays where it is. Save a new item first. The list opens as a popup in place of the edit popup, and **Close** returns you to the edit popup. **← Back** goes up a folder.

## Messages {#messages}
- **That barcode is already used by another item.**: each barcode is used once, across all equipment and tools.
- **This item has been changed since you started editing it.**: someone else saved it. Saving replaces their changes with what is in your form. Cancel and edit again to see theirs.
- **... has not been set up. Ask an administrator.**: files cannot be used until the facility has set up the folder.
- **This item is used by the equipment group …, so it cannot be deleted.**: choose **Mark it as retired**, or have the item taken out of the group first.
- **Your equipment list could not be checked.** or **Lab could not check whether an equipment group uses this item**: try again. If it stays, tell facility staff.

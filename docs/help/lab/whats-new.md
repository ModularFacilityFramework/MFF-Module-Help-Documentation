---
title: What's new
audience: all
updated: 23/12/2026
---

## 23/12/2026 (version 0.1.62)
- You can change a CryoEM puck from CryoEM's Storage tab as well as in Lab: its puck number, barcode, kind, status (including checked out) and notes. It follows the same rules as Lab's puck Edit window. The notes are the puck's own Notes, the same as in Lab, and CryoEM shows them below the puck on the shelf.

## 23/12/2026 (version 0.1.61)
- You can also put a grid box in a puck's well, or take it out, from CryoEM's Storage tab. It follows the same rules as Lab's puck Edit window: a grid box can be in one well only, and the history under each puck is kept the same way.

## 23/12/2026 (version 0.1.60)
- A PUCK shelf can be renamed and given more or fewer slots from CryoEM's Storage tab. You cannot give it fewer slots than the highest slot that holds a puck. A puck that is checked out (status In use) cannot be put in a storage slot until it is checked back in.

## 23/12/2026 (version 0.1.59)
- You can add a PUCK shelf from CryoEM's Storage tab (name and number of slots). It also appears in Lab > Tools > PUCK shelves, where its capacity is the number of slots.

## 23/12/2026 (version 0.1.57)
- CryoEM and X-ray PUCKs are now identified by their puck number only; there is no separate name. Pucks that were saved with a name show that name as their number until you edit them.

## 23/12/2026 (version 0.1.56)
- CryoEM can now show where each CryoEM PUCK is stored: PUCK shelves have numbered slots (from the bottom) and each puck can have a note of where it is (for example away at another facility). You set these in CryoEM's Storage tab.

## 20/12/2026 (version 0.1.52)
- CryoEM PUCKs have a kind: MiTeGen Gen 2.0 (12 wells) or Molecular Dimensions (11 wells). The puck is drawn as the real puck with each grid box in its colour; click a box to see it with its grids. This needs the matching MFF-core update.
- X-ray PUCKs show a drawing of the Unipuck (16 positions) in their window, so you can compare with the real puck. It is empty because MFF does not record what is in an X-ray puck.

## 19/12/2026 (version 0.1.51)
- CryoEM PUCKs now show a diagram of the puck seen from above, with the grid box number in each of the 12 positions.

## 19/12/2026 (version 0.1.49)
- CryoEM PUCKs now follow the paper puck form with 12 positions and a history; dry shippers have a Diamond dewar code.

## 18/12/2026 (version 0.1.45)
- An Equipment card shows "Administrators: ..." under the computer, and the Add and Edit equipment window has an **Administrators** section. Choosing another computer for an item that already has one now just replaces it. Needs core 0.1.412.

## 18/12/2026 (version 0.1.44)
- An Equipment card shows "Computer: <name>" under the room when a Windows computer is linked to the item, and it can be searched. The Add and Edit equipment window has a **Computer** row to link or unlink it. The link is the one kept in Fleet. Needs Fleet 0.1.168.

## 18/12/2026 (version 0.1.43)
- The IT tab is gone from Lab; IT is now the Fleet module.

## 18/12/2026 (version 0.1.42)
- On the Equipment cards the name is now the card's title, with the room under it. The room is searchable.
- The Add and Edit equipment window has **Room**, **Equipment groups that use this item** and **Booking required**. **Save** saves the details, the groups and Booking required together. Needs core 0.1.408.

## 18/12/2026 (version 0.1.40)
- On the Equipment cards the picture is bigger: about 40 % of the card's width on the left, as tall as the text beside it, and shown whole (not cut).

## 18/12/2026 (version 0.1.39)
- The search boxes on Equipment, Tools and Chemicals are now core's search box. It shows how many rows match ("3 of 40") and has a × button that clears it. Every word must be in the row, in any order, ignoring capitals and accents; dates are searched as dd/MM/yyyy. Chemicals also search formula, catalogue number, lot, location and notes.

## 18/12/2026 (version 0.1.38)
- Chemicals: **+ Add chemical**, **Edit chemical**, **+ Add bottle** and **Edit bottle** now open in a popup over the page. The steps and their buttons are at the bottom of the popup. **Cancel**, the × and Escape close it without saving; what you typed is kept if you reload before closing.
- Tools: each list (X-ray PUCKs, CryoEM PUCKs, PUCK shelves, Dry shippers) has a **Search** box above it. Your search is kept for next time.

## 18/12/2026 (version 0.1.37)
- Choosing a picture for equipment now opens a crop window: drag the frame to move it, drag a corner to make it bigger or smaller, then press **Crop**. The picture is kept as a JPG, at most 800 pixels wide. **Cancel** or Escape drops the chosen picture. A picture taken from the cloud files is used as it is.

## 18/12/2026 (version 0.1.36)
- Equipment: a search box above the cards shows only the cards that have all the words you type (name, serial number, maker, barcode, notes, status, equipment groups, unavailable periods, file names). Your search is kept for next time.
- **Add equipment** and **Edit** now open in a popup over the page. **Save** closes it; **Cancel** or Escape closes it without saving. The cloud file window also opens as a popup, in place of the edit popup, and **Close** returns to it.
- Cards are smaller: a small thumbnail on the left and the text beside it, with the serial number and maker under the name.

## 18/12/2026 (version 0.1.33)
- If you can change equipment, **Make unavailable** on a card sets a period (start, end, reason and a note) in which nobody can book the item. Bookings already in that time are not deleted: Lab lists them so you can contact the people. The card shows the period to everyone who can see the item, and **Cancel** ends it. Needs the Bookings module.

## 18/12/2026 (version 0.1.31)
- Each equipment card has a **Booking required** tick box if you can change equipment. Ticking it makes every equipment group that uses the item ask for a booking. Everyone else sees a **Booking required** label on the card when the item needs one. Needs MFF-core 0.1.394 or later.

## 18/12/2026 (version 0.1.30)
- Equipment is now a card for each item, not a table. A card shows the item's picture, its name and status, and the equipment groups that use it.
- An item can have a picture (JPG, PNG or WebP).
- **Order by** above the cards picks what to sort by, with **Ascending** and **Descending**. Lab remembers your choice.

## 17/12/2026 (version 0.1.28)
- Lab has a line in the daily report: broken items, items in maintenance and bottles past their expiry date.

## 17/12/2026 (version 0.1.27)
- With equipment groups, if you can only look at equipment you see the equipment you can use. Staff and anyone who can change equipment still see all of it.

## 17/12/2026 (version 0.1.26)
- Equipment used by a group cannot be deleted; you can retire it instead.

## 08/12/2026 (version 0.1.23)
- Buttons such as **Cancel**, **Check out** and **Archive** now act at once, without asking. Only deleting still asks, because it cannot be undone.
- What you typed in a form is kept if you open another one.

## 08/12/2026 (version 0.1.22)
- A Lab tab can now be given as read only: you can look and download, but not add, change or delete.

## 04/12/2026 (version 0.1.17)
- **Equipment** works: the register, with manual and SOP files and a browser for shared files.
- **Tools** works: X-ray PUCKs, CryoEM PUCKs, PUCK shelves and dry shippers.
- **Chemicals** works: chemicals and bottles, with lookups by name, page address, barcode, supplier catalogue number and PubChem.

## 04/12/2026 (version 0.1.11)
<!-- staff -->
- Access to Lab's tabs is now set in Setup, Preferences, Access. Lab's own Page Access tab was removed, and earlier ticks there no longer count.
<!-- /staff -->
- Small internal improvements.

## 04/12/2026 (version 0.1.9)
- Lab now has tabs for Equipment, Tools, Chemicals, Consumables, IT and Resources. They have no content yet.
- Lab remembers which tab you had open.
- The empty Overview tab was removed.

## 04/12/2026 (version 0.1.8)
- A **?** button beside Lab's tabs opens the help for the tab you are on.

## 04/12/2026 (version 0.1.7)
- Small internal improvements.

## 03/12/2026 (version 0.1.6)
- Lab has the app's new compact look and theme colours, and an icon (🧪) in the left menu.
- The large "Lab" heading was removed.

## 02/12/2026 (version 0.1.5)
- Removed a message on the Overview tab about "staff-level access".

## 28/11/2026 (version 0.1.4)
- Behind the scenes: corrected how Lab connects to its database.

## 27/11/2026 (version 0.1.3)
- Small internal improvements.

## 19/11/2026 (version 0.1.2)
- Lab was added as a new module. It has no features yet.

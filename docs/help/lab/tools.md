---
title: Tools
audience: all
updated: 23/12/2026
---

Registers for tools, each on its own inner tab. Lab remembers the inner tab you had open. Each has a list you can sort, with a **Search** box above it, and an add button. Only the name is required (for a puck, the Puck number instead), and a barcode can belong to one item only.

## Search {#search}
Type any words in the **Search** box above a list to show only the rows that have them. It looks at every detail of the row (name, barcode, maker, status, notes and so on). With text typed, the box shows "3 of 40" (rows shown of all) and has a × button that clears it. Every word you type must be in the row, in any order; capitals and accents are ignored, and dates are searched as dd/MM/yyyy. Your search is kept for next time.

## Add and edit {#add}
**Add** and **Edit** open a popup over the page. **Save** closes it. **Cancel**, the × and Escape close it without saving. What you typed is kept if you reload before closing.

## With read access {#read-only}
Choose **View** on a line to see all of an item's details, including notes; **Close** shuts them. Adding and changing buttons are not shown.

## The buttons on a line {#actions}
- **Edit**: change the item.
- **Copy**: a new item with the same details and "(Copy)" added to the name. The barcode is not copied. For a puck, which has no name, the copy has an empty Puck number to fill in.
- **Check out**: sets the status to In Use. Lab does not record who or when. To check it back in, edit the item and set the status.
- **Archive**: sets the status to Retired. The item stays in the list.
- **Delete**: removes the item. This cannot be undone.

## X-ray PUCKs {#xray-pucks}
X-ray PUCKs, with their capacity. Add one with **+ Add X-ray PUCK**. A puck is shown and found by its **Puck number** alone, kept exactly as you type it (for example AG03148 or 03149). The Puck number is required; there is no separate name. A copy of a puck starts with an empty Puck number.

X-ray PUCKs show a drawing of the Unipuck (16 positions) in their window, so you can compare with the real puck. It is empty because MFF does not record what is in an X-ray puck.

## CryoEM PUCKs {#cryoem-pucks}
CryoEM PUCKs, as on the paper puck form. Add one with **+ Add CryoEM PUCK**. The Add and Edit window has:
- **Puck number**: the number written on the puck, kept exactly as you type it (for example AG03148 or 03149). It is required, and it is how the puck is shown and found: a CryoEM puck has no separate name. A copy of a puck starts with an empty Puck number. Pucks saved earlier with a name show that name as their number until you edit them.
- **Storage**: where the puck is kept (for example the dewar or tank), in your own words.
- **Shelf**: one of the PUCK shelves listed on the PUCK shelves tab, or "No shelf" if the puck is not on one.
- **Kind**: which puck this is, MiTeGen Gen 2.0 (12 wells) or Molecular Dimensions (11 wells). The number of wells, and the drawing, follow from the kind. Existing pucks are MiTeGen Gen 2.0. To change a puck to a kind with fewer wells, first take the grid box out of the well that goes (position 12) and save.
- **Positions (one grid box in each well)**: a puck has 12 positions (11 for Molecular Dimensions). Choose the grid box that sits in each one, or Empty. Each line then shows the grid box's protein, user and lab, as the CryoEM module has them. A grid box can be in only one position of one puck. If it is already in another puck, take it out there first; Lab says which puck. Grid boxes are made in the CryoEM module, not here. Saving records who put a box in or took it out, and when. You can also change a well from CryoEM's Storage tab.
- **Notes**: free text. CryoEM's Storage tab shows a puck's notes below the puck on its shelf, and you can change them there too.

You can also change a puck's puck number, barcode, kind, status and notes from CryoEM's [Storage](cryoem/storage) tab. The rules are the same as here: a puck that is checked out (status In Use) cannot be put in a storage slot, and a puck cannot get a kind with fewer wells while a grid box is in a well that goes.

**Show history** lists what was in each position and when it was placed and taken out, and by whom. "Still there" marks what is in the puck now. It has a search box and sortable columns, and it remembers how you left it.

The puck list has a **Grid boxes** column, for example "1: 12, 2: 15" (position: grid box number). The search also finds grid box numbers.

### Puck drawing {#puck-diagram}
Each puck is drawn as the real puck seen from above, of the kind the record says: the MiTeGen cryo-EM puck with 12 wells under a clear lid, the Molecular Dimensions cryo-EM puck with 11 wells, or, for X-ray pucks, the MX Unipuck with 16 pin places.
- A grid box in a well is drawn as a small picture of the box, notch down, in the colour that CryoEM gives it (grey if CryoEM has no colour for it), with the box number on a white label at the top of the well. An empty well shows its number.
- On the Unipuck, a pin in place is a steel cap with a small coloured dot.
- Click a box to see it beside the puck, with its grids. Click it again to close it.

You see the drawing in the CryoEM PUCKs list (in the **Grid boxes** column), in the puck's Edit window (it changes as you choose grid boxes, before you save), and when you only have read access.

If the CryoEM module does not answer, the positions still show the grid box numbers saved earlier, without protein, user and lab, and the list of grid boxes cannot be opened. Try again later.

## PUCK shelves {#puck-shelves}
Shelves for PUCKs, with their capacity. The **Capacity** of a shelf is the number of puck slots on it: CryoEM's [Storage](cryoem/storage) tab shows that many slots, slot 1 at the bottom. Add one with **+ Add PUCK shelf**. Only a CryoEM PUCK can be put on a shelf, in its own Add and Edit window; X-ray PUCKs cannot.

## Dry shippers {#dry-shippers}
Dry shippers, with lifetime, volume, weight, holding time and retirement date. Add one with **+ Add dry shipper**. **Diamond dewar code** is the facility code of the dewar in Diamond's dewar registry, written DLS-BI-1234 or DLS-MX-1234 (BI or MX, then the number). Capitals are added for you, and Lab refuses anything that does not look like that. Leave it empty if the shipper has no Diamond code. It is used later to match the shipper to Diamond's registry. Lab does not set units for these figures; note them in **Notes** if it matters.

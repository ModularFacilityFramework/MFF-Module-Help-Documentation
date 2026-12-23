---
title: Storage
audience: all
updated: 23/12/2026
---

The Storage tab shows where the cryo-EM pucks are kept. It is shown if you were given **Storage** on MFF's Access page; administrators and developers have it by default. With **write** you can change which puck is in a slot and move pucks; with **read** you can look.

## The slots {#slots}
The pucks are shown as one column of slots, like the shelf. The top of the list is the top slot, and **slot 1 is at the bottom**: the slots are numbered upwards from the bottom.
- On the shelf, each puck is drawn from the side, as you see a puck standing in the storage, stacked from slot 1 at the bottom to the top slot, with its **puck number** engraved on it: the letters to the left of the round barcode label, the digits to the right. It is the same puck as the one seen from above. Only the MiTeGen puck has a side picture; other kinds of puck are shown from above. Beside the drawing are its **puck number** and how many grid boxes it holds.
- A slot with no puck says **Empty**.
- The number of slots is the **Capacity** of the PUCK shelf in Lab.

The pucks, the shelf, and which grid box is in which place of a puck are kept in Lab. This tab shows them, and lets you change which puck is in a slot and which grid box is in a place of a puck; Lab's own pages change them too. If no shelf has been set up in Lab yet, the tab says so.

## Editing the shelf {#edit-shelf}
**Edit shelf**, next to the shelf's name, opens a window with the **name** and the **number of slots**. You cannot make the shelf shorter than its highest slot that holds a puck: Lab refuses, and the message says so. Move the pucks first.

## Moving pucks {#move}
People who may change Storage can drag a puck with the mouse and drop it:
- from **Pucks in no slot** onto an **empty** slot of the shelf;
- from one slot onto an empty slot;
- from a slot back onto the **Pucks in no slot** area, to take it out of the slot.

A drop is saved at once; there is no Save button. A slot that already holds a puck does not take a drop: drag that puck away first. **Edit** on a slot works as before.

### A puck that is checked out {#checked-out}
A puck that is checked out (marked "in use" in Lab) shows a **Checked out** label. It cannot be dragged into a slot, it is not offered in a slot's **Edit**, and Lab refuses it too. It stays in **Pucks in no slot**. When it is checked back in, in Lab, it can be placed again.

## Adding a shelf {#add-shelf}
Press **+ Add shelf**, above the column (only people who may change Storage see it). A window opens over the page with:
- **Name of the shelf**: up to 255 characters.
- **Number of slots**: 1 to 200. The shelf is shown with that many empty slots, slot 1 at the bottom.

**Add shelf** makes the shelf in Lab. Nothing is put in the slots by itself: fill them with **Edit** on each slot. A shelf made on Lab's Tools page for pucks also shows here.

## Looking at a puck {#puck}
Click a puck, in a slot or in **Pucks in no slot**. Its grid boxes appear larger on the right, and there the puck is always seen from above: its places numbered, each grid box drawn in its colour with its number.
- Click a place on that picture to see just that grid box: its sample, and which grids are clipped or unclipped. Click it again, or choose another place, to go back.
- Without a click on a place, all the puck's grid boxes are listed under the picture.

### Putting a grid box in a place {#well}
People who may change Storage see, next to the picture of the clicked puck, a list **Grid boxes in no puck**: every grid box (not archived) that is in no place of any puck. Each is shown as its box picture in its colour, with its number and protein. Above the list is a search box, **Search box or protein**.

Put boxes in and out of the puck by dragging:
- Drag a grid box from the list onto a place of the puck picture. It snaps into that place and is saved at once; there is no Save button.
- Drag a box from a place back onto the list to take it out of that place.
- Drag a box from one place to another to move it.
- A drop on a place that already holds a box replaces it. Lab keeps the history, and the old box goes back to the list.

Lab keeps the record, and its rules apply. A grid box that is already in a place of **another** puck cannot be dropped here: take it out there first (that box is not in the list). The same grid box cannot be in two places of one puck. If Lab refuses, its message is shown in red above the picture and nothing changes. If someone changed the puck meanwhile, you are told and the picture is read again.

Clicking a place still shows the grid box in it below the picture. People who may only look can click a place, but cannot drag.

### Changing a grid box's grids without leaving Storage {#edit-box}
You can edit a grid box here, with no need to go to the Grid boxes tab.
- In the list of boxes under the puck picture (for example "Place 3: 123"), click the box's drawing or its **Edit** button.
- In **Grid boxes in no puck**, use the **Edit** button on the box's card. The drawing on those cards is for dragging, so use **Edit**.

The same box window as on the [Grid boxes](cryoem/gridboxes#window) page opens: box, colour, sample, grid type, glow discharge, freezing device, the four grid positions (clipped or unclipped), notes, Clearings and Delete. **Save** closes it, and Storage is updated at once. The puck and the place you had selected stay selected.

Both lists also have **Clear**, which takes the sample off the box at once, with no question; the box, its grids and their settings stay: see [Clearing a box](cryoem/gridboxes#clear).

You need the right to change that grid box, as on the Grid boxes page. A grid box that Lab has but CryoEM does not know has no buttons.

## Editing a puck {#edit-puck}
You can change the puck itself here, not only where it is. People who may change Storage see:
- **Edit puck**, next to the name of the puck shown on the right;
- **Edit** on the puck's row on the shelf;
- **Edit** on each puck in **Pucks in no slot**.

On a row of an **empty** slot, **Edit** still chooses which puck goes into the slot: see [Changing a slot](#edit).

The window has:
- **Puck number** (required, up to 50 characters). It is also the puck's name.
- **Barcode** (optional). Another item cannot have the same barcode.
- **Kind of puck**: MiTeGen (12 places) or Molecular Dimensions (11 places). A kind with fewer places is refused while a grid box sits in a place that would go. Take the box out of that place first.
- **State**: Available, Checked out, In maintenance, Retired or Broken.
- **Note**: free text.

**Save puck** saves it in Lab. **Cancel**, the × and Escape close the window without saving. If someone changed the puck meanwhile, you are told and nothing is saved: open the puck again.

**Clearings** (in the puck's Edit window, read only) is the log of every time the puck was cleared: for example "Cleared 23/12/2026 14:05 by <name>", then "place 3: 40620, ..." (which box came out of which place). See [Clearing a puck](#clear-puck).

Things to know:
- Setting a puck to **Checked out** does not take it out of its slot. Drag it to **Pucks in no slot** yourself. A checked-out puck cannot be put in a slot.
- The **Note** shows below the puck on the shelf: two lines at most, and the whole text when you point at it. An empty note shows nothing.
- The places (which grid box is where) are still changed on the puck picture, as described above, not in this window.

## Clearing a puck {#clear-puck}
**Clear** takes every grid box out of the puck's places at once, with no question. The boxes go back to **Grid boxes in no puck**. People who may change Storage see **Clear** on the puck's row on the shelf (next to **Edit**), on each puck in **Pucks in no slot**, and next to **Edit puck** on the shown puck.

- Nothing is taken off the boxes. They keep their grids and samples. To take the sample off a box, use **Clear** on the box itself: see [Clearing a box](cryoem/gridboxes#clear).
- Each clearing is logged with the date and time (dd/MM/yyyy HH:mm), the person, and which box came out of which place. The log is **Clearings** in the puck's Edit window, and it is read only.
- A puck with no grid boxes: **Clear** does nothing.
- If Lab refuses one place, its message is shown. The boxes already taken out stay out, and they are in the log.

## Changing a slot {#edit}
Press **Edit** on the slot. A window opens over the page with one field, **Puck in this slot**: choose from Lab's cryo-EM pucks (by puck number), or **Empty**.

**Save slot** saves it and closes the window. **Cancel**, the × and Escape close it without saving. Nothing asks you first.

## Pucks in no slot {#away}
Under the shelf, **Pucks in no slot** lists every cryo-EM puck that is not in a slot. Each is drawn seen from above, with its number and how many grid boxes it holds. Click a puck to see its grid boxes. To put a puck in a slot, drag it onto an empty slot, or use **Edit** on the slot and choose the puck there. To take a puck out of a slot, drag it back onto this area.

## If something goes wrong {#problems}
- **Someone else changed the slot meanwhile**: you are told, and you can look again.
- **Lab does not answer**: you get a message and nothing is changed.

Needs MFF-core 0.1.437 (the pictures, the drag of grid boxes onto the puck's places, and the 4 clipped grid box), and Lab's storage pages (Lab 0.1.62 for editing a puck).

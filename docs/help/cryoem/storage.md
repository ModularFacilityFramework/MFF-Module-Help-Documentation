---
title: Storage
audience: all
updated: 23/12/2026
---

The Storage tab shows where the cryo-EM pucks are kept. It is shown if you were given **Storage** on MFF's Access page; administrators and developers have it by default. With **write** you can change which puck is in a slot and where it is now; with **read** you can look.

## The slots {#slots}
The pucks are shown as one column of slots, like the shelf. The top of the list is the top slot, and **slot 1 is at the bottom**: the slots are numbered upwards from the bottom.
- Each slot shows its puck by its **puck number**, and, if there is one, where the puck is now in a few words (for example "at another facility over the break").
- A slot with no puck says **Empty**.
- The number of slots is the **Capacity** of the PUCK shelf in Lab.

The pucks, the shelf, and which grid box is in which place of a puck are kept in Lab: the Lab pages change those. This tab only shows them, and lets you change which puck is in a slot and where it is now. If no shelf has been set up in Lab yet, the tab says so.

## Adding a shelf {#add-shelf}
Press **+ Add shelf**, above the column (only people who may change Storage see it). A window opens over the page with:
- **Name of the shelf**: up to 255 characters.
- **Number of slots**: 1 to 200. The shelf is shown with that many empty slots, slot 1 at the bottom.

**Add shelf** makes the shelf in Lab. Nothing is put in the slots by itself: fill them with **Edit** on each slot. A shelf made on Lab's Tools page for pucks also shows here.

## Looking at a puck {#puck}
Click a slot. The puck appears as a picture: the puck seen from above, its places numbered, each grid box drawn in its colour with its number.
- Click a place to see just that grid box: its sample, and which grids are clipped or unclipped. Click it again, or choose another place, to go back.
- Without a click on a place, all the puck's grid boxes are listed under the picture.

## Changing a slot {#edit}
Press **Edit** on the slot. A window opens over the page with two fields:
- **Puck in this slot**: choose from Lab's cryo-EM pucks (by puck number), or **Empty**.
- **Where it is now**: free text, up to 500 characters. Leave it empty to keep what Lab has for a puck you have just put here. Empty a puck's text to say it is back in its slot.

**Save slot** saves both and closes the window. **Cancel**, the × and Escape close it without saving. Nothing asks you first.

## Pucks in no slot {#away}
Under the shelf, **Pucks in no slot** lists every cryo-EM puck that is not in a slot, for example a puck that is away at another facility. Each shows its puck number and where it is now. Click a puck to see its grid boxes.

**Edit** (only people who may change Storage) changes only where the puck is now, up to 255 characters; leave it empty to say the puck is back with the others. To put the puck in a slot, use **Edit** on the slot and choose the puck there.

## If something goes wrong {#problems}
- **Someone else changed the place meanwhile**: you are told, and you can look again.
- **Lab does not answer**: you get a message and nothing is changed.

Needs MFF-core 0.1.429 (the pictures) and Lab's storage pages.

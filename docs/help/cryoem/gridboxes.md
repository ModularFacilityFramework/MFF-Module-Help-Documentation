---
title: Grid boxes
audience: all
updated: 23/12/2026
---

The online version of the paper grid box form. One box holds up to 4 grids made the same way. There are two kinds of box, see [Kinds of grid box](#kinds). The tab is there if you were given **Grid boxes** on MFF's Access page (Setup, Preferences, Access): **read** shows the tab, **write** changes boxes.

## Kinds of grid box {#kinds}
Choose the kind first, in the box window, under **Kind of grid box**. New boxes start as the usual kind.
- **Grid box (with a number)**: the usual NanoSoft box, with a number, as before.
- **4 clipped grid box (with a name)**: a box that holds four clipped grids only. These boxes usually have no number, only some made-up name that people use, so you give it a **Name** (required) instead of a number. The four grid positions are all **Clipped** and cannot be changed; everything else about each grid is filled in as usual.

The drawing of a 4 clipped box needs MFF-core 0.1.437: see [the drawing](#clipped4-diagram). Boxes made before this stay the usual kind. The name is shown wherever the box is shown: the list, the Storage tab (the pool and the places of a puck), the Samples tab of an experiment, and in Lab.

### The drawing of a 4 clipped box {#clipped4-diagram}
The picture of a 4 clipped box has four pockets in 2 rows of 2, with the notch up: 1 top left, 2 top right, 3 bottom left, 4 bottom right. The name is shown under the drawing. There are no **Clipped** and **Unclipped** words, because all four grids are clipped. In a place of a puck, the small label shows the name cut at 7 characters, and the full name is in the hover text.

This picture is a sensible drawing, not yet measured from the real box. Needs MFF-core 0.1.437.

## The list {#list}
- **+ Add grid box** opens a small window over the page for the box itself: see [Adding a grid box](#add). **Save** closes it; **Cancel**, the × and Escape close it without saving.
- Each grid box is a small **card**. Many cards sit side by side and wrap to the next row, so you see many boxes at once. A card shows the small drawing of the box, its number (or name), its kind and colour (and "archived" if it is), the user, group, sample, freezing device, where it is stored (puck and position), and the number of experiments that used it.
- The buttons on a card are **Edit** (or **Details** if you can only look) and **Clear**. **Edit** opens the full window, with everything about the box: see [The window](#window).
- The search box above the cards shows only the boxes with your words, also the name of a box. The words stay when you come back.
- **Show archived** adds the boxes that were archived.
- **Sort by** (next to the search box) puts the cards in order by Type, Box, User, Group, Sample, Grid, Device, Stored in or Experiments. Press **↑** for first to last or **↓** for last to first. Press the pressed button again to take the sort off. Your choice is remembered for you. See [Sorting the cards](#sort).

## Sorting the cards {#sort}
The cards have no column headings, so the sort is the **Sort by** box above them. Choose what to sort by, then press **↑** (ascending) or **↓** (descending). Numbers are in natural order (1, 3, 20), text ignores capitals, and boxes with nothing in that field come last. Press the pressed arrow again and the sort is off: the cards go back to their usual order.

## Adding a grid box {#add}
**+ Add grid box** is only for the box itself. Its window has:
- **Kind of grid box**, then the **number** (or the **Name** for a 4 clipped box).
- **Colour of the box**.
- **User** and **Group**.
- **Notes**.

**Searched and found nothing?** If you search for a grid box and no box is found, then press **+ Add grid box**, the window opens with what you typed in the search already filled in (up to 40 characters) as the **Grid box number**. If you then choose the 4 clipped kind, the same text is its **Name**. If the search finds a box, or the search is empty, the window opens empty as before. Archived boxes that **Show archived** is hiding do not count as found.

It does not have the sample, the grid type, glow discharge, the freezing device, the four grid positions or the picture. Fill those in afterwards: press **Edit** (**Details** if you can only look) on the box's card.

## The window {#window}
Opened with **Edit** or **Details** on a box's card. It has everything about the box:

- **Kind of grid box**, then **Grid box number** (the usual kind) or **Name** (the 4 clipped kind, required).
- **Colour of the box**: the colour of the real box in your hand. Choose it from the list; if you choose nothing, the box is shown grey. The list is kept in the [Setup](cryoem/setup) tab. On the cards, the box's colour shows beside its number (grey when the box has no colour).
- **User** (pick a person), **Group** and **Sample** (the samples you may see).
- **Stored in** is only shown: the puck and the position (1 to 12) are set in Lab, not here.
- **Grid type**: hole size 1.2 or 2 µm, spacing 1, 1.3 or 2 µm, mesh 200 or 300, Quantifoil, UltrAuFoil or other, Au or Cu, and which side the sample goes on (carbon or metal).
- **Glow discharge**: already filled in and you can change it: negative polarity, 25 mA, 60 s, hold 10 s, 0.3 mbar.
- **Freezing device**:
  - **Vitrobot**: sample volume 3 µl, humidity 90 %, temperature 12 °C; for each grid a wait time of 10 s, a blot time of 2 to 8 s and a blot force of 10.
  - **Leica GP2**: chamber temperature, humidity, pre-blotting time, blotting mode (single, single with sensor or multiple), blot time, blot position or the sensor's additional move in mm, number of blots per side, side applied and side blotted, post-blotting time, and automatic plunge.
- **Notes**.

### The four grids {#grids}
Each of the four grid positions has its own conditions, whether it is clipped or unclipped, and a note.

## The diagram {#diagram}
Wherever a grid box is shown, MFF draws it so you can check MFF against the physical box. The picture is MFF's own drawing of the NanoSoft Hybrid Grid Box (the usual kind), seen from above, in the colour you chose for the box.
- The left side, **Clipped**, is where autogrids (grids in a clip ring) sit: 2 in each of 2 pockets. The right side, **Unclipped**, has 4 diamond places for grids.
- The notch, a round bite at the top or bottom, is exactly between the Clipped and Unclipped sides.
- The places are numbered 1 to 4, counted from the notch end. An autogrid moves straight across to the unclipped place with the same number.
- A copper disc means a grid is in that place. An empty place is plain. A position marked "not said" is left empty.
- Each grid shows its sample name.
- The notch is down by default. **Notch down** / **Notch up** turns the picture round; the numbers stay upright and your choice is remembered.
- You see it in the grid box window, on the cards (small), and under each box in an experiment's Samples tab.
- SCAUP numbers the boxes differently. MFF's numbering is the correct one, so check the physical box against MFF.

## Clearing a box {#clear}
**Clear**, on the box's card (next to **Edit**) and in its window (next to **Delete**), takes the **sample** off the box. It happens at once, with no question, and nothing is deleted. People who may change the box see it (its owner, its user, its group, administrators and developers).

What it does:
- Only the sample goes: the box's link to the Science sample, and the sample name shown on the box.
- Everything else stays as it was: the grid type, the glow discharge, the freezing device and its settings, the four grid positions (clipped or unclipped, conditions and notes), the box's number or name, kind, colour, user, group and notes. The box also stays where it is in its puck (kept in Lab). So the box can be given a new sample straight away, with the same grids and settings.
- The sample itself, in Science, is not touched.

**Clearings** {#clearings}: what was in the box is kept. Each clearing is a record with the date and time (dd/MM/yyyy HH:mm) and the name of the person who cleared it. In the box window, the **Clearings** section lists them, for example "Cleared 23/12/2026 14:05 by Ann Smith". **Open** shows what the box held then: the sample, grid type, side, device and settings, glow discharge, and the four grid positions with their conditions, clipped or unclipped, and notes. It is read only: it cannot be changed or deleted, and it stays even if the box is deleted.

**Earlier experiments are not changed.** When a box is cleared, the experiments that used it before keep reading it as it was at that moment (with its sample): their Methods text, the Samples tab and the forms' grid choices do not change. Experiments made after the clearing, or boxes added to an experiment later, read the box as it is then. So clearing never changes an existing experiment.

## Who can change a box {#rights}
A box can be changed by whoever made it, its user, people of its group, and administrators.
- **Archive** hides the box from Lab and from the default list. **Show archived** brings it back into view.
- **Delete** is permanent and takes the box out of every experiment. It asks first: "Delete this grid box for good? It is taken out of every experiment that has it, and cannot be brought back."

The grid box is then chosen in an experiment: see [Samples in an experiment](cryoem/experiments#samples).

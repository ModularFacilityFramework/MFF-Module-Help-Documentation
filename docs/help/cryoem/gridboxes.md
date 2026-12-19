---
title: Grid boxes
audience: all
updated: 19/12/2026
---

The online version of the paper grid box form. One box holds up to 4 grids made the same way. The tab is there if you were given **Grid boxes** on MFF's Access page (Setup, Preferences, Access): **read** shows the tab, **write** changes boxes.

## The list {#list}
- **+ Add grid box** opens a window over the page. **Save** closes it; **Cancel**, the × and Escape close it without saving.
- The search box above the list shows only the rows with your words. The words stay when you come back.
- **Show archived** adds the boxes that were archived.
- **Edit** (or **Details** if you can only look) opens a box in the same window.

## The window {#window}
- **Grid box number**.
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
Wherever a grid box is shown, MFF draws it so you can check MFF against the physical box.
- The box is seen from above, with the notch at the bottom, the way it is usually kept.
- It is one row of four slots. Slot 1 is next to the notch and slot 4 is the farthest from it.
- Each slot says the sample and **Clipped**, **Unclipped** or **Not said**.
- You see it in the grid box window, beside the four grid positions; it follows what you type. You see it as a small picture in the **Positions** column of the Grid boxes list, and in an experiment's sample window, under each grid box.
- SCAUP numbers the boxes differently. MFF's numbering is the correct one, so check the physical box against MFF.

## Who can change a box {#rights}
A box can be changed by whoever made it, its user, people of its group, and administrators.
- **Archive** hides the box from Lab and from the default list. **Show archived** brings it back into view.
- **Delete** is permanent and takes the box out of every experiment. It asks first: "Delete this grid box for good? It is taken out of every experiment that has it, and cannot be brought back."

The grid box is then chosen in an experiment: see [Samples in an experiment](cryoem/experiments#samples).

---
title: Export to cryoSPARC
audience: all
updated: 09/12/2026
---

One click makes a cryoSPARC project or workspace for a dataset, imports the movies and queues the processing.

## Before you start {#export-before}
- You need the export permission. The button is in the last column of the Raw data tab.
- The dataset must be scanned and its disc available. If the button is off, hover over it to see why.
- MFF can only make an export for a person it can act as in cryoSPARC. If it cannot do so for you, the window says why: ask facility staff.

## What to do {#export-steps}
1. Press **Export to cryoSPARC** on the dataset. The window is filled in as far as possible.
2. **Movies to import**: check which set of files is chosen.
3. **Gain reference**: check the choice (see [gain](cryoem/cryosparc_export#export-gain)).
4. **Where**: a new project (choose its folder) or a new workspace in an existing project. Check the titles.
5. **Import Movies**: check pixel size, total dose, voltage and Cs. Fill in any that are empty.
6. **Processing**: leave the jobs ticked, or untick those you do not want.
7. **Destination and sharing**: see which project the export goes to (an existing project, or the new one with its folder), who it is shared with, and add people with the sharing panel (it is the same panel used elsewhere in MFF). Only people who have a cryoSPARC user can be added. Choose **Full** or **Read-only** (read-only only where cryoSPARC can do it).
8. **E-mail when it ends**: add people (and, if you like, any e-mail address) who are to get an e-mail when the export is finished or has failed. You always get it yourself.
9. Press **Export to cryoSPARC** at the bottom. If it is off, the reasons are listed under it.

The window closes when the export is accepted. Open it again to follow progress under **Exports of this dataset**.

**Reset** drops your changes and goes back to the filled-in values. **Read cryoSPARC again** reads projects and people afresh.

## Gain reference {#export-gain}
- MFF picks a gain file when it knows one. You can choose another.
- A gain marked **estimated by RELION** was estimated by RELION from this dataset's movies.
- **Gain from another folder…** looks for gain files elsewhere.
- Choose **None** only if your movies are already gain-corrected.
- MFF sets no flip or rotation. Set them if your gain needs it.

## Acquisition values {#export-values}
Pixel size, total dose, voltage and Cs are read only from the acquisition values file that is written when a session is copied. If the dataset has no such file, or its entries disagree, the box is left empty and you type the value.

## Processing jobs {#export-jobs}
Import Movies, Patch Motion Correction, Patch CTF Estimation, Curate Exposures, Micrograph Denoiser and Micrograph Junk Detector run one after the other. Unticking one also turns off those that need it.

- **Only this many movies** gives a quick trial on part of the data.
- **CTF fit resolution cut-off**: micrographs with a worse (larger) value are left out. If you leave it empty, 7 Å is used.
- The number of GPUs per job follows your cluster limit, at most 4.
- **Queue the jobs at once** is ticked. Untick it to have the jobs built but not started.

## Destination and sharing {#export-sharing}
- The list shows who has access to the project: for an existing project, as cryoSPARC says right now; for a new project, the people you chose, who are given access after the last job has finished (not when it is made).
- For a project that is there already, a person you add in the panel is given access at once. MFF only ever adds access: to take access away, use cryoSPARC. Someone who has full access is never changed to read-only.
- People in the list with no MFF account are shown but can only be changed in cryoSPARC.
- If a job fails, the project is not shared by itself. In the export's history, **Share now** shares it.
- **Send the finished e-mail again** is in the history of a finished export, for the person who made it, administrators and developers.

## E-mail when it ends {#export-notify}
- Add MFF people and/or e-mail addresses (up to 10 addresses). Type an address and press Enter, comma, semicolon or space.
- When the export is finished, or has failed, they get one e-mail with the project, its folder, where the export went and the result. People given access get it too. You also get it.
- The list is kept with the export: it is also used if the finished e-mail is sent again.
- An address with no MFF account only gets the e-mail if the facility's MFF-core can send to such addresses; otherwise the history says it was not sent.

## If something goes wrong {#export-problems}
| In the history | What to do |
|---|---|
| Failed | Read the message, correct what it says and export again |
| Failed: followed by a job name | That job failed in cryoSPARC: look there. The project is not shared by itself |
| Stopped | **Continue** makes only what is missing |
| Outcome unknown | Look in cryoSPARC first; **Continue** is possible after a few minutes |
| Left unfinished | You closed it with **Close export**; nothing in cryoSPARC was changed |
| Not shared | Read the reason, then use **Share now** |

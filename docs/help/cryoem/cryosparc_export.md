---
title: Export to cryoSPARC
audience: all
updated: 18/12/2026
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
6. **Processing**: leave the jobs ticked, or untick those you do not want. To pick particles, tick **Blob Picker** and check the particle diameters (see [picking](cryoem/cryosparc_export#export-picking)).
7. **Destination and sharing**: see which project the export goes to (an existing project, or the new one with its folder), who it is shared with, and choose people in the boxes of names (the same boxes used elsewhere in MFF): one box for each kind of access, and a box for people it is not shared with. Only people who have a cryoSPARC user can be added. Choose **Full** or **Read-only** (read-only only where cryoSPARC can do it).
8. **E-mail when it ends**: add people (and, if you like, any e-mail address) who are to get an e-mail when the export is finished or has failed. You always get it yourself.
9. Press **Export to cryoSPARC** at the bottom. The button is always shown in the export window. When it is off, the reasons are listed beside it under **Export is off**.

The window closes when the export is accepted. Open it again to follow progress under **Exports of this dataset**. The export history and the list of AI runs have a search box above them; what you typed is kept for you.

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

### Particle picking and extraction {#export-picking}
- **Blob Picker** runs after the Junk Detector, on the denoised micrographs and with the junk mask when those jobs are ticked. It needs Curate Exposures.
- Give the **smallest** and **largest diameter** of the particle in Å. Tick **Elliptical blob** for particles that are not round. With picking on and no diameter, Export is off and says "Give the smallest and largest particle diameter."
- Where the sample was processed before, MFF fills the diameters in, says which job they came from, and ticks Blob Picker for you: from the newest finished Blob Picker job, or else around the diameter of a Template Picker job. It looks in the project chosen for this dataset, then in projects of earlier exports, then in projects that imported this dataset.
- **Extract From Micrographs** cuts the particles from the motion- and CTF-corrected micrographs, not the denoised ones. **Box** and **Fourier crop** (both in pixels) are worked out from the largest diameter and the pixel size: the box is about 1.75 times the diameter, cropped to about 2.4 Å per pixel or a little finer. You can type other values (even numbers).

## Destination and sharing {#export-sharing}
- **New project:** the list shows the people you choose. They are given access after the last job has finished, not when the project is made.
- **Project that is there already:** the list shows who has access now. While the export runs, everyone is taken off the project, so nobody changes it meanwhile. They get the same access back when the last job is finished, or straight away if a job fails or the export stops, fails or is closed. You do not need to do anything.
- You can add or remove people, or switch between read-only and full access. The project is then shared again with your list instead.
- If two exports run in the same project, access comes back once both have ended.
- The panel can only add people who have an MFF account. People with no MFF account who have access are listed too.
- New project: if a job fails, the project is not shared by itself. In the export's history, **Share now** shares it. **Share now** also appears if cryoSPARC refused to give access back to a project that was there already.
- **Send the finished e-mail again** is in the history of a finished export, for the person who made it, administrators and developers.

## E-mail when it ends {#export-notify}
- Add MFF people and/or e-mail addresses (up to 10 addresses). Type an address and press Enter, comma, semicolon or space. Choose MFF people in the boxes of names: everyone with an active MFF account and an e-mail address is offered, including people who cannot sign in to MFF.
- When the export is finished, or has failed, ONE e-mail goes to everyone who is ticked, all in To. That means you, the facility's copy address, everyone the project is shared with and everyone you named. It gives the project, its folder, where the export went and the result.
- Below the box, **Who gets the e-mail when the export ends** lists each person with their address and why they get it. Every row has an **E-mail** tick. Untick it and that person gets no e-mail from this export, whether it is you, the facility's copy address, someone the project is shared with or someone you named. Who has access to the project does not change. With every row unticked, no e-mail is sent. Choose before you press **Export to cryoSPARC**: the ticks cannot be changed for an export that has started.
- In the export's history, each e-mail is listed with when it went and who it was sent to.
- The list is kept with the export: it is also used if the finished e-mail is sent again.
- An address with no MFF account only gets the e-mail if the facility's MFF-core can send to such addresses. Otherwise it is shown as not e-mailed, and the history says it was not sent.

## If something goes wrong {#export-problems}
An export that ended early says in the history, and in its e-mail, at which step, why, and **What to do**.

| In the history | What to do |
|---|---|
| Failed | Nothing was made. Read the message, correct what it says and export again |
| Failed: followed by a job name | That job failed in cryoSPARC: look there. The project is not shared by itself |
| Stopped at a step | Correct what the message says, then press **Export to cryoSPARC** again |
| Stopped at a step: not known if done | cryoSPARC gave no clear answer. Press **Export to cryoSPARC** again. What the earlier export made, and any jobs it had queued, stay in cryoSPARC |
| Not shared | Read the reason, then use **Share now** |

Exporting never waits for an earlier export. Each press of **Export to cryoSPARC** makes its own new workspace, using your settings as they are. When you open the export window, an earlier export whose project, workspace or jobs are no longer in cryoSPARC is not listed. If an earlier export stopped, just press **Export to cryoSPARC** again.

Before MFF says that a workspace or a job was made, it looks for it in cryoSPARC. A job that has since been deleted is shown as **Deleted in cryoSPARC**. If MFF could not ask cryoSPARC, it says so instead of guessing.

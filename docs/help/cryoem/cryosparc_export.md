---
title: Export to cryoSPARC
audience: all
updated: 12/12/2026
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
6. **Processing**: leave the jobs ticked, or untick those you do not want. To pick particles, tick **Blob Picker** and check the particle diameters (see [picking](cryoem/cryosparc_export#export-jobs)).
7. **Destination and sharing**: see which project the export goes to (an existing project, or the new one with its folder), who it is shared with, and add people with the sharing panel (it is the same panel used elsewhere in MFF). Only people who have a cryoSPARC user can be added. Choose **Full** or **Read-only** (read-only only where cryoSPARC can do it).
8. **E-mail when it ends**: add people (and, if you like, any e-mail address) who are to get an e-mail when the export is finished or has failed. You always get it yourself.
9. Press **Export to cryoSPARC** at the bottom. The button is always shown in the export window. When it is off, the reasons are listed beside it under **Export is off**.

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

### Particle picking and extraction {#export-picking}
- **Blob Picker** runs after the Junk Detector, on the denoised micrographs and with the junk mask when those jobs are ticked. It needs Curate Exposures.
- Give the **smallest** and **largest diameter** of the particle in Å. Tick **Elliptical blob** for particles that are not round.
- Where the sample was processed before, MFF fills the diameters in, says which job they came from, and ticks Blob Picker for you: from the newest finished Blob Picker job, or else around the diameter of a Template Picker job. It looks in the project chosen for this dataset, then in projects of earlier exports, then in projects that imported this dataset.
- **Extract From Micrographs** cuts the particles from the motion- and CTF-corrected micrographs, not the denoised ones. **Box** and **Fourier crop** (both in pixels) are worked out from the largest diameter and the pixel size: the box is about 1.75 times the diameter, cropped to about 2.4 Å per pixel or a little finer. You can type other values (even numbers).

### Tune the diameter first {#export-tune}
Use this when you do not know the particle size.
- Give two or three diameter windows (filled in: 60 to 100, 90 to 150 and 140 to 220 Å) and the number of micrographs to try them on (300).
- For each window cryoSPARC picks, extracts and runs a 2D classification with 50 classes on those micrographs.
- The window with the most particles in classes of 10 Å or better is then used on all micrographs, followed by the extraction. The box and crop follow that window.
- The jobs must be queued. The finished e-mail and the sharing wait until the last job is done.
- If no window gives a class of 10 Å or better, the export stops and says so. Look at the 2D classes in cryoSPARC, then export again with the diameter typed.
- The history of exports shows the window chosen and its number of particles.

## Destination and sharing {#export-sharing}
- **New project:** the list shows the people you choose. They are given access after the last job has finished, not when the project is made.
- **Project that is there already:** the list shows who has access now. While the export runs, everyone is taken off the project, so nobody changes it meanwhile. They get the same access back when the last job is finished, or straight away if a job fails or the export stops, fails or is closed. You do not need to do anything.
- You can add or remove people, or switch between read-only and full access. The project is then shared again with your list instead.
- If two exports run in the same project, access comes back once both have ended.
- The panel can only add people who have an MFF account. People with no MFF account who have access are listed too.
- New project: if a job fails, the project is not shared by itself. In the export's history, **Share now** shares it. **Share now** also appears if cryoSPARC refused to give access back to a project that was there already.
- **Send the finished e-mail again** is in the history of a finished export, for the person who made it, administrators and developers.

## E-mail when it ends {#export-notify}
- Add MFF people and/or e-mail addresses (up to 10 addresses). Type an address and press Enter, comma, semicolon or space. Search for a person by first name, last name or user name: everyone with an active MFF account and an e-mail address can be found, including people who cannot sign in to MFF.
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
| Stopped at a step | Correct what the message says, then **Continue**: only what is missing is made. **Close export** if it cannot be corrected |
| Stopped at a step: not known if done | cryoSPARC gave no clear answer. After a few minutes press **Continue**: MFF looks first and makes only what is missing |
| Left unfinished | You closed it with **Close export**; what it had made stays in cryoSPARC |
| Not shared | Read the reason, then use **Share now** |

The **Continue** and **Close export** buttons of a stopped export are directly under its **What to do** text, above the job table.

Before MFF says that a workspace or a job was made, it looks for it in cryoSPARC. When you open the export window, MFF checks every stopped export of that dataset in cryoSPARC. If its project, workspace or any of its jobs is no longer there, MFF closes the export by itself: its row reads for example **Closed: W2 is not in cryoSPARC**, access that was taken away is given back, and you can export again straight away. There is nothing to press. If MFF cannot ask cryoSPARC, the export stays as it is. **Continue** is for a stopped export whose workspace and jobs are all still in cryoSPARC.

In the history, a workspace that is not in cryoSPARC is marked **not in cryoSPARC**. A job that is not there is shown as gone. If MFF could not ask cryoSPARC, it says so instead of guessing. When a stopped export's row is closed, press **Open to continue**.

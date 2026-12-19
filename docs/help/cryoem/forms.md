---
title: Forms
audience: all
updated: 08/12/2026
---

Write a BAG time request or an eBIC session report and export it as a Word file.

The tab is only there if you were given **Forms** on MFF's Access page (Setup, Preferences, Access).

## What to do {#what-to-do}

1. Pick a project. The tab lists every form of that project: Type, Title, BAG / session, Dates, Owner, Last edit and Status (Draft, Ready or Submitted).
2. Use the sort buttons, the type filter and the search box to find a form.
3. Press **+ New form**. A window opens where you choose **eBIC sample proposal** or **eBIC session report**. The form editors also open in a window over the page; **Cancel**, the × and Escape close them without saving.

In the list, **Edit** (**View** if you can only read it) opens a form, **Export .docx** downloads it and **Delete** removes it, after asking you.

## eBIC sample proposal {#sample-proposal}

1. Start it with **+ New form**.
2. Give a **Proposal title**. It is only for finding your draft; it is not printed. **BAG / session** and **Status** are optional.
3. Check the **Applicant**, job status and group. You can pick from the list or type your own.
4. Fill in the safety declaration (protein acronym, function, expression organism) and the nature of the sample. **Add details from a sample** lists the samples kept in Science and copies in the details of the one you choose.
5. Add pictures: atlas, screening micrographs, 2D classes and 3D maps.
6. Give particle size, mass and symmetry, the pixel size you want, how many particles per micrograph and micrographs (or how many tomograms), number of samples and grid type.
7. Press **Save draft**, or **Save and export .docx** to download the filled form.

### Pictures {#proposal-pictures}
- Click a picture area, then paste with Ctrl+V; or drop files on it; or press **Upload files…**.
- PNG, JPEG or GIF, up to 8 MB each and 12 per area.
- Click a picture to see it at full size; **×** removes it.
- A new proposal is saved first when you add its first picture.

## eBIC session report {#session-report}

One report covers one microscope session with its samples.

**The top of the report:**
- Start and End (dd/mm/yyyy hh:mm).
- Short description: printed, and also the title in the list.
- Magnification note.
- Led by.
- Microscope (Krios 1 to 4): it fills the data collection table.
- BAG session ID, for example BI00000-1: optional, not printed.
- Status.
- Notes: printed under the first line.

The first line of the report is: start - end. Short description. Magnification note. Led by name. For example: "09:00 Mon 15 Jun 2026 - 09:00 Wed 17 Jun 2026. Test session for two grids. Led by A Person."

**For each sample:**
- Owner and Group: pick from the list or type your own.
- About one paragraph on how it went, without biological insight.
- Pictures, each with a caption and a kind: 2D classes, FSC curve, 3D map, Micrograph or Other. **Earlier** and **Later** put them in order. PNG, JPEG or GIF, up to 8 MB each and 12 per sample. Adding the first picture saves the report.

Each sample is printed as "Name: paragraph", with the name underlined. The name is the owner (with the group, if given), or the sample's name if there is no owner, or both if one person has several samples. Its pictures follow, each with your caption under it, without figure numbers.

**Buttons:** **Save**, **Preview** (with **Copy**, to paste it into the shared document), **Save and export .docx** and **Close** (it reads **Close without saving** while there are unsaved changes).

What you type is kept until you save or close. If someone else saved the report meanwhile, your save is refused: copy what you need, then press **Load the saved report**.

## Data collection table {#data-table}

The table of a session report has one column per sample and the template's 18 rows, with a hint under each. Yellow notes are only warnings and never stop a save.

- **+ Add sample** copies the settings of the sample before it, but not the number of micrographs.
- **Same for all** copies the first filled value of a row to every sample.
- **Copy to the others**, above each column, copies that column's filled values (not the number of micrographs) to all the other samples. Different values there are replaced.
- **Fill empty cells**: choose a Raw data dataset to fill in what its files say: microscope, voltage, magnification, pixel size, detector, exposure, filter, slit, format, frames and micrographs. Apertures, defocus, dose and flux are never filled. What you typed is kept, and differences are listed. This needs the Raw data right too.
- In the .docx, more than 6 samples are split into several tables.

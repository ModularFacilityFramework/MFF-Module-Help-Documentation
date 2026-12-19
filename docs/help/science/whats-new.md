---
title: What's new in Science
audience: all
updated: 19/12/2026
---

## 19/12/2026 (version 0.1.53)
- The **Materials** tab now holds ligands only. Proteins and complexes that were there are now samples, on the **Sample declarations** tab and a project's **Samples** tab. Each old record became a sample with one protein component that kept its name, sequence and UniProt ID; its description went into **Notes about the construct**; its owner is the maker; private or public was kept. One sample was made for each project it was linked to. A record in no project, or only in the Project template, became a sample with no project.
- The button is **+ New ligand** (it was **+ New record**). The kind choice, the Kind and UniProt columns and the sequence and UniProt fields are gone.
- A project's **Proteins, complexes & ligands** tab is now **Ligands**.
- New field in the sample window: **Who can see it**, Private or Public (everyone with the Samples page can see a public sample, read only).

## 19/12/2026 (version 0.1.52)
- The sample window has more fields, as CryoEM's sample data moves in. Construct: **Assembly size (Angstrom)** and **Name of the assembly, if not worked out from the components**. Sample data: **Quantity unit**, **Concentration unit**, what happens to what is left is now a choice (**Removed by the user** or **Stored at -80 C**), **Notes on what is left**, and **What is expected on the Tundra (cryo-EM)**.

## 19/12/2026 (version 0.1.51)
- The **Sample declarations** tab and a project's **Samples** tab are rebuilt. **+ New sample** opens a window with the sections Sample, Components, Construct, Sample data and Safety. The sample's name in the table opens it read-only; **Edit** changes it.
- Add proteins, DNA and RNA to a sample, with their copies and the biological unit. A protein can get a homology model, found online in the AlphaFold DB or calculated with ABCFold.
- The Safety section is the health and safety declaration Diamond asks for, collected for proteins, DNA and RNA.
- The table has new columns **Components** and **Hazards**.

## 18/12/2026 (version 0.1.48)
- Every add or edit form now opens in a window over the page. **Save** closes it; **Cancel**, the × and Escape close it without saving. This covers new projects, a project's Edit, Materials, Sample declarations and project requests (**+ Request a project** is now a button that opens the window).
- New search boxes on a project's Items tab and on Requests to decide. Your search is kept for you.
- On a project's Proteins, complexes & ligands tab, **Add an existing record** is now above the list.
- **Hand the project over**: the new owner is chosen in the person picker (type to search) instead of a drop-down.

## 17/12/2026 (version 0.1.41)
- On a project request you pick your PI by typing the name.

## 17/12/2026 (version 0.1.39)
- Sharing a project and choosing a sample's PIs and users is done in boxes of names: click or drag a name. The type list, search box and **Add** and **Remove** buttons on the Sharing tab are gone.

## 08/12/2026 (version 0.1.31)
- No more "are you sure?" questions: removing or lowering a share, handing a project over and making a project your ALL place happen as soon as you click. Only deleting a project, a material or a sample declaration still asks first, because it cannot be undone.

## 08/12/2026 (version 0.1.30)
- An administrator can now make each Science tab hidden, read-only or open for you. Nothing has changed until they do.

## 04/12/2026 (version 0.1.26)
- New **Sample declarations**: say what a sample is (name, function, source and expression organism), with its PIs and users, inside a project. There is a new tab, and a **Samples** tab on each project.
- On-screen help: a "?" on each tab row and "i" tips on fields and columns (from version 0.1.25).

## 04/12/2026 (version 0.1.24)
- CrystalEye can now list the projects you may see, so it can link crystallisation plates to them.

## 03/12/2026 (version 0.1.23)
- New look matching MFF's new layout, with dark mode.

## 03/12/2026 (version 0.1.20)
- Share a project with people or groups already when you create it.
- New **History** tab on a project: every change, who made it and when.
- The owner can delete a project for good, after typing its number. Files and other modules' data are kept.

## 03/12/2026 (version 0.1.18)
- PIs, staff-level positions and facility staff create projects straight away, without asking for approval.

## 27/11/2026 (version 0.1.15)
- No limit on how many projects you may create once you have one.

## 27/11/2026 (version 0.1.12)
- If you have no project yet, ask for one on the new **Project requests** tab. You are told when it is decided.
- Science warns you before removing someone's last project access.

## 27/11/2026 (version 0.1.10)
- The **Project template** holds work done before projects existed.

## 27/11/2026 (version 0.1.9)
- Every table sorts up or down by any column, and remembers your choice.

## 23/11/2026 (version 0.1.5)
- First version: projects with owners and sharing, proteins, complexes and ligands, and the jobs other modules add to a project.

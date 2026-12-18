---
title: cryoSPARC
audience: all
updated: 12/12/2026
---

Shows cryoSPARC's project folders, grouped by research group.

## What you see {#what-you-see}

- **Dashboard**: discs, size per group, projects by state (the totals line reads **Active projects (attached): N**), and how up to date the figures are.
- **Projects**: one row per project folder with files, links, size, state and who it is shared with. Search by title, folder, number or owner. Open a row for details.
- **Shared with** points out people who are not in the project's group.
- **Recount** in an opened row counts that folder again.

**Projects** in more detail:
- Three figures at the top:
  - **Active projects (attached)**: only attached projects are counted; detached, archived and other projects are not. It also says how many are not in a group;
  - **On disc**, the total size of what was counted;
  - **Shared outside their group**. Click it to show only those projects; click it or **Projects** again to show them all.
- Filters are buttons, each with its count: **State** (All, Attached, Detached, …) and **Disc** (shown when there is more than one disc).
- One table per research group, "Not assigned" first. Each group's bar says "N active (attached) of M folder(s)". Click a group's bar to fold or unfold it.
- The tables are as wide as the page and nothing is hidden: long paths wrap, a project's notes are written under its state, and the column names stay at the top while you scroll.

"No record" means MFF has seen no cryoSPARC record for a folder. It does **not** mean the folder is safe to remove.

## Classification {#classification}
The **Classification** view, beside Dashboard and Projects, lists cryoSPARC's projects and users so they can be checked before anything is done with them. Nothing is changed in cryoSPARC. A new MFF project name saved here creates that MFF project (see [Editing](#classification-correct)).

- At the top, two buttons choose what to classify: **cryoSPARC projects** or **cryoSPARC users**, each with its number.
- Three large counts: **To do**, **Done** and **All**. Click one to show those rows. The bar beside them shows how much is done.
  - A project is done when it has an MFF owner and a real MFF project linked to it.
  - A cryoSPARC user is done when it has an MFF account, or is set to have none.
- The **Only show:** buttons narrow the list further, each with its count. **Everything** removes the narrowing.
  - For projects: No owner, Owner only proposed, No MFF project, Datasets found, Datasets proposed, No dataset found, Not validated.
  - For users: No MFF account, Set by hand, Matched automatically.
- **Search** looks at everything in the rows.
- **Read again**, at the top right, reads cryoSPARC again. Beside it, "Read <date>" shows when cryoSPARC was last read.
- The table is as wide as the page and shows everything: long text wraps and the page itself scrolls. The column names stay at the top while you scroll. Every column has the two sort buttons.
- You see only the projects cryoSPARC shares with you. Administrators and developers see all of them.
- Everything you chose (projects or users, To do/Done/All, Only show, search, ticks and sort) is kept when you leave and come back.

**Project columns**
- **cryoSPARC project**: number, title, state and folder.
- **Created**.
- **Made from**: whether datasets were found, the datasets that count, and the import jobs with their paths. **Change datasets** is here.
  - For each import job, MFF takes the folder named right after the year in its path (for example `.../2026/<sample folder>/...`) and looks for the Raw data dataset of that name. Data has moved between discs, so the folder name is used, not the full path.
  - **Datasets found**: a dataset has exactly that name. **Datasets proposed**: no dataset has that name, and the closest name with the same date at its end is offered (a typo, a renamed folder or a stray space); check it. **No dataset found**: nothing close enough, or the path has no year in it (for example an upload folder).
  - When datasets are set by hand, "Found automatically: …" under them shows what MFF found by itself.
- **Access in cryoSPARC**: who has access and their MFF account. ★ marks the proposed owner: the one person with access other than MFF's own cryoSPARC account.
- **MFF owner**.
- **MFF project**: the MFF project this cryoSPARC project goes into, shown by number and title.
- **Status**: To do ("no owner or no MFF project yet") or Done ("owner and MFF project set"), and the Validated tick.

For **cryoSPARC users**, the MFF account is found by the same user name, or else the same e-mail address. Under the current account, "How it was matched" shows "Automatic match: …", by user name or e-mail.

### Editing {#classification-correct}
Administrators and developers can edit, as in a spreadsheet. Other people see the changes but cannot make them.

<!-- staff -->
MFF sends training examples from cryoSPARC to the AI module's Training data page, as the last administrator or developer who opened this view, or as the first active developer if nobody has opened it. The examples are 2D class averages that were kept or rejected, and CTF fits that were accepted or rejected in curation. They carry no project, sample, person, job or folder name.
<!-- /staff -->

- Click an **MFF owner** or **MFF project** cell, or move to it with the arrow keys and press Enter or just start typing.
- **Enter** saves and goes to the row below. **Tab** saves and goes to the next cell. **Esc** gives up.
- Every change is saved at once. The cell then says "Saving…", "✓ Saved", or "Not saved:" with the reason and a **Try again** button.
- **MFF owner:** type part of a name or user name and pick from the list. The list has every MFF account, including no-login contacts (marked "no login") and disabled accounts (marked "disabled").
  - An owner who is only proposed is shown in italics, "proposed from cryoSPARC, not accepted yet", with an **✓ Accept** button.
  - In the list, **✓ Accept the proposal** and **↺ Back to the proposal** do what they say.
- **MFF project:** pick an existing MFF project (type its number or part of its title), or type a new name. A name that no MFF project has shows as "＋ Create the MFF project “…”"; saving it creates that MFF project, owned by the row's MFF owner, and links the row to it. The cell then shows the project's number and title, like a picked one. In the list, the owner's own projects come first, and archived ones are marked.
  - Typing the title or number of an existing MFF project links that project; nothing new is created. The same name typed on several rows (capitals do not matter) gives one MFF project, not several.
  - **✕ Remove the MFF project** takes it away.
  - The MFF project needs an MFF owner first, whether you pick an existing project or type a new name. If the owner is only proposed, saving the MFF project also accepts that owner (the box says so).
  - If MFF cannot create the project, the row says "Not saved:" and why, and nothing is saved.
  - Names saved before this version ("New name") are turned into MFF projects automatically: rows with the same name share one project, owned by the MFF owner of the row whose name was saved first. Until that is done, the cell says "Not an MFF project yet", and why if it failed.
  - A row counts as Done when it has an MFF owner and a real MFF project linked to it. A name that says "Not an MFF project yet" is still To do, and the "No MFF project" filter shows it.
  - If your MFF cannot create projects yet, a notice at the top says so: pick an existing MFF project until MFF-core is updated.
- When a project becomes done while you are on **To do**, it leaves the list, a line says so, and the cursor moves to the next row.

**Many rows at once**
- Tick a row, then Shift-click another to tick every row between them. The box in the head row ticks every row shown.
- A bar then appears at the bottom of the window. For all ticked rows it can set the **MFF owner** (type and pick), **Set the MFF project of all of them** (the same list as in the cell), **Accept proposals**, **Mark validated**, **Set dataset…**, or **Untick all**.
  - **Set the MFF project of all of them**: the same. A new name creates one MFF project, owned by the MFF owner of the ticked rows.
- A line then says what was changed, and which rows were left out and why.

**cryoSPARC users**
- The **MFF account** cell is edited the same way. Its list also has **✕ No MFF account** and **↺ Back to the automatic match**.
- The bottom bar has **Accept the automatic matches**.

## A disc that is not coming back {#remove-disc}

If a disc is not mounted, the cryoSPARC tab says "The disc at … is not mounted." and keeps the last figures of its folders. If the disc has been retired and will not come back, a cryoSPARC manager can press **Remove disc**, on the disc's row in the **Discs** table of the Dashboard or beside the warning. MFF then forgets that those folders were on that disc, and the warning goes away. Nothing is deleted, on any disc or in cryoSPARC. Folders that cryoSPARC still has a project for stay in the list as "Unknown, not available" until the project is dealt with in cryoSPARC. If the disc is mounted again, MFF finds it at the next reading.

<!-- staff -->
## Managing cryoSPARC projects {#cryosparc-manage}
These need the permission "cryoSPARC: manage".

- **Add folder** adds a folder to search for projects. **Recount all** counts every folder again.
- A group is usually taken from the folder name. Where it is not, choose it in the row: it is saved at once, and the row says "Saving…", "✓ Saved" or why not.
- For several projects: tick them (Shift-click ticks every row between), then in the bar at the bottom of the window choose the group and click **Assign**, or **Untick all**.
- Actions on a project, when switched on. At present **Delete** and **Remove intermediate files** work only on a test project:

| Action | What happens | Can it be undone? |
|---|---|---|
| Detach | cryoSPARC stops using the project; files stay | Attach again in cryoSPARC |
| Remove intermediate files | Intermediate outputs are deleted, final results kept | No |
| Delete | Jobs, the whole folder and the records are removed | No |
| Delete records | Records of a detached project are removed; files stay, no space is freed | No |

- A greyed button says why in the opened row. Nobody should be using a project while you act on it.
- **Detach** is done on the click. The actions that delete something first show what will go, and may ask you to type the project's number.
- **Outcome unknown**: look in cryoSPARC, then press **Dismiss**.
<!-- /staff -->

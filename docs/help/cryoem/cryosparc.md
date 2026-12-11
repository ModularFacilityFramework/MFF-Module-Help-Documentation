---
title: cryoSPARC
audience: all
updated: 11/12/2026
---

Shows cryoSPARC's project folders, grouped by research group.

## What you see {#what-you-see}

- **Dashboard**: discs, size per group, projects by state, and how up to date the figures are.
- **Projects**: one row per project folder with files, links, size, state and who it is shared with. Search by title, folder, number or owner. Open a row for details.
- **Shared with** points out people who are not in the project's group.
- **Recount** in an opened row counts that folder again.

"No record" means MFF has seen no cryoSPARC record for a folder. It does **not** mean the folder is safe to remove.

## Classification {#classification}
The **Classification** view, beside Dashboard and Projects, lists cryoSPARC's projects so they can be checked before anything is done with them. Nothing is changed in cryoSPARC or in MFF, and no MFF project is made from it.

- **Datasets used**: for each import job, the folder named right after the year in its path (for example `.../2026/<sample folder>/...`), and the Raw data dataset of that name. Data has moved between discs, so the folder name is used, not the full path.
  - **same name**: a dataset has exactly that name.
  - **proposal**: no dataset has that name, and the closest name with the same date at its end is offered. This covers a typo, a renamed folder or a stray space. Check it.
  - **not found**: nothing close enough, or the path has no year in it (for example an upload folder).
- **Classification**: Classified (every import job found by its own name), Proposal (some found only as a proposal), Unclassified (none found, or no import job).
- **Folder**: the project's folder and its number on the cryoSPARC tab.
- **Access**: the owner and everyone the project is shared with, full access or read-only, and the MFF account each one is.
- **Proposed owner**: the one person with access other than MFF's own cryoSPARC account. With more than one, or nobody, it says "To decide".
- **Accounts**: every cryoSPARC user and the MFF account found for them, by the same user name or else the same e-mail address. "No MFF account" means none was found.
- You see only the projects cryoSPARC shares with you. Administrators and developers see all of them.
- The search, the filter, the chosen list and the sort order are kept. **Read again** reads cryoSPARC again; otherwise what was read in the last minute is shown.

### Correcting and validating {#classification-correct}
Administrators and developers can correct the classification before anything is made from it. A correction is kept by MFF and shown instead of what MFF found by itself. What MFF found stays shown in the "(automatic)" columns. Nothing in cryoSPARC is changed, and no MFF project is made yet.

**To do and Done.** The Projects and Accounts lists open on **To do**: what still needs your attention.
- A project is done once it has an MFF owner, an MFF project name, and at least one dataset (or is marked Validated without one).
- A cryoSPARC user is done once it has an MFF account, or is set to **No MFF account**.
- When you save the last missing piece, the row leaves To do by itself.
- Choose **Done** in **Show** to see the finished rows, or **All** to see every row.
- The line above the table counts them: "N to do · N done".
- The buttons for the selected rows act only on the selected rows you can see.

**Many projects at once**
- Tick the rows you want. The tick box in the header selects every row shown, so first use **Show** and **Search** to list the rows you want.
- Then, for the selected rows:
  - **Accept proposals** keeps what MFF proposed:
    - the dataset of each import job, where each job has one;
    - the proposed owner, where that person has an MFF account.
    Nothing you set by hand is replaced. The line under the buttons lists the projects left out, and why.
  - **Set owner…** gives every selected project the MFF account you choose.
  - **Set dataset…** gives every selected project the dataset you pick. Type a few letters of its name.
  - **Set MFF project…** gives the selected projects the name of the MFF project they will go into. Every project needs its MFF owner set first. The name goes to the selected projects of the owner most of them have; the line under the buttons lists the others.
  - **Mark validated** marks the selected projects as checked.
  - **Clear selection** unticks them all.
- **Show** can list: To do, Done, All, Classified, Proposals, Unclassified, Owner to decide (no MFF owner yet), No MFF project name, Validated, or Not validated.

**One project**
- **Datasets:** click **Change**. Type to find a dataset and click **Pick** to add it, or click **Remove**. **Use the automatic ones** goes back to what MFF found.
- **MFF owner:** click **Change** and choose an account. **Use the proposed owner** goes back to MFF's proposal.
- **MFF project:** once the MFF owner is set, click **Change** and type the name of the MFF project this cryoSPARC project will go into. Press Enter or click **Save**. **Remove the name** clears it.
  - As you type, the names this owner already has are offered.
  - Projects with the same owner and the same name will make one MFF project. A name typed with other capitals is saved as the owner already has it.
  - If the owner set by hand is taken away, the name goes too.
  - No MFF project is made yet.
- **Validated:** tick or untick the box. The date and who ticked it are shown.
- Each change is saved at once. Click **Done** to close the cell.

**cryoSPARC users (Accounts)**
- Tick users, then **Accept matches** to keep what MFF matched for them.
- In **MFF account**, click **Change** to:
  - choose the right account;
  - click **No MFF account**;
  - or click **Use the automatic match** to drop your correction.
- **Show** can list: To do, Done, All, users with or without an MFF account, or those set by hand.

Other people see the corrections, but cannot change them.

## A disc that is not coming back {#remove-disc}

If a disc is not mounted, the cryoSPARC tab says "The disc at … is not mounted." and keeps the last figures of its folders. If the disc has been retired and will not come back, a cryoSPARC manager can press **Remove disc**, on the disc's row in the **Discs** table of the Dashboard or beside the warning. MFF then forgets that those folders were on that disc, and the warning goes away. Nothing is deleted, on any disc or in cryoSPARC. Folders that cryoSPARC still has a project for stay in the list as "Unknown, not available" until the project is dealt with in cryoSPARC. If the disc is mounted again, MFF finds it at the next reading.

<!-- staff -->
## Managing cryoSPARC projects {#cryosparc-manage}
These need the permission "cryoSPARC: manage".

- **Add folder** adds a folder to search for projects. **Recount all** counts every folder again.
- A group is usually taken from the folder name. Where it is not, give it by hand, also for several ticked rows at once.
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

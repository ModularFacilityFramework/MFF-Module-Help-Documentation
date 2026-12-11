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
Administrators and developers can correct the classification before anything is made from it. A correction is kept by MFF and shown in place of what MFF found by itself. What MFF found stays shown next to it. Nothing in cryoSPARC is changed, and no MFF project is made yet.

- **A project:** click **Correct** at the end of its row. An area opens under the row.
  - **Datasets:** type in "Find a dataset to add" and click **Add** next to a dataset, or click **Remove** next to one. Each change is saved at once. **Use the datasets found automatically** removes your correction.
  - **Owner:** choose an MFF account. Clear the choice to go back to the proposed owner.
  - **Validated:** tick it when the project's datasets and owner are right. The date and who ticked it are shown in the Validated column.
- **The table:**
  - "Import jobs (automatic)" and "Proposed owner (automatic)" show what MFF found.
  - "Datasets" and "MFF owner" show what counts, with "set by hand" or "automatic" under them.
  - "Show" can list only Validated or Not validated projects.
- **A cryoSPARC user:** open **Accounts**. In "Set by hand", choose the MFF account the user is, or click **No MFF account**. **Use the automatic match** removes your correction. "Automatic match" shows what MFF found by itself.
- Other people see the corrections, but cannot change them.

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

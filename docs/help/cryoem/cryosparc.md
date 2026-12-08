---
title: cryoSPARC
audience: all
updated: 08/12/2026
---

Shows cryoSPARC's project folders, grouped by research group.

## What you see {#what-you-see}

- **Dashboard**: discs, size per group, projects by state, and how up to date the figures are.
- **Projects**: one row per project folder with files, links, size, state and who it is shared with. Search by title, folder, number or owner. Open a row for details.
- **Shared with** points out people who are not in the project's group.
- **Recount** in an opened row counts that folder again.

"No record" means MFF has seen no cryoSPARC record for a folder. It does **not** mean the folder is safe to remove.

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

---
title: CryoEM
audience: all
updated: 23/12/2026
---

The CryoEM module is where you write a request for microscope time or a session report, and follow your data from the microscope to cryoSPARC.

## What is where {#what-is-where}
| Tab | What it is for |
|---|---|
| **Forms** | Write a BAG time request or an eBIC session report and export it as a Word file (needs the Forms right) |
| **Grid boxes** | The online grid box form: which grids were made, how, and where the box is kept (needs the Grid boxes right) |
| **Experiments** | One place per visit to a facility: its samples, decisions and grid preparation (needs the Experiments right) |
| **EPU import** | Sessions that arrived from the microscope, and copying them |
| **Raw data** | The datasets on the facility's discs, and export to cryoSPARC |
| **cryoSPARC** | The cryoSPARC project folders, their sizes and who they are shared with |
| **TemControl** | Remote control of the microscope |
| **Storage** | Where the cryo-EM pucks are kept: one column of slots, the puck in each slot and where it is now (needs the Storage right) |
| **Setup** | The list of grid box colours (for administrators and developers by default) |

Each tab has its own help page. Export to cryoSPARC, a button in Raw data, has one too.

## Projects at the top of the page {#projects}
Forms belong to a project. Pick the project in the tabs at the top; the Forms tab then shows that project's records, and a new record is saved in it. Samples are made and changed in Science.

- If you can only read a project, its records are greyed and the reason is shown.
- To move a saved record, open it, press **Move to another project…**, pick the project and save.
- Records made before projects existed are under the **Project template** tab.
- EPU import, Raw data and cryoSPARC show the facility's discs and are not filtered by project.

## How to start {#how-to-start}
1. Open **CryoEM** in the menu.
2. To describe a new sample, make it in Science (**Sample declarations**). The CryoEM tabs then use it.
3. To ask for microscope time, open **Forms**, press **+ New form** and choose **eBIC sample proposal**.
4. To look at your data, open **Raw data** and search for your dataset.

You only see the tabs you have access to. Access is given on MFF's Access page (Setup, Preferences, Access); if a tab is missing, ask facility staff. Each right can be given as **read** or **write**. Read shows the tab; changing anything on it needs write.

## Good to know {#good-to-know}
- The page remembers the tab you were on, your filters and sorting, and unsaved proposal, session report and export forms, also after you reload.
- Every table column has two sort buttons, up and down.
- Dates are written day, month, year.

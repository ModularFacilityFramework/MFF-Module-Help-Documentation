---
title: Setup
audience: all
updated: 15/12/2026
---

Choose the folder that holds the home folders, the folders of the two shares, and when they are counted.

## What to do {#what-to-do}
1. Press **Choose...** and pick the base folder.
2. Tick the days and choose the time. Nothing is counted if no day is ticked.
3. Press **Save**. The list of folders appears within a minute or two; sizes appear after the first count.

Choose a quiet time, such as a weekend night: a count reads every home folder.

## sbl-data and sbl01 {#shares}
Choose each folder with the folder picker. **Clear** leaves that share out.
- **sbl-data folder**: where sbl-data is mounted on the server.
- **sbl01 folder**: where sbl01 is mounted on the server.
- **Folder for the copies**: the folder inside sbl01 that holds the copies of the home folders.

### When the shares are measured {#share-times}
Tick the days and choose the time at which the sizes on the shares are measured. sbl-data is measured first, then sbl01. As for the home folders, nothing is measured if no day is ticked.

You need write access to this page to press **Sync** and **Cancel** on the Home folders tab (administrators and developers always have it).

<!-- staff -->
## For staff {#for-staff}
Counting is done by a small helper program that the administrator of the server installs once. It must be set to the same base folder. If the Home folders tab says that the helper could not be started, is not set up correctly or is set to another base folder, ask that administrator.

The sync program on the server has its own settings file. It must name the same Linux homes folder and the same folder for the copies as chosen here, or the syncs are refused.

If the server was off at the chosen time, the count still starts if it comes back within an hour. Otherwise it waits for the next chosen day.
<!-- /staff -->

---
title: Setup
audience: all
updated: 15/12/2026
---

Choose when the sizes are counted by themselves. Nothing here has to be set for the home folders to be measured: you can press **Update** on the Home folders tab at any time.

## What to do {#what-to-do}
1. The base folder is the folder that holds the home folders. It is the one the server's counting helper is set to, and it is shown as "(set on the server)". You do not need to choose it.
2. If you want the home folders counted by themselves every week, tick the days and choose the time. The schedule is optional: with no day ticked, nothing is counted on a schedule.
3. Press **Save**.

Choose a quiet time, such as a weekend night: a count reads every home folder.

## sbl-data and sbl01 {#shares}
Choose each folder with the folder picker. **Clear** leaves that share out.
- **sbl-data folder**: where sbl-data is mounted on the server.
- **sbl01 folder**: where sbl01 is mounted on the server.
- **Folder for the copies**: the folder inside sbl01 that holds the copies of the home folders.

### When the shares are measured {#share-times}
Tick the days and choose the time at which the sizes on the shares are measured. sbl-data is measured first, then sbl01. As for the home folders, the schedule is optional: with no day ticked, nothing is measured on a schedule.

You need write access to this page to press **Sync** and **Cancel** on the Home folders tab (administrators and developers always have it).

<!-- staff -->
## For staff {#for-staff}
Counting is done by a small helper program that the administrator of the server installs once. The base folder shown on this page is the folder the helper is set to. If the Home folders tab says that the helper could not be started or is not set up correctly, ask that administrator. If it says the counting helper's folder changed, press **Update** again: this is rare, and happens only if the helper's own file was changed while the program was running.

The sync program on the server has its own settings file. It must name the same Linux homes folder and the same folder for the copies as chosen here, or the syncs are refused.

If the server was off at the chosen time, the count still starts if it comes back within an hour. Otherwise it waits for the next chosen day.
<!-- /staff -->

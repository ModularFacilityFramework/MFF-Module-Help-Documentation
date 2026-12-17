---
title: What's new
audience: all
updated: 17/12/2026
---

## 17/12/2026 (version 0.1.15)
- Coming: The daily report covers only backups run in MFF and copies to the second share made from MFF. Backups made outside MFF (by a scheduled job on the server) are not included. It says which finished, failed or did not start, and names a Borg that nobody ran. "Did not start" means the run was refused, or was still waiting in the queue at the end of the day. Archive-only Borgs are left out. "No backup recorded in MFF" means nothing was run or copied from MFF that day. See [Borg](backup/borg#daily-report).

## 15/12/2026 (version 0.1.12)
- The Home folders tab has an **Update** button that measures every home folder at once. The weekly schedule on Setup is now optional, and the base folder is the one the server's counting helper is set to, so nobody has to choose it.

## 15/12/2026 (version 0.1.8)
- New **Borg** tab: one card for each Borg archive, with its state, its size and its newest archive, and a **Run** button to make a new archive and remove old ones.

## 15/12/2026 (version 0.1.5)
- The Home folders tab has two new tables: what is on the University file share sbl-data, and the copy of the Linux homes on sbl01, with a **Sync** button for each home folder. Setup has the folders of the two shares and the days and time at which they are measured.

## 15/12/2026 (version 0.1.3)
- First version: the Home folders tab and its Setup tab.

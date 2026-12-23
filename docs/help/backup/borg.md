---
title: Borg
audience: all
updated: 18/12/2026
---

This tab shows the Borg archives of the facility, one card for each, and can make a new archive. It is for administrators and developers, and for anyone the Access page gives the page `borg` to.

## The cards {#cards}
Each card shows the last **saved** read of the archive, with its date. It also has the rows **Folders backed up** (every source folder, one on each line), **Left out** (every pattern, only if there are any) and **Archive location**. Everyone who can see the tab sees them. Opening the page reads nothing. The server reads every archive every 6 hours, after a run, and after the settings of that Borg are changed.

A read that cannot be made does not replace the last good figures: the card keeps them and says so. An archive that is empty, missing, not mounted or locked is never shown as healthy, and never as 0.

## The states {#states}
| State | Meaning |
|---|---|
| Running | A run is making a new archive now |
| Waiting | A run is in the queue |
| Not read yet | The archive has not been read yet |
| OK | The archive was read. For an active Borg, the newest archive is under 2 days old. A Borg set to **Archive only** is OK whatever the age |
| Overdue | There has been no new archive for 2 days |
| The last run did not finish well | The last run started from here failed or was stopped |
| Empty | The archive holds no archives |
| Missing | The archive folder is not there |
| Not mounted | The disc or share that holds the archive, or a folder it saves, is not mounted on the server |
| Not a Borg archive | The folder is not a Borg archive |
| Locked | Another Borg is using the archive, or stopped badly. The card says which computer and process, and since when |
| Could not be read | The read failed; the card says why |
| Borg not installed | The server has no Borg program |

## Run {#run}
**Run** makes a new archive, then removes old ones by the keep rules (see [Setup of a Borg](backup/borg#setup-window)). It works in the background, one Borg at a time. A card shows its progress and a **Cancel** button; **Show the log** and **Hide the log** open and close its log. Runs that are waiting are kept if the server restarts.

A run is careful:
- It never makes a new archive when the archive folder is missing.
- It stops if the archive, or a folder it saves, is not mounted.
- It never breaks a lock.
- It removes only archives whose name starts with what is set in **Archive name starts with**.

A folder that is mounted from somewhere else inside a source folder (for example a network share inside a home folder) is not backed up.

A Borg set to **Archive only**, for example for a computer that has been retired, has no **Run** button. It is read without writing into it, and it is never changed.

## Setup and Add a Borg {#setup-window}
The **Setup** button of a card opens a window with the settings of that Borg. The window is wide, and its folder boxes show every line. **Add a Borg** adds a card. The settings are:
- **Name**: what the card is called.
- **What it does**: **Active**, where **Run** backs up and removes old archives, or **Archive only**, where the archive is kept, never run and never pruned.
- **Source folders**: the folders to save, one on each line. Only folders on the server's allowed list can be chosen.
- **Leave out**: patterns for what to leave out, one on each line, for example `/var/cache/*`.
- **Archive location**: where the archive is. It must already be a Borg archive and be on the server's allowed list. A run never creates it.
- **Compression**: lz4 is fast; zstd, zlib and lzma make smaller archives but are slower.
- **Archive name starts with**: every archive that a run makes starts with it. Removing old archives touches only names that start with it. So two Borgs in one archive need different prefixes, and a prefix must not start the same way as another one's.
- **Keep** (daily, weekly, monthly): how many daily, weekly and monthly archives are kept. The others are removed. They cannot all be 0. Borg does not give the disc space back until a "compact" is made, and MFF does not do that.

Press **Save** to keep the changes. **Cancel**, the × and Escape close the window without saving. Text you have typed and not saved is kept for you until then.

## Reading a card {#reading}
- **Last backup**: the date of the newest archive and how old it is, and the result of the last run started from here. "Done, with warnings" means, for example, that a file changed while it was being copied, as happens with the folder of a database that is running.
- **Archives**: the number, the newest and the oldest. Unfinished "checkpoint" archives come from a run that was stopped.
- **Stored**: the disc space the archive uses. The number of files is known only after a run started from here.
- **Free space**: not shown for a network share, such as the University share.
- **Last check**: no check is ever made from here. It shows "None recorded".
- **Read**: when the archive was read, and with which version of Borg.

## Questions {#questions}

### Why does it say "Locked"? {#locked}
Another Borg is using the archive, or one stopped badly. Ask an administrator. MFF never breaks a lock.

### Why does it say "Not mounted"? {#not-mounted}
The disc or share that holds the archive, or one of the folders it saves, is not mounted on the server. Nothing is changed until it is mounted again. Ask an administrator.

### Why did a run not start? {#no-run}
A run does not start when:
- the archive folder is missing;
- the folder is not a Borg archive;
- the archive, or a folder it saves, is not mounted;
- a folder it saves is missing or empty;
- the archive is locked;
- Borg is not installed on the server;
- another run is busy (it then waits in the queue).

The card says which one.

### Does it check or restore an archive? {#check-restore}
No. MFF reads, makes and removes archives. It never checks one and never restores one.

## In the daily report {#daily-report}
The daily report covers only backups run in MFF and copies to the second storage server made from MFF. Backups made outside MFF (by a scheduled job on the server) are not included. It says which finished, failed or did not start, and names a Borg that nobody ran. "Did not start" means the run was refused, or was still waiting in the queue at the end of the day. Archive-only Borgs are left out. A day with nothing run is fine (green) and reads "No backup run from MFF."

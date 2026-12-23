---
title: Home folders
audience: all
updated: 17/12/2026
---

This tab has four tables. The first two list the Linux home folders, one row for each, with its owner, its size and its number of files: people's folders first, house-keeping folders second. Below them come [what is on the file share](backup/homes#file-share) and [the copy of the Linux homes on the second storage server](backup/homes#mirror). The headings of these two tables show the names of the folders chosen in [Setup](backup/setup#shares).

## Reading the table {#reading}
Each of the four tables (people's home folders, house-keeping folders, the file share, and the copy on the second server) has a search box above it. It filters the rows as you type, looks at every column (dates as day/month/year), and the text is remembered for you when you leave the page or reload.

- **Size** is the disc space used. It can differ from the length of the files added together.
- **Files** counts everything that is not a folder. A file with several names (hard links) is counted once.
- **Last measured** is the date and time (dd/MM/yyyy HH:mm) that folder was last measured. Opening the page does not count anything: it shows the last saved figures.
- **no account** means that the owner has no account on the server any more. The number shown as the user name is the old account's number.

Use the arrows in a column heading to sort.

## Update: measure the sizes now {#update}
**Update** measures the size of every home folder at once. You do not need to set anything up first. You need write access to this page to see the button (administrators and developers always have it, and an administrator can give it to others on core's Access page). People who may only look do not see it.
- The folders are measured one after another, and each size appears in the table as soon as it is known. A full count can take several hours (about 3 hours on the real disc).
- The page shows how many folders are done, also after you leave it and come back.
- Until a folder's new size arrives, its earlier size and date stay.
- If you press the button again while a count is running, nothing new starts.
- If the page says "A count is already running on the server", someone or something else is already measuring. Press **Update** again when it has finished.

## When figures are old or missing {#old-figures}
- A count can take hours. While one runs, the line at the top says how many folders are done.
- If a folder cannot be counted in full, its earlier figures stay and the row says why.
- A new folder shows "not yet" until the next count.

## House-keeping folders {#housekeeping}
These are folders that are not a person's home, for example shared software. If you have write access to Setup, tick or untick **House-keeping** in a row to move the folder to the other table. The choice is saved at once.

## The file share {#file-share}
This table is headed **File share:** and the share's name. It shows what is on the University file share chosen in Setup. MFF only reads it and never writes to it.

One row for each:
- person folder in the folder for people who have left, with its group, folder, user name and name. The user name and the name are taken from the folder name, written `<user name>_<Human Name>`. A folder that does not follow that pattern shows only its name;
- folder in the folder of system disc backups;
- other top-level folder;
- group, for the files lying loose in the group's folder, shown as "(loose files)".

New folders appear by themselves within the hour.

- **Size (file length)** is the length of the files added together, not disc space used: a network share cannot report that reliably. The space left on the share belongs to the University and is not shown.
- The figures come from a saved count on the schedule set in [Setup](backup/setup#share-times). It counts one folder at a time, gently. Opening the page counts nothing.
- "not yet" means the folder has never been measured. It never means 0.
- If a count fails or is only partly done, or the share is not mounted on the server, the last good figures stay and the row says so. A line at the top says that the share is not mounted at the moment and that these are the last figures that were saved.

## The copy of the Linux home folders {#mirror}
This table is headed with the name of the second storage server, followed by **: copy of the Linux home folders**. That server holds a copy of the Linux home folders. One row for each folder, with the **Sync** button at the end.

- **Size on Linux homes (disc space)** is disc space used. **Size on the second server (file length)** is the length of the files. The two are not comparable byte for byte.
- **Last successful sync** is the last successful sync of that folder.
- **State** says what is happening to the folder (see below).
- The sizes on the second storage server are measured after the file share count on the same schedule, and for one folder after its sync, but only when no sync is waiting.
- If the second storage server is not mounted, the line at the top says that these are the last figures that were saved and that nothing can be synced.

## Sync {#sync}
**Sync** copies the new and changed files of that one home folder to the second storage server, and deletes from the copy what has been removed from the Linux home. Nothing above or beside that folder is touched.

The deletion from the copy cannot be undone, so you are asked once to confirm. Only people with write access to Setup see the **Sync** and **Cancel** buttons. Administrators and developers always have it, and an administrator can give it to others on core's Access page.

A network share that is mounted inside a home folder (for example an H drive) is not entered. Its contents are not copied, and anything already on the second storage server inside that folder is neither updated nor deleted.

- One sync runs at a time for the whole facility, because the second storage server is on a slow network. Further clicks wait in a queue: "Waiting, number n in the queue". The queue survives a restart of the server.
- **Cancel** takes a waiting sync out of the queue, or stops the one that is running.
- A second click on a folder that is already waiting is refused.
- After a restart of the server, a sync that was running shows "Stopped before the end". It is not started again by itself: press **Sync** again.

### The states {#sync-states}
| State | Meaning |
|---|---|
| Running | With the percentage done, the size so far and the number of files copied, for example "Running: 40%, 1.2 GiB so far, 300 files copied" |
| Waiting | In the queue, for example "Waiting, number 2 in the queue" |
| Done | The copy is up to date |
| Done, n files not copied | The second storage server cannot store some file names, for example names with a backslash |
| Some files on the Linux home could not be read; nothing was deleted from the second storage server this time | The new and changed files were copied, but nothing was removed from the copy. This run is not counted as the last successful sync |
| Failed | "Failed:" and the reason (see below) |
| Cancelled | Someone cancelled it |
| Stopped before the end | The server restarted during the sync |
| Not synced yet | Never synced |
| Never synced from here | The folder is on the second storage server, but this page has never synced it |

### When a sync fails {#sync-problems}
The reason is shown on the row:
- The Linux home folder is empty, cannot be read, or is gone. Then nothing is changed on the second storage server: an empty home is never copied over a copy that has files in it.
- The second storage server is not mounted.
- The folder that holds the copies is missing on the second storage server.
- The sync program on the server is missing, or is set to other folders than the ones chosen in Setup. Ask the administrator of the server.
- Another sync is already running.

<!-- staff -->
The names of files that could not be copied are in the server log.
<!-- /staff -->

### Folders that are only on the second storage server {#only-mirror}
A folder that exists only there, for example an old home, is listed as "Not on Linux homes". It has no **Sync** button.

### Names that differ only in capital letters {#case-names}
The second storage server treats names that differ only in upper and lower case as one name, but the folders hold different things, for example a name in small letters on the Linux homes and the same name with a capital on the second server. Both rows say "Not synced: ... has the same name apart from upper and lower case" (when several names clash, they are listed with commas) and have no button. If you press **Sync** on such a folder anyway, the page says that the server treats this name as the same as another folder that differs only in upper and lower case, and to sort that out first. Someone has to sort the names out first.

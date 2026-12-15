## homes
- folder: The name of the folder.
- owner: The Linux user name of the owner, or the account number if there is no account any more.
- name: The owner's name, from their account on the server.
- size: Disc space used, not the length of the files.
- files: Everything that is not a folder. Hard links are counted once.
- measured: When this folder was last counted in full.
- housekeeping: Tick for a folder that is not a person's home.
- update: Measures the size of every home folder now, one after another; a full count can take hours. Each size shows as soon as it is known. Pressing it again while a count runs starts nothing new.
- sbldata_group: The group folder on sbl-data that the folder belongs to.
- sbldata_folder: The name of the folder on sbl-data.
- sbldata_user: The user name, taken from a folder name written user name_Human Name.
- sbldata_name: The person's name, taken from the folder name. Empty when the folder name does not fit the pattern.
- sbldata_size: The length of the files added together, not disc space used. "not yet" means never measured.
- sbldata_files: Everything that is not a folder.
- sbldata_measured: When this folder was last counted. A failed count keeps the last good figures.
- sbl01_folder: The name of the home folder.
- sbl01_name: The owner's name.
- sbl01_source: Disc space used on the Linux homes.
- sbl01_target: The length of the files on sbl01. It is not comparable byte for byte with the Linux homes size.
- sbl01_synced: When this folder was last synced successfully.
- sbl01_state: What is happening to this folder: waiting, running, done, or why the last sync failed.
- sbl01_sync: Copies this home to sbl01 and deletes from the copy what was removed from the Linux home. One sync runs at a time.


## setup
- sbldata_base: The folder where sbl-data is mounted on the server. Clear leaves the share out.
- sbl01_mount: The folder where sbl01 is mounted on the server. Clear leaves the share out.
- sbl01_copy: The folder inside sbl01 that holds the copies of the home folders.
- share_days: The days on which the sizes on sbl-data and sbl01 are measured.
- share_time: When the measuring starts, in the server's time. sbl-data first, then sbl01.
- base_folder: The folder that holds all the home folders. It is the one the server's counting helper is set to, so you do not need to choose it.
- count_days: The days on which the home folders are counted by themselves. Optional: with none ticked, nothing is counted on a schedule.
- count_time: When the count starts, in the server's time.

## borg
- borg_last_backup: The date of the newest archive and its age, and the result of the last run started from MFF. "Done, with warnings" means a file changed while copying, as with a running database.
- borg_archives: How many archives there are, the newest and the oldest. Unfinished "checkpoint" archives come from a stopped run.
- borg_size: Disc space the archive uses. The number of files is only known after a run started from MFF.
- borg_free: Free space where the archive is. Not shown for a network share such as the University share.
- borg_check: No check is ever run from MFF, so this shows "None recorded".
- borg_read: When the archive was read, and with which version of Borg.
- borg_name: What this Borg is called on its card.
- borg_mode: Active: Run backs up and removes old archives. Archive only: kept, never run or pruned, and read without writing into it.
- borg_sources: The folders to save, one per line, from the server's allowed list. A folder mounted from elsewhere inside one (for example a network share in a home folder) is not backed up.
- borg_excludes: What to leave out, one pattern on each line, for example /var/cache/*.
- borg_repo: The archive folder. It must already be a Borg archive and be on the server's allowed list. A run never creates it.
- borg_compression: lz4 is fast. zstd, zlib and lzma make smaller archives but are slower.
- borg_prefix: Every archive a run makes starts with this, and removing old ones touches only these names. Two Borgs in one archive need different prefixes.
- borg_keep: How many daily, weekly and monthly archives are kept; the rest are removed. They cannot all be 0. The disc space is not given back until a compact, which MFF does not do.

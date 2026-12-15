## homes
- folder: The name of the folder.
- owner: The Linux user name of the owner, or the account number if there is no account any more.
- name: The owner's name, from their account on the server.
- size: Disc space used, not the length of the files.
- files: Everything that is not a folder. Hard links are counted once.
- measured: When this folder was last counted in full.
- housekeeping: Tick for a folder that is not a person's home.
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
- base_folder: The folder that holds all the home folders.
- count_days: The days on which the home folders are counted.
- count_time: When the count starts, in the server's time.

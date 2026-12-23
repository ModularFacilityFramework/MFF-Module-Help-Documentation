---
title: Setup tab
audience: staff
updated: 23/12/2026
---

# Setup tab {#setup-tab}

For administrators and developers. Everything that used to be edited by hand in files is here and is saved in MFF. Add and Edit open a window; Save closes it. Nothing asks "are you sure".

## Last run {#last-run}
The first box of the page shows the latest run: a chip with its state (**Running**, **Done**, **Failed**, or **Stopped before it ended**, which means MFF was restarted while it ran: read the log, then run it again), its name and its date, the **Apply** button next to them, and its live log below, including the full output of npm. A run started by **Update**, **Roll back**, **Apply**, **Update scripts** or **Look for new versions** shows here at once, at the top of the page. While a run goes on, those buttons are off. They are also off if you only have read access to this tab.

## Places {#places}
Three places the module itself uses, saved in MFF: where it keeps its own files (its copy of the setup scripts, the files it writes for them and the logs), and where today's setup settings and folder list are read from. The old files are only read, never changed. Press **Edit** to change a place; **Use the usual place** puts the usual one back. **Import** copies the settings and folders found in the two old files into MFF: values with the same name are replaced, folders with the same name get the new path, nothing is removed. Do this once, on first use.

## Setup scripts {#scripts}
CCP4 Cloud is installed and configured by the ccp4cloud-setup scripts from CCP4 (Harwell). MFF keeps its own copy.
- **From** is the address of the scripts on CCP4's GitLab.
- **Version** shows which copy MFF has (short id, date and title), or "Not copied yet".
- **Local restart change** shows **In place**, **Not applied** or **Does not fit the new scripts** (see below).
- **Check GitLab** asks whether a newer version exists and says "GitLab has N newer changes.", "The scripts are up to date." or "GitLab could not be reached."
- **Update scripts** (or **Copy scripts** the first time) takes the newest version and puts the facility's own change back on top of it.

## Local restart change {#local-restart-change}
The facility changes one thing in the scripts: a restart stops everything and then starts it again, instead of "restart all". MFF keeps that change and puts it back after every update. If CCP4 changes the same lines one day, the chip shows "Does not fit the new scripts" and the restart still uses CCP4's own version: tell the developer.

## Versions of CCP4 Cloud {#ccp4-cloud}
The **CCP4 Cloud** box has these lines:
- **Front end**: whether CCP4 Cloud's front end is running and which config file MFF read its settings from. If it is not running, the line says so.
- **Installed**: the version of the code on the server, its short id, its date and, for a release, its name.
- **Running**: the version and the CCP4 version the running programs report, and their state. "The front end does not answer." means CCP4 Cloud is stopped or restarting. "The programs have not been restarted since the files changed." means the files and the running programs differ: press **Apply** to restart them.

Below is a search box, **Look for new versions**, and the table of versions you can go to, with Version, Name, Date and Status (every column can be sorted). The names are: *CCP4 release …* (CCP4's own published releases), *CCP4 master (latest)* and *CCP4 develop (latest, not a release)*, and *Earlier on this server* (places the server has been at before). Status says **Installed**, **Newer** or **Older**.

**Look for new versions** reads CCP4's GitLab for new releases; nothing is ever sent to it. If some tags on this server differ from CCP4's, the log says "N tag(s) differ from CCP4's and were kept as on this server": that is not an error. If it says CCP4's GitLab could not be reached, try again later.

**Update** installs a newer version and **Roll back** goes back to an older one, including the one installed before. A click acts at once. MFF puts that version in place on the server, installs the packages only when the package files differ, runs the install's own update script (which restarts the CCP4 Cloud programs), and asks CCP4 Cloud which version it now reports. The version you chose stays: it is not replaced by CCP4's latest master afterwards. The output is in the **Last run** box at the top of the page. Files that belong to the server and are not part of CCP4 Cloud's code (for example `.idea` and `.pm2`) are left alone. Everyone using CCP4 Cloud is signed out when the programs restart.

**Which CCP4.** Choosing a version also moves the server to the CCP4 it needs, and nothing has to be typed. Version 1.8.017 and newer run on CCP4 10; older versions run on CCP4 9. Updating to 1.8.017 moves the server from CCP4 9 to CCP4 10, and going back to 1.8.015 puts CCP4 9 back. Under such a version the table says "The server will move from CCP4 9 to CCP4 10." The move is done through the Settings (the CCP4 folder) and the setup's install, so that the start files and the update script use that CCP4; the log says so. When an update moves the server to another CCP4, nothing has to be done first: MFF copies today's settings into MFF and copies the setup scripts by itself if it does not have them yet; the first update then takes longer, and the Last run log says so. **Import** and **Update scripts** are no longer needed before an update.

**Warnings in the table (in red under a name).**
- "This version runs on CCP4 10, but <folder> is not on this server." That CCP4 is not installed: the update would change nothing. Ask the developer to install it.
- "Its packages need Node 20 or newer (<package>); that CCP4 has Node 16.x." The packages of that version need a newer Node than that CCP4 brings, so the update would fail when the packages are installed.
- "CCP4 Cloud's code has changes made by hand (<files>). Put those files back before changing the version." The Update and Roll back buttons stay off until the files are put back.

**If an update does not work.** The Last run log says where it stopped, in plain words:
- "…could not be installed (npm ended with code N; see the output above), so the old version was put back and nothing was restarted": npm's own error is in the log above it. Tell the developer.
- "The setup's install failed … the old version and the old CCP4 folder setting were put back."
- "pm2 shows no CCP4 Cloud programs for the user MFF runs as" or "update.sh is not in the install folder": nothing was changed.
- "update.sh ended with code N", "The front end does not answer after the restart", "The front end answers with version X, not Y" or "…with CCP4 X, not CCP4 N": the files are in place but the programs are not as wanted. Wait a minute and press the same version again, or choose the previous version to go back.
- "A file of the new version has the same name as a file kept here": tell the developer.

## Settings {#settings}
Every value of the setup: folders, front end, number cruncher, e-mail, program version. Press **Edit** on a row, change the value, press Save. Nothing changes in CCP4 Cloud until you press **Apply**. Hover a setting name for its technical name.

Address in e-mails is the link CCP4 Cloud puts in its e-mails. Set it to the MFF page people use, then press Apply. Check with the developer before changing the public address.

MFF now reads the front end address, the users folder, the install folder and the number cruncher address from the running CCP4 Cloud itself. Values you did not save yourself show in the Settings table as "value (found in CCP4 Cloud)". A value you save always wins. The CCP4 Cloud box has a **Front end** line that says whether the front end is running and which config file was read. Nobody has to type these values. If the front end is not running, the page says so.

After an update to another version, two settings change by themselves so that a later **Apply** keeps what you chose: **Git branch** becomes mff-installed, and **CCP4 folder** becomes the CCP4 that version runs on. Leave them as they are.

## Folders people can open {#folders}
The folders CCP4 Cloud users can browse. `$LOGIN` in a path becomes the person's own login, so one row gives each person their own home folder. People who have no such folder see an empty entry. A change needs **Apply**.

## Apply {#apply}
Writes the setup files from the saved settings, runs the setup's own install step to rebuild CCP4 Cloud's configuration, then restarts CCP4 Cloud. The **Apply** button is in the **Last run** box at the top of the page, next to the state and date of the run, above the live log. The output appears in that log. **A restart signs everybody out of CCP4 Cloud**; running jobs on the number cruncher carry on. If a step fails, the run stops there and the output says why.

## In the daily report {#daily-report}
CCP4 Cloud adds a part to the nightly daily report (area Computing). It says in one sentence which CCP4 Cloud version runs on which CCP4, and how many setup runs (Apply, updates and roll backs of CCP4 Cloud, and updates of the setup scripts; looking for new versions is not counted) and new accounts there were that day. Its figures are: setup runs, failed runs, new accounts and accounts kept. No names of people are in it.
- **Red:** CCP4 Cloud does not answer on the server.
- **Yellow:** a setup run of that day failed and no later run of the same kind worked. A failure that was put right is not reported.
- **Green:** all other days.

Each line links to the CCP4 Cloud page. The log of a failed run is in the [Last run](ccp4cloud/setup#last-run) box at the top of this tab.

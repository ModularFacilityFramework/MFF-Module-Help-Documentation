---
title: Setup tab
audience: staff
updated: 21/12/2026
---

# Setup tab {#setup-tab}

For administrators and developers. Everything that used to be edited by hand in files is here and is saved in MFF. Add and Edit open a window; Save closes it. Nothing asks "are you sure".

## Last run {#last-run}
The first box of the page shows the latest run: its state, its name and its date, the **Apply** button next to them, and its live log below, including the full output of npm. A run started by **Update**, **Roll back**, **Apply** or **Update scripts** shows here at once, at the top of the page.

## Places {#places}
Three places the module itself uses, saved in MFF: where it keeps its own files (its copy of the setup scripts, the files it writes for them and the logs), and where today's setup settings and folder list are read from. The old files are only read, never changed. Press **Edit** to change a place; **Use the usual place** puts the usual one back. **Import** copies the settings and folders found in the two old files into MFF: values with the same name are replaced, folders with the same name get the new path, nothing is removed. Do this once, on first use.

## Setup scripts {#scripts}
CCP4 Cloud is installed and configured by the ccp4cloud-setup scripts from CCP4 (Harwell). MFF keeps its own copy.
- **Version** shows which copy MFF has and when it was made.
- **Check GitLab** asks whether a newer version exists.
- **Update scripts** (or **Copy scripts** the first time) takes the newest version and puts the facility's own change back on top of it.

## Local restart change {#local-restart-change}
The facility changes one thing in the scripts: a restart stops everything and then starts it again, instead of "restart all". MFF keeps that change and puts it back after every update. If CCP4 changes the same lines one day, the chip shows "Does not fit the new scripts" and the restart still uses CCP4's own version: tell the developer.

## Versions of CCP4 Cloud {#ccp4-cloud}
The CCP4 Cloud box shows the version installed on the server (the version text, the code's short id and its date), the version the running programs report, and the CCP4 version the server uses. Below is the list of versions you can install: CCP4's own published releases, CCP4's latest master and develop, and places this server has been at before.

**Look for new versions** reads CCP4's GitLab for new releases; nothing is ever sent to it. **Update** installs a newer version and **Roll back** goes back to an older one, including the one installed before. A click acts at once. MFF checks out that version, installs the packages only when the package files differ, restarts the CCP4 Cloud programs, and asks CCP4 Cloud which version it now reports. The output of the run is in the **Last run** box at the top of the page.

Files that belong to the server and are not part of CCP4 Cloud's code (for example `.idea` and `.pm2`) are left alone. If CCP4 Cloud's code has been changed by hand, the buttons stay off and the box says which files. Choosing a version also moves the CCP4 Cloud server to the CCP4 it needs, and nothing has to be typed. Version 1.8.017 and newer run on CCP4 10; older versions run on CCP4 9. Updating to 1.8.017 moves the server from CCP4 9 to CCP4 10, and going back to 1.8.015 puts CCP4 9 back. The list says under a version "The server will move from CCP4 9 to CCP4 10." If that CCP4 is not installed on the server, the page says so and changes nothing.

When an update moves the server to another CCP4, nothing has to be done first. MFF copies today's settings into MFF and copies the setup scripts by itself if it does not have them yet; the first update then takes longer, and the Last run log says so. **Import** and **Update scripts** are no longer needed before an update.

Everyone using CCP4 Cloud is signed out when the programs restart; the update restarts them through the install's own update script.

## Settings {#settings}
Every value of the setup: folders, front end, number cruncher, e-mail, program version. Press **Edit** on a row, change the value, press Save. Nothing changes in CCP4 Cloud until you press **Apply**. Hover a setting name for its technical name.

Address in e-mails is the link CCP4 Cloud puts in its e-mails. Set it to the MFF page people use, then press Apply. Check with the developer before changing the public address.

MFF now reads the front end address, the users folder, the install folder and the number cruncher address from the running CCP4 Cloud itself. Values you did not save yourself show in the Settings table as "value (found in CCP4 Cloud)". A value you save always wins. The CCP4 Cloud box has a **Front end** line that says whether the front end is running and which config file was read. Nobody has to type these values. If the front end is not running, the page says so.

## Folders people can open {#folders}
The folders CCP4 Cloud users can browse. `$LOGIN` in a path becomes the person's own login, so one row gives each person their own home folder. People who have no such folder see an empty entry. A change needs **Apply**.

## Apply {#apply}
Writes the setup files from the saved settings, runs the setup's own install step to rebuild CCP4 Cloud's configuration, then restarts CCP4 Cloud. The **Apply** button is in the **Last run** box at the top of the page, next to the state and date of the run, above the live log. The output appears in that log. **A restart signs everybody out of CCP4 Cloud**; running jobs on the number cruncher carry on. If a step fails, the run stops there and the output says why.

## In the daily report {#daily-report}
CCP4 Cloud adds a part to the nightly daily report (area Computing). It says in one sentence which CCP4 Cloud version runs on which CCP4, and how many setup runs (Apply, updates and roll backs) and new accounts there were that day. Its figures are: setup runs, failed runs, new accounts and accounts kept. No names of people are in it.
- **Red:** CCP4 Cloud does not answer on the server.
- **Yellow:** a setup run of that day failed and no later run of the same kind worked. A failure that was put right is not reported.
- **Green:** all other days.

Each line links to the CCP4 Cloud page. The log of a failed run is in the [Last run](ccp4cloud/setup#last-run) box at the top of this tab.

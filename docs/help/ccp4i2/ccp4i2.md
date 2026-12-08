---
title: CCP4i2 tab
audience: all
updated: 08/12/2026
---

The CCP4i2 tab shows CCP4i2 for the MFF project you chose, and lets you look after your own CCP4i2 server. It has two sub-tabs: **CCP4i2** and **Settings**.

## Before you start {#before-you-start}
- You need your own account on the facility server. If you do not have one, ask facility staff.
- To get a CCP4i2 project for an MFF project, you need to be able to write in that MFF project.

## The CCP4i2 sub-tab {#ccp4i2-tab}
1. Choose an MFF project in the project picker.
2. The message "Starting your CCP4i2..." shows while your server starts. It counts the seconds. The first start sets up your CCP4i2 database and can take a minute.
3. CCP4i2 opens in your CCP4i2 project for this MFF project.
4. Use CCP4i2's own menus to make jobs, import files, run tasks and read reports, as in the desktop program.

MFF remembers where you were inside CCP4i2 for each MFF project, and opens there next time.

### The Moorhen 3D viewer {#moorhen}
- The Moorhen viewer inside CCP4i2 works in Chrome and Edge.
- In other browsers a message says so. Use Chrome or Edge for the 3D viewer.

### Everything stays in this page {#stays-in-page}
CCP4i2 never opens a new browser tab or window. Its own pages that would open in a new tab (a project, a job, importing a project) open in the same place inside MFF.

### Pages on other websites {#other-sites}
When you click a link in CCP4i2 to another website (the CCP4 documentation, task help, a paper), a bar at the top shows the page's address with **Copy** and **Back to CCP4i2**.
- If the website allows it, the page is shown here, in place of CCP4i2. Click **Back to CCP4i2** to return; CCP4i2 is still where you left it.
- Some websites do not allow being shown inside another site. Then the bar says so and CCP4i2 stays below it: click **Copy** and paste the address into your browser to open it yourself.

MFF remembers the page you had open if you leave and come back.

### Projects you cannot write in {#read-only-projects}
MFF does not make a CCP4i2 project when:
- you have read-only access to the MFF project;
- the MFF project is archived;
- you chose the Project template.

A message at the top says which one it is. CCP4i2 then opens on your list of CCP4i2 projects, and you can still open your other projects from there.

### Read-only access to CCP4i2 {#read-only-access}
If you have read-only access to CCP4i2, the CCP4i2 sub-tab says so and does not open CCP4i2, because opening it starts your own server and can change your CCP4i2 projects. In **Settings** you can still see your server and its log, but **Start** and **Stop** are greyed out. Ask facility staff if you need to use CCP4i2.

## The Settings sub-tab {#settings-tab}
**Your CCP4i2** shows your own server:
- **State**: `running`, `starting`, `stopped` or `error`.
- **CCP4i2 version**: the version of CCP4i2 the facility runs.
- **Started** and **Last used**: when your server started and when you last used it.

Buttons:
- **Start**: starts your server. You do not normally need it: opening the CCP4i2 sub-tab starts it for you.
- **Stop**: stops your server at once. Stopping the server **does not stop your jobs**: they carry on, and you see their progress again when the server runs.
- **Show log** / **Hide log**: what your server wrote while it ran. Useful when it does not start; staff may ask you for it.

Your server stops by itself after a set time without use (the text above the table says how long), but never while a job is queued or running.

## If something goes wrong {#problems}
- **"There is no server account named ..."**: you have no facility server account that CCP4i2 can use. Ask facility staff.
- **"... is a system account and cannot run CCP4i2"**: your account is a special account that cannot run CCP4i2. Ask facility staff.
- **"CCP4i2 is not set up ..."**: CCP4i2 is not fully installed on the server yet. Ask facility staff.
- **"CCP4i2 did not start within 5 minutes"**: open **Settings**, click **Show log**, and send what it says to facility staff. Then click **Try again**.
- **"Not available while viewing as another user"**: staff using "view as" cannot open or start someone else's CCP4i2.
- **The page asks to sign in again, or stays blank after a long break**: choose the project again, or reload the page. MFF signs CCP4i2 in again for you.
- **Dates inside CCP4i2 look different from the rest of MFF**: CCP4i2's own screens show dates in their own way.

## Facility settings {#facility-settings}
People who look after CCP4i2 for the facility also see the facility settings in **Settings**. See [Facility settings](ccp4i2/admin#facility-settings).

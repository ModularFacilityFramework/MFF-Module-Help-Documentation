---
title: Using Moorhen
audience: all
updated: 23/12/2026
---

The Moorhen page has two tabs: **Moorhen**, where you work, and **Settings**.

## The Moorhen tab {#moorhen-tab}
Pick a project with the **Project** button at the top, and Moorhen opens in it at once. Choosing another project opens a fresh Moorhen in that project. Moorhen remembers the last project you chose.

While Moorhen starts, one line under the bars says what it is doing, for example "Starting Coot (WebAssembly, about 40 MB the first time)…". The line goes away when Moorhen is ready.

After an MFF update, the page reloads by itself once your latest change is kept, and Moorhen comes back as you left it. See [Your session is kept in the project](moorhen/moorhen#session-kept).

## Opening files from the server {#open-from-server}
1. In Moorhen, open the **File** menu and choose **Open from server…**.
2. Under **Folder**, pick where to look: your home folder, the facility's shared folders, or your own extra folders (see [Your own extra folders](moorhen/moorhen#my-folders)).
3. Click a folder to go into it. Click a name in the path above the list to go back up.
4. Click a file to open it. Moorhen opens models (.pdb, .ent, .cif, .mmcif), maps (.map, .mrc, .ccp4) and reflection files (.mtz), also when gzipped (.gz).

The list shows only folders and these files. Names in grey are files your account may not read. Hidden files (names starting with a dot) are not shown. A folder shows at most 2000 entries.

The folder you opened last is remembered: it is where **Save to server…** saves.

## Models opened from AlphaPulldown {#open-from-alphapulldown}
AlphaPulldown can open one or several models straight in Moorhen. Moorhen opens in the job's project and adds the models to what you already had open there. You can open up to 50 models at once, 200 MB together. If Moorhen says the models are no longer waiting, go back to AlphaPulldown and use the button again. The buttons are called **Open in Moorhen**, **Open this model in Moorhen**, **Open the N loaded in Moorhen** and **Open the ticked in Moorhen**.

## Saving a model to the server {#save-to-server}
1. First open the folder you want to save in with **File > Open from server…** (you do not have to open a file).
2. Choose **File > Save to server…**.
3. Pick the **Model**, the **Format** (mmCIF or PDB) and type a **File name**.
4. Click **Save**. The line under the button shows where the file was saved and its size.

The file is new and owned by your server account. If a file with that name already exists, nothing is replaced: choose another name. A file name may use letters, digits, dots, hyphens and underscores, and ends in .cif or .pdb. A model can be up to 200 MB.

## Your session is kept in the project {#session-kept}
MFF keeps your Moorhen session in the project: the models and maps you have open, how they are shown, and the view. This happens by itself, with no button and no question:
- once when Moorhen starts;
- after each thing you do that changes the session (opening a file, editing, refining, deleting and so on), about a second after the last one;
- whenever Moorhen loses focus: you click elsewhere in MFF, open another MFF tab or page, switch to another browser tab, or switch to another window.

The next time you open Moorhen in the same project, your session comes back by itself, and a short message says so. Each project has its own kept session, and only you see yours. Moorhen's backup menu also lists it as **Kept by MFF when you left Moorhen**.

If you close the browser, or the computer stops, within a second of a change, that last change may not be kept. Open Moorhen in the project again: it brings back the kept session.

When MFF is updated, the page reloads by itself once your latest change is kept, and Moorhen comes back as you left it.

## Automatic backups {#backups}
Moorhen saves backups of your session as you work. In MFF these are kept on the server, for you and for this project, so you can restore them later from Moorhen's own backup menu, even on another computer. Backups for one project can use up to 1 GB; remove old ones in Moorhen when it is full.

## Browsers {#browsers}
Moorhen needs a feature that only Chrome, Edge and other Chromium-based browsers allow inside a page. Use one of them for Moorhen. In Firefox or Safari the Moorhen tab shows one line: **This browser cannot run Moorhen inside MFF. Use Chrome, Edge or another Chromium-based browser.**

## The Settings tab {#settings-tab}

### The Moorhen version you use {#build}
**Moorhen build you use** chooses between:
- **Facility default**: the version the facility has chosen (normally Stable).
- **Stable**: the released Moorhen version.
- **Dev**: the newest test version of Moorhen, with new features that may not be finished.

The choice is yours alone and is kept. The Moorhen tab opens with it the next time.

### Your own extra folders {#my-folders}
Besides your home folder and the facility's shared folders, you can add up to 10 folders of your own, for example a group data folder. Type one full folder path per line (starting with /), then click **Save my folders**. **Discard changes** puts back what was saved. Moorhen only shows the folders your server account may open.

### Your Moorhen work in projects that are gone {#gone-projects}
If a project is deleted, or is no longer shared with you, your Moorhen work in it is listed here, marked "(project deleted)": the models you saved, how many sessions you had, and the backups kept for it. Your files on the server are never touched. This section shows only when there is something to list.

The table has a **Search** box above it. Type a word or part of a word (or several, in any order) and only the rows that contain all of them stay; the number shown, such as "3 of 40", says how many match, and × clears the search. Your search is kept for next time. Click the arrows in a column heading to sort.

### Facility settings {#facility-settings}
Moorhen administrators also see **Facility settings** at the bottom of this tab. See [Facility settings](moorhen/admin#facility-settings).

## If something goes wrong {#problems}
- **"Choose a project above to open Moorhen in it."**: pick a project with the **Project** button.
- **"You cannot open this project."**: you no longer have access to it. Ask the project's owner.
- **"This project is no longer available (deleted, or no longer shared with you)…"**: the project was deleted or unshared. Your files are untouched; your earlier work is listed on the Settings tab.
- **"This project is read-only for you, so models cannot be saved from it."**: you can open files but not save in this project. Ask the owner for write access, or work in your own project.
- **"Moorhen cannot be opened while viewing as someone else."**: this happens while an administrator views MFF as another user. Go back to your own view.
- **"Saving is off while viewing as someone else."**: the same view-as case: Moorhen can be looked at but nothing is saved. Go back to your own view.
- **"The Moorhen session is larger than 300 MB."**, **"Backup larger than 300 MB."** or **"The model is larger than 200 MB."**: what you tried to keep or save is too big. Remove some models or maps in Moorhen and try again, or save fewer models at once.
- **"Read-only while viewing as someone else."** on the Settings tab: while an administrator views MFF as another user, Settings can be read but not saved. Go back to your own view to change them.
- **"You have read-only access to Moorhen, so models cannot be saved to the server."**: you may open Moorhen and look at server files, but not save models, keep backups or change settings. If you need to, ask an administrator for write access to Moorhen.
- **"Read-only: your access to Moorhen lets you look but not change anything."** on the Settings tab: the same read-only access. Settings can be seen but not saved.
- **"Server files are not configured on this server"** or **"The server does not let MFF open your files yet…"**: server files are not set up for you yet. Ask the facility staff. You can still use Moorhen with its own Open menu from your computer.
- **"No server folder is available to you."**: your account may not open any of the folders. Ask the facility staff, or add a folder of your own in Settings.
- **"This Moorhen window has ended. Open the Moorhen tab again."** or **"This link has expired."**: you signed out, or the window is more than 8 hours old. Open the Moorhen tab again. Restore your work from Moorhen's backups if needed.
- **"The Moorhen page did not start within 20 s"** or **"Moorhen is still not ready after 3 minutes"**: reload the page. If it keeps happening, tell the facility staff and give them the message.
- **"Moorhen backups for this project are over 1 GB; remove old ones first."**: delete old backups in Moorhen's backup menu.

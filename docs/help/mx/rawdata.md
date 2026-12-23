---
title: Raw data
audience: all
updated: 23/12/2026
---

The Raw data tab shows the MX data the facility has recorded, such as the diffraction images from synchrotron trips. It only shows records. Nothing here changes, moves or deletes your data.

A program called the **scanner** (part of guida-MX) reads the data folders and records what it finds. The line at the top of the tab says when the scanner last reported and what it is scanning now. If it shows **Last error**, tell the facility staff.

Raw data has three views: **Datasets**, **Search files** and **Folders**.

## Before you start {#raw-data-before}
- You need access to the **Raw data** page. Ask the facility staff if you do not see the tab.
- A dataset appears only after the scanner has looked at its folder. New data can take a while to show.

## Datasets {#datasets}
Each row is one **visit**: one session at the synchrotron, in a folder named like lbNNNNN-NN.
1. Narrow the list with **All years** and **All trips**, or type in the search box above the list (visit, BAG, trip or path). It filters as you type and is remembered for you.
2. Tick **Show gone** to also list datasets whose folder has been removed. They are shown in grey.
3. Click a visit to open it.

The line next to the filters says how many datasets are shown, and their total size.

## Inside a dataset {#dataset-page}
At the top you see the dataset's folder, year and trip, BAG and experiment, number of files and size, image series, the dates when data was written, and the last scan.
- **Image series**: every series of images, with its folder, prefix, run number, format, first and last image number, number of images and size. Click a folder to open it below. Click the heading to fold the table away. A search box above the list searches folder, prefix and format. It filters as you type and is remembered for you.
- **Folders and files**: browse the dataset's folders. Click a folder to open it; use the path above the table to go back up. A name with ▸ is an archive file, which you can open like a folder.
- A search box above the folders and files of the folder you are in searches name, kind and format. It filters as you type and is remembered for you. (It is not shown for a very large folder: see the next point.)
- A very large folder is shown one page at a time. Type part of a file name in the **Part of a file name** box to filter it on the server, and use **Previous** and **Next** to move between pages.
- Tick **Show gone files and folders** to see what has been removed since it was recorded.
- **← All datasets** takes you back to the list.

## Search files {#search-files}
1. Type part of a file name or visit.
2. If you like, choose a **Kind**, type a **Year**, or tick **Include gone**.
3. Click **Search**.
4. Click a dataset name in the results to open that dataset.

Results come in pages. Sorting a column sorts only the page you are looking at.

## Folders {#folders}
This view lists the folders the scanner reads (**Scanned**) and the places it must skip (**Excluded**). A search box above the list (path, note, person). It filters as you type and is remembered for you. For each scanned folder you see its scan state, when it was last scanned, and its current scan job.

Scan states:
- **Not scanned yet**: no scan has finished.
- **Scanning**: a scan is running.
- **Scanned**: the last scan finished.
- **Incomplete**: the last scan stopped before the end. What it found is kept.
- **Error**: the last scan failed. The reason is shown under the state.
- **Not reachable**: the folder could not be reached.

Scan jobs: **Waiting**, **Running** (with how far it has got), **Done**, **Failed** or **Stopped**. "asked by" names the person who started it. "last known state" means MFF could not check the job just now, so it shows what it last knew.

People who manage folders also see:
- **Add folder…**: opens a folder browser on the MFF server (inside the users' home area). Choose a folder; MX checks it and asks for a scan straight away. A folder MX refuses is explained in the browser, which stays open.
- **Exclude a place…**, next to **Add folder…**: opens a window with the place the scanner must never read (such as a folder inside an archive) and an optional note. **Exclude** closes it; **Cancel**, the × and Escape close it without saving, and what you typed is kept.
- **Rescan**: ask for a new scan of a folder. A folder has one scan at a time.
- **Stop scan**: stop a running scan. What it has recorded so far is kept, and the folder is marked Incomplete.
- **Remove** or **Stop excluding**: take a folder off the list. Its records are kept and come back if you add it again.
- **Removed from the list**: click it to see folders taken off the list, with who removed them and when.

The scanner expects this layout: year (a folder or an archive), then trip (such as dls), then the visit folder.

## Gone {#gone}
"Gone" means a file or folder was recorded once but was no longer there at a later scan. Gone rows are greyed out and hidden unless you tick **Show gone** or **Include gone**. Everything inside a gone folder counts as gone too.

## If something goes wrong {#raw-data-problems}
- **No datasets yet**: the scanner has not recorded anything. Ask staff to check the Folders view.
- **Only the first N datasets are listed**: narrow the list with the filters.
- **This folder could not be read at the last scan**: the scanner was not allowed to read it. Tell the facility staff.
- **No scan could be started**: the reason is shown. Often the folder cannot be read by the person who asked for the scan.

<!-- staff -->
## For staff {#raw-data-staff}
- A scan runs as the person who asked for it. If that person may not read a folder, the scan says so.
- Folders must be inside the users' home area on the MFF server; MX refuses any other place.
- Removing a folder also stops its running scan.
<!-- /staff -->

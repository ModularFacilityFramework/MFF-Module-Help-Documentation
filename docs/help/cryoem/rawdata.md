---
title: Raw data
audience: all
updated: 13/12/2026
---

A record of the datasets on the facility's discs. MFF shows file names, sizes and dates; it does not change your data.

## AI runs {#ai-runs}
The AI chat can export a dataset to cryoSPARC for you and carry on by itself. You ask once in the chat. It then waits for the jobs, looks at the 2D classes, chooses which to keep, and queues Select 2D and further 2D Classification. It queues nothing else without asking.

**AI runs**, at the top of the Raw data tab, lists your runs: when each started, the dataset, the cryoSPARC project and workspace, its state (**AI is carrying on**, **Stopped** or **Finished**) and how many jobs it queued. Open a run to see each step, its state, the classes kept and why. Class numbers are counted from 0.

**Stop** ends the run: the AI queues nothing more. Jobs already queued or running in cryoSPARC are left alone; kill them in cryoSPARC if you do not want them.

The AI tunes 2D Classification by trying again. In a run it may clear a 2D job that it made itself, change settings and run the same job again, until the result stops improving. Stage A removes junk; stage B improves the good particles. It may first take a random part of the particles to try settings on. It never clears a job that another job uses, or any job it did not make. A run stops at 8 iterations a stage or 24 hours of GPU time.

Open a run to see **2D iterations**: for each one the stage and number, the job, the settings that differ from cryoSPARC's own, the classes, particles, best and median resolution, GPU minutes, state, why it was tried and when. Clearing a job removes its earlier pictures from cryoSPARC; the numbers stay in this list.

**Stop** works at any time: nothing more is cleared or queued.

The section appears once you have a run.

## Datasets {#datasets}
- Datasets are grouped by year. Filter by year, place, kind of file, or search by place, sample, date or folder name.
- Place, sample and date are guessed from the folder name. **check** beside a date means it is not certain.
- Click a folder name to browse inside it: folders, files, their kind (a guess from the name), size and date.
- **Search files** finds files in all datasets: give part of a name, a kind or a dataset.

| State | Meaning |
|---|---|
| Never scanned | No file is recorded yet |
| Scanning… | A scan is running |
| Waiting for rescan | A new scan was asked for; what you see is from before |
| Not rescanned | The new scan did not reach this dataset |
| Complete | The last scan went through |
| Incomplete | The last scan did not finish, or could not read everything |
| Folder not found, Disc not available, Not looked at | The data cannot be reached now; earlier records are kept |

<!-- staff -->
## Managing data folders {#data-folders}
- **Add folder** adds a data folder and asks for a scan. The expected layout is data folder, then year, then dataset.
- **Rescan** makes all datasets of that folder wait until they are really scanned again. It does not list again folders whose date has not changed.
- **Remove folder** takes it off the list; what was recorded and typed is kept.
- **Edit** on a dataset corrects year, place, sample or date, in a window over the page (**Save** closes it; **Cancel**, the × and Escape close it without saving). **Back to the guess** removes your corrections.
- These need the permission "Raw data: manage".
<!-- /staff -->

---
title: Genetic databases
audience: all
updated: 11/12/2026
---

Anyone with access to this tab can look at the databases, the history and the logs. Only staff can update, check, stop or resume.

This tab lists the sequence and structure databases that predictions search and shows how old they are. Who sees it is granted on MFF's Access page (Setup → Preferences → Access); developers and administrators always do. Others see the line "You can look at the databases, the history and the logs. Only staff can update, check, stop or resume them.", and the Actions column says "Only staff can update or check the databases."

ABCFold shows the same databases; who may look at them there is set by ABCFold's own access to its Genetic databases page, and changing them is for staff there too.

## The table
One row per database: what it is used for, its size and number of files, its release, the date of its data and when it was last updated, and its status: up to date, update available, updating, failed, stopped, missing or unknown. A warning appears when the PDB structures and the PDB sequences are of different dates: templates can then be missed, and some proteins fail.

Databases kept for AlphaFold 2 are listed but cannot be updated from here.

## Update (staff only)
Update starts as soon as you press it. The PDB structures and sequences are updated together: only new and changed entries are downloaded, which can take hours. The other databases are fixed releases chosen by AlphaFold 3, so Update downloads the whole file again (many are large). The old file stays in use until the new one is complete, so running jobs are not disturbed. An update goes on if you leave the page.

## Stop and Resume (staff only)
Stop ends an update or check. Resume carries on from what was already downloaded.

## Progress, log and history
A running job shows its step, how much is done, the speed, the time so far and when the step should end. Log shows what it has written. History lists who started each update or check, when, and how it ended.

## Check (staff only)
Check reads a database to see that it is complete, and for the PDB that the structures and sequences agree.

## An update started outside the app
It is shown as running, and Update is off until it ends.

## Redo templates {#redo-templates}
Features made before the PDB files last changed used the older templates. Redo templates computes only the template part again for those proteins and keeps the sequence searches, so it is much quicker than precomputing. Updating the PDB never makes the sequence searches run again; they are only run again if the sequence databases or the software change. It starts as soon as you press it and sends jobs to the cluster. In the Library, a redo of templates shows as a row with its own small **Cancel not running** (cancels the jobs still waiting; the running ones finish) and **Cancel all** (cancels every job, the running ones too). Like precompute jobs, they run in the low-priority queue, can be stopped for other work, and are made and sent shortest proteins first. A job that Slurm stopped for other work, or lost because its computer failed, is sent again by itself as a new job while the run is going: templates already redone are skipped, and the protein it was on starts again. This does not happen once the run is stopped, nor for a job that failed, was cancelled, ran out of memory or ran out of time, nor for a job somebody sent by hand. To continue after those, press **Resume (missing and failed only)** on the run's panel in [Library → Precompute features](alphapulldown/library#precompute) (shown when the run is not going and not finished). For a templates run it redoes the templates that are still older than the PDB files. It is not possible while the PDB files are being updated or while that proteome is being precomputed. Only people allowed to precompute see this part.

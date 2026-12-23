---
title: Results: jobs
audience: all
updated: 23/12/2026
---

Follow your jobs, read the report and get the files.

## Jobs {#results}
Each card is one job, with its number (J1, J2 and so on), name, status, project, programs and date. Type in the **Search jobs** box above the cards to filter them as you type: any part of a job number (for example J12), name, owner, status, project or model. Clear the box to see all jobs again. Your text is remembered for you when you leave and come back. Click a card to open it, and use **Back to list** to return. If the chosen project has none of your jobs, the page says "No jobs of yours in this project."

Everyone who can read a project sees all its jobs and results in ABCFold: cards, status, scores, files, logs and report, with the maker's name. Only the person who made a job, and administrators and developers, can resubmit, rerun, edit, cancel or delete it. Others can Clone it to make a job of their own. Old jobs that belong to no project are seen only by their maker (and staff). The sbatch script in a job's files carries its maker's e-mail address.

<!-- staff -->
**Administrators and developers** see every user's ABCFold jobs here, not only their own. Each card and each open job shows **Owner:** with the person's name and username. An empty project reads "No jobs in this project." A job in a project you cannot open shows "A project you cannot open" instead of the project name.

You can read anyone's job, open its report, read its logs and download its files. You can also **Resubmit**, **Rerun**, **Edit**, cancel a job and **Delete** anyone's job. A job you resubmit still runs as its owner, in the owner's folder. **Clone** makes a new job of your own.
<!-- /staff -->

| Status | What it means |
|---|---|
| queued | Waiting for one of your earlier jobs to end |
| SUBMITTED or PENDING | Sent to the cluster, not started yet |
| RUNNING | Running now |
| COMPLETED | Finished normally |
| FAILED, TIMEOUT, OUT_OF_MEMORY and similar | Stopped with a problem |
| CANCELLED | Cancelled |
| draft | Could not be sent to the cluster |

## Waiting jobs {#queue}
Only a few of your jobs are with the cluster at a time (4, unless the facility has set another number). Others wait in your queue and are sent automatically, oldest first, even if you close your browser. While a job is queued you can **Edit** it. To stop a job that is waiting or has been sent to the cluster, see [Cancelling a job](abcfold/results#cancel).

If the AlphaFold 3 model parameters folder set in Setup is missing or wrong, a queued job that needs it waits and shows **Waiting to be sent to Slurm:** with the reason. It is sent by itself once an administrator puts the folder right.

If Slurm refuses the job, for example because your account is not a Slurm user or you have no access to the Slurm module, the job goes back to a **draft** at once and shows **Failed to submit to Slurm:** with the reason. If Slurm itself is down or not answering, the job stays in the queue and is tried again; after 60 minutes it goes back to a draft. See the questions page.

## Looking inside a job {#job-tabs}
Under a job are sections, all closed at first. Click a heading to open or close it; the page remembers which ones you keep open. More than one can be open.
- **sbatch script**: the script that was run.
- **stdout** and **stderr**: the messages from the job. They update by themselves while it runs.
- **Report**: ABCFold's comparison of the predictions, when the job has finished. It shows inside the page. You can also open it in a new tab with the link above it. Its own links, such as the PAE plots, open in a new browser tab.
- **Job definition**: the input file and the command.
- **MSAs & methods**: where each protein's MSA came from. See "MSAs and the shared library" below.
- **Files**: download one file, or **Download all** for the whole job as one zip file.

## Cancelling a job {#cancel}
A job that is waiting, or has been sent to the cluster, has two buttons:
- **Cancel not running** stops the job only if it has not started yet: it is waiting in the ABCFold queue, or pending on the cluster. If it has already started, it keeps running and finishes, and ABCFold says so.
- **Cancel all including running** also stops a job that is running now.

There is no "are you sure" question. A cancelled job becomes **Cancelled**, and you can resubmit, clone or delete it like any finished job. The buttons are for the job's owner and administrators; people with read access cannot press them. Until the cluster's launcher is updated, **Cancel not running** can answer that it is not available yet; nothing is cancelled then.

## MSAs and the shared library {#msa}
An MSA (multiple sequence alignment) is the set of related sequences the programs learn from. Finding one takes time, so the facility can keep a shared library of them. When it does, a job looks there first, for each protein:
- **the same sequence**: the stored MSA is used;
- **a piece of a longer stored protein** (at least 30 residues, exactly matching): the matching part of its MSA is used;
- **not found**: the job searches as usual, and adds the new MSA to the library when it can, for the next job.

The library keeps jackhmmer and MMseqs2 MSAs side by side, and a job reads only the sets made with the **MSA method** it asked for (see the Run page).

The **MSAs & methods** section starts with the **MSA method**: jackhmmer (local sequence databases) or MMseqs2 (public ColabFold server). It is shown for every job, also one that did not use the shared library. Then, for each chain, it says whether its MSA was reused or computed, which set was used (its name), and its **provenance**: a short code for the record of who made the set, with which tool, databases and software, and when. A set made before such records existed says "no provenance file (an older set, read as jackhmmer)". Under **For a methods section** is a paragraph you can copy; it starts with the MSA method. Anything not recorded is left out, so check it before you publish.

If only some of your proteins are in the library, their MSAs are reused and only the others are searched for. A job that searches the facility's own databases (not MMseqs2) with AlphaFold 3 searches for the missing ones itself first and adds them to the library. If someone else's job is already searching for the same protein, yours waits for it and reuses the result. The library is not used for a job with your own custom template, or an MMseqs2 job with templates and any program besides AlphaFold 3 alone.

A chain whose MSA was given with the job (for example a job sent from AlphaPulldown) says "taken from the file given with the job". When that file came from the shared library it also shows the method, the set and the provenance code. A job is refused if a given library file was made with another method than the job's MSA method.

**This job did not use the shared MSA library** means it searched as set on the Run tab. **Not recorded yet** means the job has not started writing its record.

## Running a job again {#again}
- **Resubmit**: opens the job on the Run tab so you can change it. Running it again first clears the job's old files.
- **Rerun**: runs the same job again at once, unchanged. This also clears the old files.
- **Clone**: copies the settings into a new job. The old job is kept.
- **Delete**: removes the job and its files. You are asked to confirm.

Each card of a failed, cancelled or unsent job has a **Resubmit** button: it runs the same inputs again straight away, with the site's current settings. Every job that is not with Slurm has **Delete** on its card: waiting, unsent and finished ones. A second click on **Delete J… permanently** removes the job for good; **Keep it** cancels.

You see **Resubmit**, **Edit** and **Clone** only if you have the **Run** tab, and **Go to Setup** only if you have the **Setup** tab.

Download anything you want to keep before you use Resubmit, Rerun or Delete.

## Daily report {#daily-report}
ABCFold adds its part to the daily report: how many predictions finished and failed on that day, and how many are waiting now. A prediction you cancelled is not counted as failed, and one that the cluster restarts by itself is not either. Each failed prediction is listed, with a link that opens that job in Results. A graph shows how many predictions were asked for on each of the last 14 days. Predictions that ended before this update are not counted as finished or failed.

## If something goes wrong {#problems}
Open the job: **Why it failed** and the **stderr** section usually give the reason. See also the questions page.

---
title: Run details
audience: all
updated: 23/12/2026
---

The top line has **← Back to the runs**, the run name and state, and **Cancel** (while the run is with Slurm) or **Resubmit** (when it has ended or was not sent). A failed or unsent run shows its reason in red under it, with the exit code and last error lines when BindCraft2 gave them. The page refreshes itself every 10 seconds while you look at it. The sections open and close, and each remembers whether you left it open.

## Where it stands {#status}
The state (with the Slurm job number), the owner (when it is not you), the modality and target, when the run was made and when it was sent to Slurm, the progress, the note and the run folder. Two lists say why attempts were dropped: **Where trajectories stopped** and **Candidates that failed a filter**; they appear only when there is something to show.

## Ranked designs {#designs}
The accepted designs, best first. Type in the search box above the table to show only the rows that contain your words. It filters as you type, and your search is remembered for you. **Download all sequences (FASTA)** saves only the designs the search shows.
- Click a design's name for all its numbers, the binder sequence (**Copy sequence**; one line per chain when the binder has several chains), **Download FASTA** and the structure file (.cif).
- **Columns shown** chooses the columns; your choice is kept. Every column sorts both ways.

The main numbers:
- **i_pTM** and **i_pAE**: confidence in the binding interface. A higher i_pTM and a lower i_pAE are better.
- **pLDDT** and **pTM**: confidence in the binder itself.

## Campaign statistics {#statistics}
BindCraft2's own summary.csv: how many trajectories were tried, how many reached each stage, and the mean, lowest and highest value of each metric. The section starts closed. Every column sorts both ways.

## What ran {#provenance}
The BindCraft2 version, the source revision, a digest of the settings and the SHA-256 of each model checkpoint used, so a result can be traced to exactly what produced it. There is more than one record if a resumed campaign had different settings. Under **Settings file** is the settings.json this campaign ran with. The section starts closed.

## Log {#log}
The Slurm output (**Output**) and error (**Errors**) logs; **Refresh** reads them again, and they also refresh every 10 seconds while the run is going. When the file is long only its end is shown and a note says the full file stays in the run folder.

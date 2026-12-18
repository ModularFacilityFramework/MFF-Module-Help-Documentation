---
title: Run details
audience: all
updated: 14/12/2026
---

## Where it stands {#status}
The state, the Slurm job, the progress, the note and the run folder. Two counts say why attempts were dropped: **where trajectories stopped** and **failed a filter**.

## Ranked designs {#designs}
The accepted designs, best first. Type in the search box above the table to show only the rows that contain your words. It filters as you type, and your search is remembered for you. **Download all sequences (FASTA)** saves only the designs the search shows.
- Click a design's name for all its numbers, the binder sequence (**Copy sequence**; one line per chain when the binder has several chains), **Download FASTA** and the structure file (.cif).
- **Download all sequences** gives one FASTA file.
- **Columns shown** chooses the columns; your choice is kept.

The main numbers:
- **i_pTM** and **i_pAE**: confidence in the binding interface. A higher i_pTM and a lower i_pAE are better.
- **pLDDT** and **pTM**: confidence in the binder itself.

## Campaign statistics {#statistics}
BindCraft2's own summary.csv: how many trajectories were tried, how many reached each stage, and the mean, lowest and highest value of each metric.

## What ran {#provenance}
The BindCraft2 version, the source revision, a digest of the settings and the SHA-256 of each model checkpoint used, so a result can be traced to exactly what produced it. There is more than one record if a resumed campaign had different settings.

## Log {#log}
The Slurm output and error logs, refreshed every 10 seconds while the run is going. A failed run shows its exit code and last error lines at the top.

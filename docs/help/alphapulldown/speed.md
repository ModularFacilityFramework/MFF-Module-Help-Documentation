---
title: Speed statistics
audience: staff
updated: 09/12/2026
---

Only developers and administrators see this tab.

What past jobs took, used to estimate how long new ones will take. The records are anonymous: sizes, method, hardware, duration and outcome. No user, project, protein name or sequence is kept. Nothing here can be changed.

## What you see {#what-you-see}
- Totals and samples per day for the last 30 days.
- One row per **class**: one method on one kind of hardware.
- **Confidence**: *No estimate* under 5 finished jobs, *Low* from 5 to 29, *Good* from 30.
- **Typical**, **Slow** and **Queue**: the usual run time, a slow run time, and the usual wait before starting.
- Click a row for the times by size.

## Screen folds (GPU) {#screen-folds}
A third row, **Screen folds (GPU)**, with its own tile, its own table and a **Screen fold** colour in the samples-per-day chart. Its method reads like "AlphaFold 3: 1 seed, 5 samples per seed, 10 recycles", and its hardware like "GPU a100 1". AlphaFold-Multimer folds are listed apart, for example "AlphaFold-Multimer: 1 prediction per model, 3 recycles". The folds of a screen are added once all the screen's jobs have ended, and give the time estimates on the AlphaPulldown tab.

**Refresh** reads the numbers again.

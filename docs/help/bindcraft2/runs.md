---
title: Runs
audience: all
updated: 14/12/2026
---

## Your campaigns {#table}
The table lists your campaigns: the run (`B<number>-<name>`), its state, its progress (accepted designs of those wanted, and trajectories tried), the modality, the target and when it was sent (dd/MM/yyyy HH:mm).

Type in the search box above the table to show only the rows that contain your words. It filters as you type, and your search is remembered for you. The box sits beside the **Show** list: **Show** narrows by state (all, with Slurm now, finished, failed or not sent) and the search narrows further.

Every column sorts both ways. The search box and the filter are remembered.

## Actions {#actions}
- **Cancel**: while the run is with Slurm.
- **Resubmit**: when the run has ended or was not sent. It runs the same folder again, and BindCraft2 carries on from what it already found. Earlier logs are kept as `slurm.<job>.out` and `slurm.<job>.err`.
- **Delete**: permanent. It removes the run and its folder with all its designs. This is the only action that asks again.

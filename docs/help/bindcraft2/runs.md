---
title: Runs
audience: all
updated: 23/12/2026
---

## Your campaigns {#table}
The table lists your campaigns: the run (`B<number>-<name>`; click it to open the run), its state, its progress (accepted designs of those wanted, and trajectories tried), the modality, the target and when it was sent (dd/MM/yyyy HH:mm). The page refreshes itself every 10 seconds; **Refresh** does it at once.

Type in the search box above the table to show only the rows that contain your words. It filters as you type, and your search is remembered for you. The box sits beside the **Show** list: **Show** narrows by state (all runs, with Slurm now, finished, or failed or not sent) and the search narrows further.

Every column sorts both ways (the buttons in the column heading). The search, the filter and the sort are remembered.

## Actions {#actions}
The same actions are on the run's own page.
- **Cancel**: while the run is with Slurm.
- **Resubmit**: when the run has ended or was not sent. It runs the same folder again, and BindCraft2 carries on from what it already found. Earlier logs are kept as `slurm.<job>.out` and `slurm.<job>.err`.
- **Delete**: permanent. It removes the run and its folder with all its designs. It asks once more: **Delete for good** or **Keep**. This is the only action that asks again.
- If your access to this page is "read", the actions are not shown and you can only look.
- Administrators and developers can open and act on anybody's campaign, by its run page.

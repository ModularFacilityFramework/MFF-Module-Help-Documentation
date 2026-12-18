---
title: Runtime
audience: all
updated: 17/12/2026
---

Immediate changes to partitions and nodes. You see this tab if it has been given to you on the Access page; administrators and developers always do.

## What to do {#runtime-change}
The **Nodes** table has a search box. Type in the search box to show only the rows that contain what you typed. It searches every column. What you typed is kept for next time.

- **Edit** a partition: its state, longest job time or nodes.
- **Drain** a node: running jobs finish and no new jobs start. Give a short reason.
- **Resume** a node: return it to service.
- **Accept** a node that is down or drained and meant to stay that way: it is left out of the daily report. Nothing changes on the cluster. **Report again** puts it back. The node is also reported again if its state or reason changes.

A change is made as soon as you save it or press the button. A message then says what was done, or why it was refused.

## Good to know {#runtime-notes}
These changes are lost when the cluster controller restarts, unless the configuration is changed too on the **Config** tab.

- A node marked **Held by** was taken out of service by MFF itself (for example while its accounts or software are being updated). It comes back when that is done. **Resume anyway** returns it at once.

---
title: Runtime
audience: all
updated: 08/12/2026
---

Immediate changes to partitions and nodes. You see this tab if it has been given to you on the Access page; administrators and developers always do.

## What to do {#runtime-change}
- **Edit** a partition: its state, longest job time or nodes.
- **Drain** a node: running jobs finish and no new jobs start. Give a short reason.
- **Resume** a node: return it to service.

Each change is shown for you to review before you apply it.

## Good to know {#runtime-notes}
These changes are lost when the cluster controller restarts, unless the configuration is changed too on the **Config** tab.

---
title: SLURM Monitor
audience: all
updated: 08/12/2026
---

SLURM Monitor shows how busy the computing cluster is: which machines are free, which are in use, and how many jobs are running or waiting.

## Words used here {#overview-words}
- **Job**: one piece of computing work sent to the cluster.
- **Node**: one computer in the cluster.
- **Partition**: a named group of nodes that jobs are sent to.
- **CPU**, **GPU**, **memory**: the resources a job uses on a node.

## How to start {#overview-start}
1. Open **SLURM Monitor** from the left menu or the Dashboard.
2. Start on the **Monitor** tab for the state of the cluster now.
3. Use **Partitions** for the limits of each partition, and **Stats** for use over time.

You do not send jobs from here. Jobs are started from the tool you work in. They run on the cluster under your own account on the server; there is nothing to set up.

## What you can see {#overview-access}
- Which tabs you see is set on the facility's Access page. Administrators and developers see them all.
- A tab can be given to look only, or to look and change. If you may only look, the buttons and forms that change things are not shown, and on the Config tab the file cannot be edited. The Restart and Recover buttons need permission to change on Runtime.
- The page remembers your tab, sorting and other choices.
- The figures do not update by themselves. Press **Refresh** for the latest ones.
- A **?** beside a title opens its help. Point at a field or column name with a tip to read it.

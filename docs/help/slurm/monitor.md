---
title: Monitor
audience: all
updated: 08/12/2026
---

The state of the cluster now.

## The counters {#monitor-counters}
- **nodes total**: all nodes in the cluster.
- **idle**: nodes with nothing running on them.
- **allocated**: nodes fully or partly in use.
- **down/drained**: nodes that cannot take new jobs.
- **jobs running** and **jobs pending**: pending jobs are waiting for their turn.

A "Cluster is degraded" warning means at least one node cannot take jobs, or a partition is not open.

## Partitions and nodes {#monitor-tables}
- **Partitions** shows each partition's state, its nodes and how many of its CPUs are in use.
- **Nodes** shows each node's state, partitions, CPUs, GPUs and memory (in use / total), and a reason if there is a problem.
- State colours: green is free, blue is in use, red has a problem, grey is anything else.
- Use the two arrow buttons on a column to sort it.
- A table with more than 8 nodes has a search box. Type in the search box to show only the rows that contain what you typed. It searches every column. What you typed is kept for next time.

## Job queue, last 24 hours {#monitor-queue}
The chart shows running and waiting jobs over the last day. A new point is recorded every few minutes.

## If something goes wrong {#monitor-problems}
- "No history recorded yet": wait a few minutes and press **Refresh**.
- A red message instead of the page: try **Refresh** or reload later. If it stays, tell facility staff and copy the message.

## For people who have the Runtime tab {#monitor-admin}
These buttons are shown to people who have the Runtime tab.

- **Recover** appears on a node with a problem. It checks the node, restarts what has stopped, returns the node to service and shows every step. If it fails, it shows the reason and any changes it proposes but did not make. Recover does not return a node that MFF itself holds out of service; use **Resume anyway** on the Runtime tab if you must.
- After a Recover that did not fix the node, **Restart node** and **Restart controller** may appear. Restarting the controller affects the whole cluster.
- **Restart controls** at the bottom restart one node, all nodes, the controller, or everything. A restart starts as soon as you press the button.

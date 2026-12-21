---
title: Summary
audience: all
updated: 21/12/2026
---

All machines, in sections: **GPU nodes** and **Other compute nodes** (the machines of the job system, as SLURM lists them, with their partitions), then Workstations, Windows workstations, Servers, Storage, Switches and Other. A machine with a graphics card that is not part of the job system is not listed as a GPU node. Compute nodes are in name order; in the other sections machines with problems come first.

- The **counters** show how many machines have each light. Click one to show only those machines; click it again, or **Show all**, to see everything.
- **Search machines**, next to the **Card** and **Table** buttons, filters the machines as you type by name, nickname or address, and a Windows PC also by its equipment or group name. It is core's shared search box: it shows "N of M" while you type, a × button clears it, every word you type must match (in any order, ignoring capitals and accents), and what you typed is remembered for you. It works together with the traffic-light buttons.
- On a Windows PC's card and row you see its **Lab equipment** line. Every Windows PC shows the Lab equipment it is linked to, with the room, and the groups that use that equipment, for example "Lab equipment: Microscope (Room 4.12) · Groups: Cryo users, Staff". It is read live from Lab and from Users & Groups, so changing the groups or the item there shows here within seconds. With no link it says "No equipment linked" (set the link in Settings, Edit, Lab equipment, or in Lab's Edit equipment window). If Lab no longer has the item it says "not found in Lab". The room appears once core provides it.
- **Table view** and **Card view** switch between a sortable table and cards. In the table, use the two arrows in a column heading to sort.
- The disc columns show the limit of each disc's role. The cache column is headed **Cache discs (limit 100%)**; the bars show how full each disc is against its own limit.
- **Refresh all** reads every machine again now. The text next to it shows the progress.
- **Refresh** on a card reads that machine only. The card shows when it was read.

The page also updates by itself about once a minute while it is open.

A Windows PC is red ("no answer") only when it does not answer on the SSH port; these PCs do not reply to ping. Grey with a reason means it answers but Fleet cannot read it yet (not verified, login refused). Amber "answers, but SSH refuses" means the PC is on but its SSH service is not accepting Fleet. See [Windows PCs](fleet/machine#windows).

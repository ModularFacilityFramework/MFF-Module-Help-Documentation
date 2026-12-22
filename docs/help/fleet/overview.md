---
title: Fleet
audience: all
updated: 22/12/2026
---

Fleet shows how the facility's computers and storage are doing, and lets people with the right access update, restart and set up the Linux ones.

## What you can do {#what-you-can-do}
- See every machine at a glance, with a traffic light and the reason for it.
- Open one machine to see what it is, how it is doing now and how it was used over the last days.
- Run an update, a restart or an NVIDIA driver installation on a Linux machine, if you have that access.
- Look up who ran what, and with what result.
- Look at the facility's Munin graphs, on the **Munin** tab.

## How to start {#how-to-start}
1. Open Fleet from the left menu.
2. Start on **Summary**. Compute nodes are listed first, in name order.
3. Click a machine card, or its tab at the top, to see the details.

What you see depends on your access. Administrators grant Fleet's pages in Setup, Preferences, Access. Access to Fleet can be read or write. With read you can look at everything on a page and refresh readings. Changing something needs write. If Fleet says you have no access to any page, ask an administrator.

## The pages {#pages}
Fleet has a row of pages at the top (Summary, Action log, Munin, Settings) and below it one tab per machine. You only see the ones you have access to. Fleet remembers the page you were on. The **?** icons on a page open the help for it.

## The traffic light {#traffic-light}
Each light has its own colour, shape and word. A machine takes the colour of its worst check.

| Light | Meaning |
|---|---|
| **OK** | All checks are within their limits. |
| **WARNING** | Something needs attention soon, for example updates waiting or a disc filling up. |
| **CRITICAL** | Something is wrong now, for example a failed disc in a RAID array or a failed service. |
| **DOWN** | The machine gives no answer at all. |
| **UNKNOWN** | Fleet has no current information. |
| **SHUT DOWN** | The machine is off on purpose. It is not checked. |

Fleet reads the machines while someone has a Fleet page open, and once a day at 23:30 (server time) by itself. An old reading that got no answer shows as UNKNOWN, not DOWN.

## Fleet in the daily report {#daily-report}
Fleet's part of MFF's daily report says in one sentence how many machines are fine and what is wrong with the others. Each machine that needs someone has a line with a link to its page: not answering, a failed health check, a disc nearly full, a restart needed, a run that failed, or a Windows computer that could not join or update Fleet. It also draws the fullest system discs. Every day at 23:30 Fleet reads every machine it watches. One that does not answer is tried again 10 minutes later before it is reported as not answering. If MFF was off at 23:30, the machines are read when it is back. A machine that could not be read is named and marked "to watch"; it is not counted as fine. The count of machines is only of those Fleet watches. A report made by hand during the day uses the readings of the last 24 hours and says when the oldest of them was made. Full data storage discs and Windows computers that are switched off or have no login name are never reported. To leave a whole machine out, tick **Leave out of the daily report** for it in [Settings](fleet/settings#machines); it is monitored as before.

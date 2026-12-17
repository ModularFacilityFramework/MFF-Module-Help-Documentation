---
title: Fleet
audience: all
updated: 17/12/2026
---

Fleet shows how the facility's computers and storage are doing, and lets people with the right access update, restart and set up the Linux ones.

## What you can do {#what-you-can-do}
- See every machine at a glance, with a traffic light and the reason for it.
- Open one machine to see what it is, how it is doing now and how it was used over the last days.
- Run an update, a restart or an NVIDIA driver installation on a Linux machine, if you have that access.
- Look up who ran what, and with what result.

## How to start {#how-to-start}
1. Open Fleet from the left menu.
2. Start on **Summary**. Compute nodes are listed first, in name order.
3. Click a machine card, or its tab at the top, to see the details.

What you see depends on your access. Administrators grant Fleet's pages in Setup, Preferences, Access. Access to Fleet can be read or write. With read you can look at everything on a page and refresh readings. Changing something needs write. If Fleet says you have no access to any page, ask an administrator.

## The pages {#pages}
Fleet has a row of pages at the top (Summary, Action log, Settings) and below it one tab per machine. You only see the ones you have access to. Fleet remembers the page you were on. The **?** icons on a page open the help for it.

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

Fleet reads the machines only while someone has a Fleet page open. An old reading that got no answer shows as UNKNOWN, not DOWN.

## Fleet in the daily report {#daily-report}
*Coming:* just after midnight Fleet looks at the machines and tells MFF's daily report what it finds: machines not answering and failed checks (problems, or "to watch"), updates waiting, restarts needed, and the fullest system discs. It describes the machines as they are at that moment, not what happened during the day. To stop something being reported, set it under Settings: mark a machine "Shut down on purpose" or switch its monitoring off, set a disc as data storage (data storage has no limit), or change the limits.

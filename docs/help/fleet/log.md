---
title: Action log
audience: all
updated: 18/12/2026
---

Every update, restart, driver installation, Join fleet run and Linux account change, including refused ones.

- The search box at the top ("Search by machine, user, command, result") filters the list as you type. It shows "N of M" while you type, a × button clears it, every word you type must match (in any order, ignoring capitals and accents), and what you typed is remembered for you.
- **Show** opens the output of a run. **Close output** closes it.
- **Refresh** reloads the list. The newest 1000 runs are shown.

A **Linux accounts** line names each account and what was done to it, for example create, disable, enable, set password, refuse sign-in or allow sign-in. **Failed** means at least one was not done; the reason is written under it.

Results: **Waiting** (for the job system to free the server), **Running**, **Succeeded**, **Failed**, **Refused** (it was not started) and **Result unknown** (Fleet could not tell how it ended; check the machine).

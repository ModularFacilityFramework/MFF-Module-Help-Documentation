---
title: What's new
audience: all
updated: 23/12/2026
---

## 21/12/2026 (version 0.1.102)
- No member of a group can have more GPUs than the group's number from Finance. The Users tab refuses more, and when a sync lowers a group, members above the new number are lowered to it and listed in the result and on the Audit tab.

## 21/12/2026 (version 0.1.101)
- The number of GPUs of an account linked to a Finance group comes from that group's grants in Finance. The Accounts tab shows "GPUs from Finance: <group>" and refuses a typed gres/gpu number. Other limits can still be saved.

## 21/12/2026 (version 0.1.100)
- A job that asks for more GPUs than its user or group may use at once is now refused when it is sent, with a message that says how many it may ask for, instead of waiting for ever.

## 18/12/2026 (version 0.1.99)
- The tab bars (the pages' tabs, Day/Month/Year on Stats, and the files on Config) now look like the tabs everywhere else in MFF.

## 18/12/2026 (version 0.1.96)
- Long lists have a search box above them: Users (both lists), Nodes on the Monitor tab when there are more than 8, Nodes on the Runtime tab, Accounts, the groups on the Allocations tab, the Audit tab and the Config history. What you type is kept for next time. The filter box that was on the Users tab is gone; use the search box.

## 18/12/2026 (version 0.1.95)
- **Add GPU model...** and **Add profile...** on the Job Profiles tab open a window instead of a row at the end of the table.

## 17/12/2026 (version 0.1.91)
- **Add user...** on the **Users** tab has a person picker.

## 17/12/2026 (version 0.1.89)
- The daily report now has a SLURM part: jobs finished, failed, running and waiting, nodes down or drained with the reason, and jobs per day for the last 7 days.
- The report names 5 or more failures of one kind (for example cryoSPARC jobs of one project).
- **Runtime** tab: **Accept** leaves a node that is meant to be out of service out of the daily report.

## 08/12/2026 (version 0.1.76)
<!-- staff -->
- Nodes held out of service by MFF are marked "Held by" on the Runtime tab and are not returned by Recover.
<!-- /staff -->

## 08/12/2026 (version 0.1.75)
- Buttons no longer ask you to confirm: a change is made as soon as you press it.

## 08/12/2026 (version 0.1.74)
- A tab can now be given to look only. People with that access see the information without the buttons that change it.

## 08/12/2026 (version 0.1.72)
- Who sees each tab is now set on the facility's Access page. Ticks made on the old Page Access tab are not carried over.

## 04/12/2026 (version 0.1.65)
- Jobs sent from MFF run under your own account on the server. There is nothing to set up.

<!-- staff -->
## 04/12/2026 (version 0.1.60)
- Administration tabs and buttons are shown only to people the server lets use them.
<!-- /staff -->

## 04/12/2026 (version 0.1.59)
- Help on every tab: the **?** icons and tips on fields and columns.

## 03/12/2026 (version 0.1.58)
- A more compact layout that follows the MFF theme.

## 01/12/2026 (version 0.1.57)
- The page waits before reloading while you have something unsaved.

<!-- staff -->
- A user's limits form keeps what you typed if saving fails.
<!-- /staff -->

## 30/11/2026 (version 0.1.50)
- All dates are shown as day, month, year.

## 27/11/2026 (version 0.1.48)
- Every table can be sorted by any column.

<!-- staff -->
## 22/11/2026 (version 0.1.45)
- Recover also checks a node's GPU settings and proposes a fix.
<!-- /staff -->

## 21/11/2026 (version 0.1.43)
- The page remembers your tab, choices and unfinished forms.

<!-- staff -->
## 21/11/2026 (version 0.1.37)
- GPU allocations recorded in Finance can set account GPU quotas.

## 20/11/2026 (version 0.1.35)
- New administration tabs and node recovery.
<!-- /staff -->

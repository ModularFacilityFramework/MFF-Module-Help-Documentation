---
title: Allocations
audience: all
updated: 21/12/2026
---

Sets each group's GPU quota from the allocations recorded in Finance. You see this tab if it has been given to you on the Access page; administrators and developers always do.

## How the quota is worked out {#allocations-quota}
A group's account gets as many GPUs as the total of its allocation lines active today. The first and last day of a line both count, and a line with no end day stays open. A group with no allocation line at all is not touched: the number on its account stays as it is.

This number is the account's GPU limit. It is applied every day when the daily sync is on, or at once with **Sync now**. A job that asks for more GPUs than this number allows is refused when it is sent, so the two always match. The number is not typed on the [Accounts](slurm/accounts#accounts-finance) tab; change the grant in Finance.

When a sync lowers a group (a grant ends or shrinks), every member of that account whose own GPU limit is above the new number is lowered to it. The result of the sync lists them, for example "alice in labA: 4 -> 2 GPUs (not more than the group)", and each change is written to the Audit tab. A member with no GPU limit of their own is left alone. When Finance cannot be asked, or has no grants, nobody is capped and nothing is lowered.

## What to do {#allocations-sync}
The list of groups has a search box. Type in the search box to show only the rows that contain what you typed. It searches every column. What you typed is kept for next time.

1. Check that each group has the right account. Choose another one, or **Ignore this group**, in its list.
2. Press **Preview** to see what would change. Nothing is changed.
3. Press **Sync now** to make the changes. They are made at once.
4. For a daily sync, tick the box, choose the hour and press **Save**.

Press **+** beside a group to see its lines.

## If something goes wrong {#allocations-problems}
- **No Slurm account** or **Account missing in Slurm**: choose an account for the group.
- **Bad allocation data** or **dates assumed**: correct the lines in Finance.
- "Could not read the allocations": nothing is changed while this lasts. Nobody's limit is lowered either.

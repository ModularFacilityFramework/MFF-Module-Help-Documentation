---
title: Accounts
audience: all
updated: 21/12/2026
---

Cluster accounts: groups of users that share limits. You see this tab if it has been given to you on the Access page; administrators and developers always do.

## Create or change an account {#accounts-change}
The list of Slurm accounts has a search box. Type in the search box to show only the rows that contain what you typed. It searches every column. What you typed is kept for next time.

1. Press **Create account...**, or **Limits / QOS** on an account.
2. Fill in the form and press **Create account** or **Save**. The change is made at once.

If a change is refused, the form stays open with the reason.

## Good to know {#accounts-notes}
- Limits on an account apply to everything under it.
- A job that asks for more GPUs than the account's GPU limit allows is refused when it is sent, with a message that says so. See [Users](slurm/users#gpu-refused).
- Accounts and users cannot be deleted here.
- The **QOS** table lists the qualities of service that can be given to users and accounts.

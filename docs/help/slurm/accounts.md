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

## GPUs from Finance {#accounts-finance}
An account that a Finance group is linked to (by the choice in the [Allocations](slurm/allocations) tab, or because the group and the account have the same name) shows the line "GPUs from Finance: <group>" under its name.
- The **Limits / QOS** window of that account says: "The number of GPUs of this account comes from the Finance grants of <group>. Change the grant in Finance, not gres/gpu here."
- If you type a different gres/gpu number in **Group TRES**, it is refused: "The GPUs of account '<account>' come from the grants of group <group> in Finance, so the gres/gpu number is not typed here. Change the grant in Finance; the Allocations tab then applies it."
- Other entries of **Group TRES** (for example cpu=...) and all other limits can still be saved.
- A group with no grant at all in Finance is not touched: the number stays as it is and can be typed.
- A limit for one person on the Users tab is still typed there. The lowest limit applies. No person can have more GPUs than the account's number: see [Users](slurm/users#users-limits).
- Sub-accounts share the figure of the group above them.

## Good to know {#accounts-notes}
- Limits on an account apply to everything under it.
- A job that asks for more GPUs than the account's GPU limit allows is refused when it is sent, with a message that says so. See [Users](slurm/users#gpu-refused).
- Accounts and users cannot be deleted here.
- The **QOS** table lists the qualities of service that can be given to users and accounts.

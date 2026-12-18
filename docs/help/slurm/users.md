---
title: Users
audience: all
updated: 18/12/2026
---

Who can use the cluster, in which account, and with what limits. You see this tab if it has been given to you on the Access page; administrators and developers always do.

## Find a person {#users-find}
Type in the search box to show only the rows that contain what you typed. It searches every column. What you typed is kept for next time. The list of Slurm users is searched by name, accounts and e-mail; the list **MFF users with no Slurm user** has its own search box.

## Add a person {#users-add}
1. Under **MFF users with no Slurm user**, press **Add to Slurm**. Or press **Add user...** and pick the person under **User name**. For a Linux account with no MFF login (for example a service account), type its name and choose **Use "..." (not in the app)**.
2. Choose the account and the number of GPUs.
3. Press **Add user**. The change is made at once.

## Change a person {#users-change}
- **Add to account**: put them in another account.
- **Default**: choose the account used when a job names none.
- **Limits**: set limits and QOS (quality of service) for them in one account. Saved at once.
- **Block** stops them sending new jobs. **Unblock** allows it again. Both happen at once.

## Limits {#users-limits}
- **Group TRES** limits resources across all running jobs together, for example the number of GPUs. **Max TRES per job** limits one job.
- A TRES box holds the complete list: an entry you remove is cleared.
- An empty number box means no limit.
- The lowest of a person's own limit and their account's limit is the one that counts.

## If something goes wrong {#users-problems}
- A message stays in the form if a change is refused. Correct it and save again.
- "Could not read MFF users": the comparison with MFF users is unavailable for now.

---
title: Users
audience: all
updated: 21/12/2026
---

Who can use the cluster, in which account, and with what limits. You see this tab if it has been given to you on the Access page; administrators and developers always do.

## Find a person {#users-find}
Type in the search box to show only the rows that contain what you typed. It searches every column. What you typed is kept for next time. The list of Slurm users is searched by name, accounts and e-mail; the list **MFF users with no Slurm user** has its own search box.

## Add a person {#users-add}
1. Under **MFF users with no Slurm user**, press **Add to Slurm**. Or press **Add user...** and pick the person under **User name**. For a Linux account with no MFF login (for example a service account), type its name and choose **Use "..." (not in the app)**.
2. Choose the account and the number of GPUs. If the account has a GPU figure from the Finance grants (see [Accounts](slurm/accounts#accounts-finance)), the number cannot be more than that figure. A note under the box says "<account> has N GPUs from the Finance grants: one person cannot have more.", and **Add user** stays off above it.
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
- In an account that has a GPU figure from the Finance grants, the GPUs in **Group TRES** of a person cannot be more than that figure. A note says so in the window. Saving more is refused: "<account> has N GPUs from the Finance grants: one person's limit cannot be more than N." The person's other limits are not affected.
- A person with no GPU limit of their own is left alone: the account's limit already caps them.

### A job that asks for too many GPUs is refused {#gpu-refused}
A job that asks for more GPUs than its user or group may use at once is refused when it is sent, instead of waiting for ever. The person sees the reason in the output of `sbatch`, or in cryoSPARC's job event log, for example: "Refused: this job asks for 4 GPUs, but group lab-a may use at most 3 GPUs at once. Ask for 3 or fewer."
- The limit is the lowest of: the person's own GPU limit, the group's (account's) GPU limit, and the **Max TRES per job** GPU limit. All three are set on this tab or on the Accounts tab.
- The message says which limit it was: "...but you may use at most N GPUs at once" (your own or your group's limit), "...but one job may use at most N GPUs" (the per-job limit), or "...may not use any GPU now" (the limit is 0).
- A change made here applies within a few seconds. A limit changed outside MFF applies within ten minutes.
- A job is never refused when anything is unknown: a person or account with no GPU limit, or a request that cannot be read. A limit that is only for one partition is not used.

## If something goes wrong {#users-problems}
- A message stays in the form if a change is refused. Correct it and save again.
- "Could not read MFF users": the comparison with MFF users is unavailable for now.

---
title: Questions and answers
audience: all
updated: 17/12/2026
---

## Why was a campaign "Not sent"? {#not-sent}
Slurm did not accept the job; the reason is on the run. Open the run and press **Resubmit**. If the message says the job may or may not be in the queue, check your queue before resubmitting.

## Why was my first campaign slow? {#first-slow}
From version 0.1.5, the first campaign you run on each type of GPU takes longer: BindCraft2 prepares itself once for that GPU and keeps the result in a private store of your own. Your later campaigns on that type of GPU start faster.

## What does BindCraft2 say in the daily report? {#daily-report}
*Coming:* BindCraft2's part of MFF's daily report works like this.

- Finished and failed are the campaigns whose end was recorded on that day. Running and waiting are the campaigns still with the cluster.
- The state of a campaign is saved when someone opens the Runs page. If nobody has looked at a campaign for about 6 hours, the report says that it was not looked at lately, instead of guessing.
- A campaign you cancelled yourself, or one that the cluster put back in the queue, is not counted as failed.
- A campaign that could not be sent to the cluster is not in the report.
- Dates in the report are written day month year.
- The report is shown to people who can open the BindCraft2 module.

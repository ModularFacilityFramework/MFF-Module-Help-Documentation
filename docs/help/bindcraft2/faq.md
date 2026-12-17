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
BindCraft2's part of MFF's daily report works like this.

- The report asks the cluster for the state and end time of the campaigns that are not finished when the report is made. So finished and failed are counted on the day they really ended, even if nobody opened the Runs page.
- A campaign the cluster put back in the queue (for example after another job pushed it out) is waiting again; it is not counted as failed and not as "waited a long time".
- If the cluster cannot be read at that moment, the report says "Slurm could not be read just now" and does not show zero.
- Only if the report cannot ask the cluster at all (for example an older MFF), it uses what was last saved, and a campaign nobody looked at for about 6 hours is listed as "not looked at lately".
- A campaign you cancelled yourself is not counted as failed.
- A campaign that could not be sent to the cluster is not in the report.
- Dates in the report are written day month year.
- The report is shown to people who can open the BindCraft2 module.

## Where do I change the folders BindCraft2 uses? {#folders}
*Coming with 0.1.11:* on the [Setup tab](bindcraft2/setup), for administrators and others given that page. A change applies from the next campaign sent.
